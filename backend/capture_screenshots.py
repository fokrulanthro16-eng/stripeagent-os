"""
Automated High-Resolution Screenshot Capture for StripeAgent-OS
"""

import asyncio
import os
from playwright.async_api import async_playwright

OUTPUT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "screenshots"))
os.makedirs(OUTPUT_DIR, exist_ok=True)

async def capture_all():
    async with async_playwright() as p:
        # Launch browser headlessly with high DPI
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(
            viewport={"width": 1920, "height": 1080},
            device_scale_factor=2
        )
        page = await context.new_page()

        # Connect to frontend
        target_url = "http://localhost:3000"
        try:
            await page.goto(target_url, timeout=15000)
        except Exception:
            target_url = "http://localhost:3001"
            await page.goto(target_url, timeout=15000)

        print(f"Connected to {target_url}")
        await page.wait_for_timeout(3000)

        # 1. Capture Desktop OS Overview
        shot1 = os.path.join(OUTPUT_DIR, "01_desktop_os_overview.png")
        await page.screenshot(path=shot1, full_page=False)
        print(f"Captured: {shot1}")

        # 2. Trigger the Autonomous Pipeline
        try:
            run_btn = page.locator("button:has-text('Run')")
            if await run_btn.count() > 0:
                await run_btn.first.click()
                print("Clicked Run Autonomous Protocol Flow...")
        except Exception as e:
            print("Run button error:", e)

        # Wait for negotiation to complete and micro-settlements to stream
        await page.wait_for_timeout(4000)

        # 2. Capture Swarm Bidding & Waveform in action
        shot2 = os.path.join(OUTPUT_DIR, "02_agent_swarm_bidding.png")
        await page.screenshot(path=shot2, full_page=False)
        print(f"Captured: {shot2}")

        # 3. Wait for Stripe Escrow Vault and stream settlements
        await page.wait_for_timeout(4000)
        shot3 = os.path.join(OUTPUT_DIR, "03_stripe_escrow_vault.png")
        await page.screenshot(path=shot3, full_page=False)
        print(f"Captured: {shot3}")

        # 4. Open ZK-Receipt Modal if not open
        await page.wait_for_timeout(2500)
        try:
            zk_btn = page.locator("button:has-text('ZK Receipt')")
            if await zk_btn.count() > 0:
                await zk_btn.first.click()
                await page.wait_for_timeout(1000)
        except Exception as e:
            print("ZK button error:", e)

        shot4 = os.path.join(OUTPUT_DIR, "04_zk_receipt_telemetry.png")
        await page.screenshot(path=shot4, full_page=False)
        print(f"Captured: {shot4}")

        await browser.close()
        print("All high-res screenshots successfully generated in:", OUTPUT_DIR)

if __name__ == "__main__":
    asyncio.run(capture_all())

"""
StripeAgent-OS Database Layer - v2.0 Quantum Apex
SQLAlchemy ORM models with 3-Agent Swarm Wallets, Protocol Treasury, and Revenue Splitting.
"""

from datetime import datetime
import json
import os
from typing import Optional, List
from sqlalchemy import (
    create_engine,
    Column,
    String,
    Float,
    Integer,
    Boolean,
    DateTime,
    Text,
    ForeignKey,
    Enum as SQLEnum
)
from sqlalchemy.orm import declarative_base, sessionmaker, relationship
import enum

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./stripeagent.db")

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class AgentRole(str, enum.Enum):
    REQUESTER = "REQUESTER"       # Agent Alpha: Data Harvester
    PROVIDER = "PROVIDER"         # Agent Beta: Fast Vector Indexer
    GPU_PROVIDER = "GPU_PROVIDER" # Agent Gamma: Ultra-Low Latency GPU Node
    TREASURY = "TREASURY"         # Protocol Treasury (10% Protocol Yield)
    ARBITRATOR = "ARBITRATOR"     # Gemini Micro-Arbiter


class EscrowStatus(str, enum.Enum):
    PENDING_AUTHORIZATION = "PENDING_AUTHORIZATION"
    ESCROW_LOCKED = "ESCROW_LOCKED"
    STREAMING = "STREAMING"
    SETTLED = "SETTLED"
    BREACH_HALTED = "BREACH_HALTED"
    REFUNDED = "REFUNDED"


class AgentWallet(Base):
    __tablename__ = "agent_wallets"

    id = Column(String(64), primary_key=True, index=True)
    name = Column(String(128), nullable=False)
    role = Column(String(32), default=AgentRole.REQUESTER.value)
    stripe_customer_id = Column(String(64), nullable=True)
    stripe_card_id = Column(String(64), nullable=True)
    last4 = Column(String(4), default="4242")
    brand = Column(String(32), default="Stripe Virtual Quantum")
    exp_month = Column(Integer, default=12)
    exp_year = Column(Integer, default=2029)
    balance_usd = Column(Float, default=100.00)
    gas_ceiling_usd = Column(Float, default=50.00)
    current_spent_usd = Column(Float, default=0.00)
    total_earned_usd = Column(Float, default=0.00)
    ephemeral_key_secret = Column(Text, nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    escrows_as_buyer = relationship("EscrowSession", back_populates="buyer_wallet", foreign_keys="[EscrowSession.buyer_agent_id]")
    escrows_as_seller = relationship("EscrowSession", back_populates="seller_wallet", foreign_keys="[EscrowSession.seller_agent_id]")
    transactions = relationship("MicroTransaction", back_populates="wallet")


class EscrowSession(Base):
    __tablename__ = "escrow_sessions"

    id = Column(String(64), primary_key=True, index=True)
    session_uuid = Column(String(128), unique=True, index=True)
    task_name = Column(String(128), nullable=False)
    buyer_agent_id = Column(String(64), ForeignKey("agent_wallets.id"))
    seller_agent_id = Column(String(64), ForeignKey("agent_wallets.id"))
    
    # SLA & Pricing contract terms
    total_budget_usd = Column(Float, default=5.00)
    rate_per_1k_units = Column(Float, default=0.0029)  # Winning bid rate
    settled_amount_usd = Column(Float, default=0.00)
    protocol_fee_settled_usd = Column(Float, default=0.00)
    provider_yield_settled_usd = Column(Float, default=0.00)
    units_completed = Column(Integer, default=0)
    target_units = Column(Integer, default=50000)
    
    # Stripe integration records
    stripe_payment_intent_id = Column(String(64), nullable=True)
    stripe_client_secret = Column(String(256), nullable=True)
    status = Column(String(32), default=EscrowStatus.PENDING_AUTHORIZATION.value)
    
    contract_terms_json = Column(Text, nullable=True)
    contract_signature = Column(String(128), nullable=True)
    winner_rationale = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    buyer_wallet = relationship("AgentWallet", back_populates="escrows_as_buyer", foreign_keys=[buyer_agent_id])
    seller_wallet = relationship("AgentWallet", back_populates="escrows_as_seller", foreign_keys=[seller_agent_id])
    micro_transactions = relationship("MicroTransaction", back_populates="escrow_session")


class MicroTransaction(Base):
    __tablename__ = "micro_transactions"

    id = Column(String(64), primary_key=True, index=True)
    escrow_id = Column(String(64), ForeignKey("escrow_sessions.id"))
    agent_id = Column(String(64), ForeignKey("agent_wallets.id"))
    
    batch_index = Column(Integer, nullable=False)
    units_processed = Column(Integer, default=1000)
    amount_usd = Column(Float, default=0.0029)
    provider_cut_usd = Column(Float, default=0.00261) # 90% split
    protocol_fee_usd = Column(Float, default=0.00029) # 10% split
    latency_ms = Column(Float, default=94.2)
    
    stripe_charge_id = Column(String(64), nullable=True)
    stripe_transfer_id = Column(String(64), nullable=True)
    stripe_treasury_transfer_id = Column(String(64), nullable=True)
    proof_hash = Column(String(128), nullable=True)
    status = Column(String(32), default="CONFIRMED")
    timestamp = Column(DateTime, default=datetime.utcnow)

    # Relationships
    escrow_session = relationship("EscrowSession", back_populates="micro_transactions")
    wallet = relationship("AgentWallet", back_populates="transactions")


class WebhookLog(Base):
    __tablename__ = "webhook_logs"

    id = Column(String(64), primary_key=True, index=True)
    event_type = Column(String(64), nullable=False)
    event_id = Column(String(64), nullable=False)
    payload_json = Column(Text, nullable=False)
    signature_header = Column(String(256), nullable=True)
    verified = Column(Boolean, default=True)
    response_code = Column(Integer, default=200)
    latency_ms = Column(Float, default=22.4)
    timestamp = Column(DateTime, default=datetime.utcnow)


def init_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        # 1. Agent Alpha (Requester)
        agent_a = db.query(AgentWallet).filter_by(id="agent_a_requester").first()
        if not agent_a:
            agent_a = AgentWallet(
                id="agent_a_requester",
                name="Agent-Alpha (Data Harvester)",
                role=AgentRole.REQUESTER.value,
                stripe_customer_id="cus_agy_alpha_99482",
                stripe_card_id="ic_agy_virt_77182",
                last4="8821",
                brand="Stripe Virtual Quantum",
                balance_usd=250.00,
                gas_ceiling_usd=75.00,
                current_spent_usd=0.00,
                ephemeral_key_secret="ek_test_YWd5X2FscGhhXzIwMjZfcXVhbnR1bV9hdXRo"
            )
            db.add(agent_a)

        # 2. Agent Beta (Provider: Fast Vector Indexer)
        agent_b = db.query(AgentWallet).filter_by(id="agent_b_provider").first()
        if not agent_b:
            agent_b = AgentWallet(
                id="agent_b_provider",
                name="Agent-Beta (Vector Indexer)",
                role=AgentRole.PROVIDER.value,
                stripe_customer_id="cus_agy_beta_11049",
                stripe_card_id="ic_agy_virt_33910",
                last4="1049",
                brand="Stripe Virtual Quantum",
                balance_usd=84.50,
                gas_ceiling_usd=100.00,
                current_spent_usd=0.00,
                total_earned_usd=0.00,
                ephemeral_key_secret="ek_test_YWd5X2JldGFfMjAyNl92ZWN0b3Jfc3RyZWFt"
            )
            db.add(agent_b)

        # 3. Agent Gamma (GPU Provider: Ultra-Low Latency GPU Node)
        agent_c = db.query(AgentWallet).filter_by(id="agent_c_gpu_node").first()
        if not agent_c:
            agent_c = AgentWallet(
                id="agent_c_gpu_node",
                name="Agent-Gamma (Ultra-Low Latency GPU)",
                role=AgentRole.GPU_PROVIDER.value,
                stripe_customer_id="cus_agy_gamma_77391",
                stripe_card_id="ic_agy_virt_99411",
                last4="7739",
                brand="Stripe Virtual Quantum Apex",
                balance_usd=140.00,
                gas_ceiling_usd=150.00,
                current_spent_usd=0.00,
                total_earned_usd=0.00,
                ephemeral_key_secret="ek_test_YWd5X2dhbW1hXzIwMjZfZ3B1X2F1eA"
            )
            db.add(agent_c)

        # 4. Protocol Treasury (10% Protocol Fee Split)
        treasury = db.query(AgentWallet).filter_by(id="agent_treasury").first()
        if not treasury:
            treasury = AgentWallet(
                id="agent_treasury",
                name="StripeAgent-OS Protocol Treasury (10% Yield)",
                role=AgentRole.TREASURY.value,
                stripe_customer_id="cus_agy_treasury_00001",
                stripe_card_id="ic_agy_virt_00001",
                last4="0001",
                brand="Stripe Protocol Treasury",
                balance_usd=32.40,
                gas_ceiling_usd=1000.00,
                current_spent_usd=0.00,
                total_earned_usd=32.40
            )
            db.add(treasury)
            
        db.commit()
    finally:
        db.close()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

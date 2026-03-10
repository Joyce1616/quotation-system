-- B2B 室內設計報價系統 Database Schema
-- PostgreSQL DDL

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- CREATE EXTENSION IF NOT EXISTS "vector";  -- Phase 2: pgvector for AI search

-- ============================================================
-- 1. project — 專案基本資料
-- ============================================================
CREATE TABLE project (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_name    VARCHAR(200) NOT NULL,
    client_name     VARCHAR(100) NOT NULL,
    area_ping       NUMERIC(6,1)  NOT NULL DEFAULT 0,
    house_condition VARCHAR(50),
    style           VARCHAR(100),
    target_margin   NUMERIC(4,3)  NOT NULL DEFAULT 0.300,
    -- embedding     vector(1536),  -- Phase 2: project-level embedding
    created_at      TIMESTAMPTZ   NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ   NOT NULL DEFAULT now()
);

-- ============================================================
-- 2. room — 空間 / 房間
-- ============================================================
CREATE TABLE room (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id  UUID NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    room_name   VARCHAR(100) NOT NULL,
    sort_order  INTEGER NOT NULL DEFAULT 0,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_room_project ON room(project_id);

-- ============================================================
-- 3. quotation_item — 報價品項
-- ============================================================
CREATE TABLE quotation_item (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id  UUID NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    room_id     UUID REFERENCES room(id) ON DELETE SET NULL,  -- nullable for "全室" items
    item_name   VARCHAR(300) NOT NULL,
    category    VARCHAR(100),
    unit        VARCHAR(20),
    unit_price  NUMERIC(12,2) NOT NULL DEFAULT 0,
    quantity    NUMERIC(10,2) NOT NULL DEFAULT 0,
    status      VARCHAR(20)  NOT NULL DEFAULT 'MANUAL'
                CHECK (status IN ('MANUAL', 'AI_SUGGESTED', 'CONFIRMED')),
    sort_order  INTEGER NOT NULL DEFAULT 0,
    -- embedding  vector(1536),  -- Phase 2: item-level embedding for similarity search
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_qi_project ON quotation_item(project_id);
CREATE INDEX idx_qi_room    ON quotation_item(room_id);

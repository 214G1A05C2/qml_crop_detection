import sqlite3
import json
from datetime import datetime
from backend.core.config import DATABASE_PATH

def get_connection():
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS prediction_history (
            id TEXT PRIMARY KEY,
            timestamp TEXT NOT NULL,
            filename TEXT NOT NULL,
            predicted_class TEXT NOT NULL,
            confidence REAL NOT NULL,
            severity TEXT NOT NULL,
            expectation_values TEXT NOT NULL,
            model_mode TEXT NOT NULL,
            total_latency_ms REAL NOT NULL
        )
    """)
    conn.commit()
    conn.close()

# Auto-initialize database schema
init_db()

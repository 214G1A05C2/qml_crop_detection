import json
from datetime import datetime
from typing import List
from backend.core.database import get_connection
from backend.api.schemas import PredictionHistoryItem

class HistoryService:
    @staticmethod
    def add_record(
        rec_id: str,
        filename: str,
        predicted_class: str,
        confidence: float,
        severity: str,
        expectation_values: List[float],
        model_mode: str,
        total_latency_ms: float
    ) -> PredictionHistoryItem:
        conn = get_connection()
        cursor = conn.cursor()
        now_iso = datetime.now().isoformat()
        
        cursor.execute("""
            INSERT INTO prediction_history (
                id, timestamp, filename, predicted_class, confidence, severity, expectation_values, model_mode, total_latency_ms
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            rec_id,
            now_iso,
            filename,
            predicted_class,
            float(confidence),
            severity,
            json.dumps(expectation_values),
            model_mode,
            float(total_latency_ms)
        ))
        conn.commit()
        conn.close()

        return PredictionHistoryItem(
            id=rec_id,
            timestamp=now_iso,
            filename=filename,
            predicted_class=predicted_class,
            confidence=confidence,
            severity=severity,
            expectation_values=expectation_values,
            model_mode=model_mode,
            total_latency_ms=total_latency_ms
        )

    @staticmethod
    def get_all(limit: int = 50) -> List[PredictionHistoryItem]:
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM prediction_history ORDER BY timestamp DESC LIMIT ?", (limit,))
        rows = cursor.fetchall()
        conn.close()

        records = []
        for r in rows:
            records.append(PredictionHistoryItem(
                id=r["id"],
                timestamp=r["timestamp"],
                filename=r["filename"],
                predicted_class=r["predicted_class"],
                confidence=r["confidence"],
                severity=r["severity"],
                expectation_values=json.loads(r["expectation_values"]) if r["expectation_values"] else [],
                model_mode=r["model_mode"],
                total_latency_ms=r["total_latency_ms"]
            ))
        return records

    @staticmethod
    def delete_record(rec_id: str) -> bool:
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM prediction_history WHERE id = ?", (rec_id,))
        affected = cursor.rowcount
        conn.commit()
        conn.close()
        return affected > 0

    @staticmethod
    def clear_all() -> None:
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM prediction_history")
        conn.commit()
        conn.close()

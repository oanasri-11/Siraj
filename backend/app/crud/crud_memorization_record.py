from sqlalchemy.orm import Session
from app.models.memorizations_records import MemorizationRecord
from app.schemas.memorization_record import MemorizationRecordCreate
from fastapi import HTTPException
from datetime import datetime
from typing import List

VALID_TYPES = {"memorization", "revision"}


def create_memorization_record(db: Session, payload: MemorizationRecordCreate, evaluated_by: int) -> MemorizationRecord:
    if payload.type not in VALID_TYPES:
        raise HTTPException(status_code=400, detail=f"Invalid type '{payload.type}'")

    if payload.end_ayah < payload.start_ayah:
        raise HTTPException(status_code=400, detail="end_ayah cannot be smaller than start_ayah")

    new_record = MemorizationRecord(
        student_id=payload.student_id,
        surah_name=payload.surah_name,
        start_ayah=payload.start_ayah,
        end_ayah=payload.end_ayah,
        date_recorded=datetime.utcnow(),
        type=payload.type,
        evaluation=payload.evaluation,
        evaluated_by=evaluated_by,
    )
    db.add(new_record)
    db.commit()
    db.refresh(new_record)
    return new_record


def get_records_by_student(db: Session, student_id: int) -> List[MemorizationRecord]:
    return db.query(MemorizationRecord).filter(
        MemorizationRecord.student_id == student_id
    ).order_by(MemorizationRecord.date_recorded.desc()).all()


def get_record_by_id(db: Session, record_id: int) -> MemorizationRecord:
    record = db.query(MemorizationRecord).filter(MemorizationRecord.id == record_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Memorization record not found")
    return record


def delete_record(db: Session, record_id: int) -> bool:
    record = db.query(MemorizationRecord).filter(MemorizationRecord.id == record_id).first()
    if not record:
        return False
    db.delete(record)
    db.commit()
    return True


def get_student_progress_summary(db: Session, student_id: int) -> dict:
    records = get_records_by_student(db, student_id)
    total_new = sum(1 for r in records if r.type == "memorization")
    total_revision = sum(1 for r in records if r.type == "revision")
    surahs_covered = list({r.surah_name for r in records})

    return {
        "total_sessions": len(records),
        "new_memorization_sessions": total_new,
        "revision_sessions": total_revision,
        "surahs_covered": surahs_covered,
        "latest_session": records[0].date_recorded if records else None,
    }
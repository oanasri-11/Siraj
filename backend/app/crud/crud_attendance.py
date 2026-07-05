from sqlalchemy.orm import Session
from app.models.attendance import Attendance
from app.schemas.attendance import BulkAttendanceCreate
from fastapi import HTTPException
from datetime import date as date_type
from typing import List


VALID_STATUSES = {"present", "absent"}


def mark_bulk_attendance(db: Session, payload: BulkAttendanceCreate, recorded_by: int) -> List[Attendance]:
    created_records = []

    for entry in payload.entries:
        if entry.status not in VALID_STATUSES:
            raise HTTPException(status_code=400, detail=f"Invalid status '{entry.status}' for student {entry.student_id}")

        # Prevent duplicate attendance for same student on same day
        existing = db.query(Attendance).filter(
            Attendance.student_id == entry.student_id,
            Attendance.date == payload.date
        ).first()

        if existing:
            existing.status = entry.status
            existing.recorded_by = recorded_by
            created_records.append(existing)
        else:
            new_record = Attendance(
                student_id=entry.student_id,
                date=payload.date,
                status=entry.status,
                recorded_by=recorded_by,
            )
            db.add(new_record)
            created_records.append(new_record)

    db.commit()
    for record in created_records:
        db.refresh(record)

    return created_records


def get_attendance_by_student(db: Session, student_id: int) -> List[Attendance]:
    return db.query(Attendance).filter(Attendance.student_id == student_id).order_by(Attendance.date.desc()).all()


def get_attendance_by_date(db: Session, target_date: date_type) -> List[Attendance]:
    return db.query(Attendance).filter(Attendance.date == target_date).all()


def get_student_attendance_summary(db: Session, student_id: int) -> dict:
    records = get_attendance_by_student(db, student_id)
    total = len(records)
    present = sum(1 for r in records if r.status == "present")
    absent = total - present
    return {
        "total_days": total,
        "present": present,
        "absent": absent,
        "attendance_rate": round((present / total) * 100, 1) if total > 0 else 0
    }
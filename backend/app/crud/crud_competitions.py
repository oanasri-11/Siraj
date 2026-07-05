from sqlalchemy.orm import Session
from app.models.competitions import Competition
from app.models.competitions_registrations import CompetitionRegistration
from app.schemas.competitions import CompetitionCreate, ResultUpdate
from fastapi import HTTPException
from datetime import datetime, date as date_type
from typing import List


# ---------- Competitions (admin/teacher creates these) ----------

def create_competition(db: Session, payload: CompetitionCreate) -> Competition:
    new_competition = Competition(**payload.model_dump(), status="upcoming")
    db.add(new_competition)
    db.commit()
    db.refresh(new_competition)
    return new_competition


def get_competition(db: Session, competition_id: int) -> Competition:
    competition = db.query(Competition).filter(Competition.id == competition_id).first()
    if not competition:
        raise HTTPException(status_code=404, detail="Competition not found")
    return competition


def get_all_competitions(db: Session) -> List[Competition]:
    return db.query(Competition).order_by(Competition.competition_date.desc()).all()


def get_upcoming_competitions(db: Session) -> List[Competition]:
    return db.query(Competition).filter(
        Competition.registration_deadline >= date_type.today()
    ).order_by(Competition.competition_date.asc()).all()


# ---------- Registrations (student registers themselves) ----------

def register_student(db: Session, competition_id: int, student_id: int) -> CompetitionRegistration:
    competition = get_competition(db, competition_id)

    if competition.registration_deadline < date_type.today():
        raise HTTPException(status_code=400, detail="Registration deadline has passed")

    existing = db.query(CompetitionRegistration).filter(
        CompetitionRegistration.competition_id == competition_id,
        CompetitionRegistration.student_id == student_id
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Student already registered for this competition")

    new_registration = CompetitionRegistration(
        competition_id=competition_id,
        student_id=student_id,
        registration_date=datetime.utcnow(),
        status="registered",
    )
    db.add(new_registration)
    db.commit()
    db.refresh(new_registration)
    return new_registration


def get_student_registrations(db: Session, student_id: int) -> List[CompetitionRegistration]:
    return db.query(CompetitionRegistration).filter(
        CompetitionRegistration.student_id == student_id
    ).all()


def get_competition_registrations(db: Session, competition_id: int) -> List[CompetitionRegistration]:
    return db.query(CompetitionRegistration).filter(
        CompetitionRegistration.competition_id == competition_id
    ).all()


def cancel_registration(db: Session, registration_id: int) -> bool:
    registration = db.query(CompetitionRegistration).filter(
        CompetitionRegistration.id == registration_id
    ).first()
    if not registration:
        return False
    db.delete(registration)
    db.commit()
    return True


# ---------- Results (teacher/admin enters after competition ends) ----------

def submit_result(db: Session, competition_id: int, payload: ResultUpdate) -> CompetitionRegistration:
    registration = db.query(CompetitionRegistration).filter(
        CompetitionRegistration.competition_id == competition_id,
        CompetitionRegistration.student_id == payload.student_id
    ).first()

    if not registration:
        raise HTTPException(status_code=404, detail="Registration not found for this student")

    registration.status = payload.status
    registration.rank = payload.rank
    registration.score = payload.score
    db.commit()
    db.refresh(registration)
    return registration


def get_competition_results(db: Session, competition_id: int) -> List[CompetitionRegistration]:
    return db.query(CompetitionRegistration).filter(
        CompetitionRegistration.competition_id == competition_id,
        CompetitionRegistration.status == "attended"
    ).order_by(CompetitionRegistration.rank.asc()).all()
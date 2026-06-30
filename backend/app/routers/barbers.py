from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth import require_roles
from app.database import get_db
from app.models import Barber, BarberStatus, User, UserRole
from app.schemas import BarberCreate, BarberResponse, BarberUpdate

router = APIRouter(prefix="/barbers", tags=["Barbers"])


@router.get("/", response_model=list[BarberResponse])
def list_barbers(
    db: Annotated[Session, Depends(get_db)],
    active_only: bool = True,
):
    query = db.query(Barber)
    if active_only:
        query = query.filter(Barber.status == BarberStatus.active)
    return query.all()


@router.post("/", response_model=BarberResponse, status_code=status.HTTP_201_CREATED)
def create_barber(
    barber_in: BarberCreate,
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner))],
):
    existing = db.query(Barber).filter(Barber.mobile == barber_in.mobile).first()
    if existing:
        raise HTTPException(status_code=400, detail="Barber with this mobile already exists")
    barber = Barber(**barber_in.model_dump())
    db.add(barber)
    db.commit()
    db.refresh(barber)
    return barber


@router.get("/{barber_id}", response_model=BarberResponse)
def get_barber(barber_id: int, db: Annotated[Session, Depends(get_db)]):
    barber = db.query(Barber).filter(Barber.id == barber_id).first()
    if not barber:
        raise HTTPException(status_code=404, detail="Barber not found")
    return barber


@router.patch("/{barber_id}", response_model=BarberResponse)
def update_barber(
    barber_id: int,
    barber_in: BarberUpdate,
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.barber))],
):
    barber = db.query(Barber).filter(Barber.id == barber_id).first()
    if not barber:
        raise HTTPException(status_code=404, detail="Barber not found")
    for field, value in barber_in.model_dump(exclude_unset=True).items():
        setattr(barber, field, value)
    db.commit()
    db.refresh(barber)
    return barber


@router.post("/{barber_id}/check-in", response_model=BarberResponse)
def check_in_barber(
    barber_id: int,
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.barber, UserRole.receptionist))],
):
    barber = db.query(Barber).filter(Barber.id == barber_id).first()
    if not barber:
        raise HTTPException(status_code=404, detail="Barber not found")
    barber.attendance = True
    db.commit()
    db.refresh(barber)
    return barber

from datetime import date
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth import require_roles
from app.database import get_db
from app.models import Appointment, AppointmentStatus, Customer, User, UserRole
from app.schemas import (
    AppointmentCreate,
    AppointmentResponse,
    AppointmentUpdate,
    PublicBookingCreate,
)

router = APIRouter(prefix="/appointments", tags=["Appointments"])


def _get_or_create_customer(db: Session, name: str, mobile: str) -> Customer:
    customer = db.query(Customer).filter(Customer.mobile == mobile).first()
    if customer:
        if customer.name != name:
            customer.name = name
        return customer
    customer = Customer(name=name, mobile=mobile)
    db.add(customer)
    db.flush()
    return customer


@router.get("/", response_model=list[AppointmentResponse])
def list_appointments(
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.receptionist, UserRole.barber))],
    appointment_date: date | None = None,
    barber_id: int | None = None,
    status_filter: AppointmentStatus | None = None,
):
    query = db.query(Appointment)
    if appointment_date:
        query = query.filter(Appointment.date == appointment_date)
    if barber_id:
        query = query.filter(Appointment.barber_id == barber_id)
    if status_filter:
        query = query.filter(Appointment.status == status_filter)
    return query.order_by(Appointment.date, Appointment.time).all()


@router.post("/", response_model=AppointmentResponse, status_code=status.HTTP_201_CREATED)
def create_appointment(
    appointment_in: AppointmentCreate,
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.receptionist))],
):
    appointment = Appointment(**appointment_in.model_dump())
    db.add(appointment)
    db.commit()
    db.refresh(appointment)
    return appointment


@router.post("/book", response_model=AppointmentResponse, status_code=status.HTTP_201_CREATED)
def public_book_appointment(booking: PublicBookingCreate, db: Annotated[Session, Depends(get_db)]):
    customer = _get_or_create_customer(db, booking.name, booking.mobile)
    appointment = Appointment(
        customer_id=customer.id,
        barber_id=booking.barber_id,
        service_id=booking.service_id,
        date=booking.date,
        time=booking.time,
        status=AppointmentStatus.pending,
    )
    db.add(appointment)
    db.commit()
    db.refresh(appointment)
    return appointment


@router.get("/{appointment_id}", response_model=AppointmentResponse)
def get_appointment(
    appointment_id: int,
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.receptionist, UserRole.barber))],
):
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return appointment


@router.patch("/{appointment_id}", response_model=AppointmentResponse)
def update_appointment(
    appointment_id: int,
    appointment_in: AppointmentUpdate,
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.receptionist, UserRole.barber))],
):
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    for field, value in appointment_in.model_dump(exclude_unset=True).items():
        setattr(appointment, field, value)
    db.commit()
    db.refresh(appointment)
    return appointment

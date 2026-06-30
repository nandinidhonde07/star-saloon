from datetime import date, datetime
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.auth import require_roles
from app.database import get_db
from app.models import (
    Appointment,
    AppointmentStatus,
    Customer,
    FraudReport,
    FraudReportStatus,
    InventoryItem,
    Payment,
    PaymentStatus,
    Service,
    ServiceStatus,
    User,
    UserRole,
    WalkIn,
)
from app.schemas import (
    DashboardKPIs,
    InventoryCreate,
    InventoryResponse,
    InventoryUpdate,
    PaymentBreakdown,
    PaymentCreate,
    PaymentResponse,
    RevenueChartPoint,
    WalkInCreate,
    WalkInResponse,
)

router = APIRouter(tags=["Operations"])


@router.get("/walk-ins", response_model=list[WalkInResponse])
def list_walk_ins(
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.receptionist, UserRole.barber))],
    walk_in_date: date | None = None,
):
    query = db.query(WalkIn)
    if walk_in_date:
        start = datetime.combine(walk_in_date, datetime.min.time())
        end = datetime.combine(walk_in_date, datetime.max.time())
        query = query.filter(WalkIn.entry_time >= start, WalkIn.entry_time <= end)
    return query.order_by(WalkIn.entry_time.desc()).all()


@router.post("/walk-ins", response_model=WalkInResponse, status_code=status.HTTP_201_CREATED)
def create_walk_in(
    walk_in: WalkInCreate,
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.receptionist))],
):
    record = WalkIn(**walk_in.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


@router.get("/payments", response_model=list[PaymentResponse])
def list_payments(
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.receptionist, UserRole.barber))],
    payment_date: date | None = None,
):
    query = db.query(Payment).filter(Payment.status == PaymentStatus.completed)
    if payment_date:
        start = datetime.combine(payment_date, datetime.min.time())
        end = datetime.combine(payment_date, datetime.max.time())
        query = query.filter(Payment.time >= start, Payment.time <= end)
    return query.order_by(Payment.time.desc()).all()


@router.post("/payments", response_model=PaymentResponse, status_code=status.HTTP_201_CREATED)
def create_payment(
    payment_in: PaymentCreate,
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.receptionist, UserRole.barber))],
):
    payment = Payment(**payment_in.model_dump())
    db.add(payment)

    customer = db.query(Customer).filter(Customer.id == payment_in.customer_id).first()
    if customer:
        customer.total_spent += payment_in.amount
        customer.total_visits += 1
        customer.last_visit = datetime.utcnow()

    db.commit()
    db.refresh(payment)
    return payment


@router.get("/inventory", response_model=list[InventoryResponse])
def list_inventory(
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.receptionist))],
):
    return db.query(InventoryItem).all()


@router.post("/inventory", response_model=InventoryResponse, status_code=status.HTTP_201_CREATED)
def create_inventory_item(
    item_in: InventoryCreate,
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner))],
):
    item = InventoryItem(**item_in.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.patch("/inventory/{item_id}", response_model=InventoryResponse)
def update_inventory_item(
    item_id: int,
    item_in: InventoryUpdate,
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.receptionist))],
):
    item = db.query(InventoryItem).filter(InventoryItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Inventory item not found")
    for field, value in item_in.model_dump(exclude_unset=True).items():
        setattr(item, field, value)
    item.last_updated = datetime.utcnow()
    db.commit()
    db.refresh(item)
    return item


@router.get("/dashboard/kpis", response_model=DashboardKPIs)
def get_dashboard_kpis(
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner, UserRole.receptionist))],
):
    today = date.today()
    start_of_day = datetime.combine(today, datetime.min.time())
    end_of_day = datetime.combine(today, datetime.max.time())
    start_of_month = datetime.combine(today.replace(day=1), datetime.min.time())

    today_revenue = (
        db.query(func.coalesce(func.sum(Payment.amount), 0))
        .filter(
            Payment.status == PaymentStatus.completed,
            Payment.time >= start_of_day,
            Payment.time <= end_of_day,
        )
        .scalar()
        or 0
    )

    monthly_revenue = (
        db.query(func.coalesce(func.sum(Payment.amount), 0))
        .filter(Payment.status == PaymentStatus.completed, Payment.time >= start_of_month)
        .scalar()
        or 0
    )

    today_customers = (
        db.query(func.count(func.distinct(Payment.customer_id)))
        .filter(
            Payment.status == PaymentStatus.completed,
            Payment.time >= start_of_day,
            Payment.time <= end_of_day,
        )
        .scalar()
        or 0
    )

    today_appointments = (
        db.query(func.count(Appointment.id))
        .filter(Appointment.date == today, Appointment.status != AppointmentStatus.cancelled)
        .scalar()
        or 0
    )

    today_walk_ins = (
        db.query(func.count(WalkIn.id))
        .filter(WalkIn.entry_time >= start_of_day, WalkIn.entry_time <= end_of_day)
        .scalar()
        or 0
    )

    active_services = (
        db.query(func.count(Service.id)).filter(Service.status == ServiceStatus.active).scalar() or 0
    )

    inventory_alerts = (
        db.query(func.count(InventoryItem.id))
        .filter(InventoryItem.quantity <= InventoryItem.minimum_quantity)
        .scalar()
        or 0
    )

    fraud_alerts = (
        db.query(func.count(FraudReport.id))
        .filter(FraudReport.status.in_([FraudReportStatus.open, FraudReportStatus.investigating]))
        .scalar()
        or 0
    )

    return DashboardKPIs(
        today_revenue=float(today_revenue),
        monthly_revenue=float(monthly_revenue),
        today_customers=int(today_customers),
        today_appointments=int(today_appointments),
        today_walk_ins=int(today_walk_ins),
        active_services=int(active_services),
        available_chairs=4,
        inventory_alerts=int(inventory_alerts),
        fraud_alerts=int(fraud_alerts),
    )


@router.get("/dashboard/revenue", response_model=list[RevenueChartPoint])
def get_revenue_chart(
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner))],
    period: str = "weekly",
):
    if period == "daily":
        today = date.today()
        start = datetime.combine(today, datetime.min.time())
        end = datetime.combine(today, datetime.max.time())
        total = (
            db.query(func.coalesce(func.sum(Payment.amount), 0))
            .filter(Payment.status == PaymentStatus.completed, Payment.time >= start, Payment.time <= end)
            .scalar()
            or 0
        )
        return [RevenueChartPoint(label=today.isoformat(), revenue=float(total))]

    rows = (
        db.query(func.date(Payment.time).label("day"), func.sum(Payment.amount).label("revenue"))
        .filter(Payment.status == PaymentStatus.completed)
        .group_by(func.date(Payment.time))
        .order_by(func.date(Payment.time))
        .limit(7 if period == "weekly" else 30)
        .all()
    )
    return [RevenueChartPoint(label=str(row.day), revenue=float(row.revenue or 0)) for row in rows]


@router.get("/dashboard/payments", response_model=PaymentBreakdown)
def get_payment_breakdown(
    db: Annotated[Session, Depends(get_db)],
    _: Annotated[User, Depends(require_roles(UserRole.owner))],
):
    from app.models import PaymentMode

    breakdown = {mode.value: 0.0 for mode in PaymentMode}
    rows = (
        db.query(Payment.payment_mode, func.sum(Payment.amount))
        .filter(Payment.status == PaymentStatus.completed)
        .group_by(Payment.payment_mode)
        .all()
    )
    for mode, total in rows:
        breakdown[mode.value] = float(total or 0)

    return PaymentBreakdown(**breakdown)

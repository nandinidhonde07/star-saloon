from datetime import date as Date
from datetime import datetime
from datetime import time as Time

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models import (
    AppointmentStatus,
    BarberStatus,
    FraudReportStatus,
    PaymentMode,
    PaymentStatus,
    ServiceStatus,
    UserRole,
)


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserBase(BaseModel):
    name: str
    mobile: str
    email: EmailStr | None = None
    role: UserRole


class UserCreate(UserBase):
    password: str = Field(min_length=6)


class UserResponse(UserBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    is_active: bool
    created_at: datetime


class LoginRequest(BaseModel):
    mobile: str
    password: str


class CustomerBase(BaseModel):
    name: str
    mobile: str
    preferred_barber_id: int | None = None


class CustomerCreate(CustomerBase):
    pass


class CustomerUpdate(BaseModel):
    name: str | None = None
    preferred_barber_id: int | None = None


class CustomerResponse(CustomerBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    total_visits: int
    total_spent: float
    last_visit: datetime | None
    created_at: datetime


class ServiceBase(BaseModel):
    service_name: str
    price: float = Field(gt=0)
    duration: int = Field(gt=0, description="Duration in minutes")
    status: ServiceStatus = ServiceStatus.active


class ServiceCreate(ServiceBase):
    pass


class ServiceUpdate(BaseModel):
    service_name: str | None = None
    price: float | None = Field(default=None, gt=0)
    duration: int | None = Field(default=None, gt=0)
    status: ServiceStatus | None = None


class ServiceResponse(ServiceBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime


class BarberBase(BaseModel):
    name: str
    mobile: str
    photo: str | None = None
    experience: int = 0
    specialization: str | None = None
    status: BarberStatus = BarberStatus.active


class BarberCreate(BarberBase):
    user_id: int | None = None


class BarberUpdate(BaseModel):
    name: str | None = None
    photo: str | None = None
    experience: int | None = None
    specialization: str | None = None
    attendance: bool | None = None
    rating: float | None = None
    status: BarberStatus | None = None


class BarberResponse(BarberBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int | None
    attendance: bool
    rating: float
    created_at: datetime


class AppointmentBase(BaseModel):
    customer_id: int
    barber_id: int
    service_id: int
    date: Date
    time: Time
    notes: str | None = None


class AppointmentCreate(AppointmentBase):
    pass


class PublicBookingCreate(BaseModel):
    name: str
    mobile: str
    barber_id: int
    service_id: int
    date: Date
    time: Time


class AppointmentUpdate(BaseModel):
    barber_id: int | None = None
    service_id: int | None = None
    date: Date | None = None
    time: Time | None = None
    status: AppointmentStatus | None = None
    notes: str | None = None


class AppointmentResponse(AppointmentBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    status: AppointmentStatus
    created_at: datetime


class WalkInCreate(BaseModel):
    customer_name: str
    mobile: str
    service_id: int
    barber_id: int


class WalkInResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    customer_name: str
    mobile: str
    service_id: int
    barber_id: int
    entry_time: datetime
    status: str


class PaymentCreate(BaseModel):
    customer_id: int
    service_id: int
    barber_id: int | None = None
    amount: float = Field(gt=0)
    payment_mode: PaymentMode


class PaymentResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    customer_id: int
    service_id: int
    barber_id: int | None
    amount: float
    payment_mode: PaymentMode
    time: datetime
    status: PaymentStatus


class InventoryBase(BaseModel):
    product: str
    quantity: int = Field(ge=0)
    minimum_quantity: int = Field(ge=0, default=5)
    supplier: str | None = None


class InventoryCreate(InventoryBase):
    pass


class InventoryUpdate(BaseModel):
    product: str | None = None
    quantity: int | None = Field(default=None, ge=0)
    minimum_quantity: int | None = Field(default=None, ge=0)
    supplier: str | None = None


class InventoryResponse(InventoryBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    last_updated: datetime


class DashboardKPIs(BaseModel):
    today_revenue: float
    monthly_revenue: float
    today_customers: int
    today_appointments: int
    today_walk_ins: int
    active_services: int
    available_chairs: int
    inventory_alerts: int
    fraud_alerts: int


class RevenueChartPoint(BaseModel):
    label: str
    revenue: float


class PaymentBreakdown(BaseModel):
    cash: float
    upi: float
    card: float
    online: float


class FraudReportResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    barber_id: int
    report_date: Date
    camera_sessions: int
    voice_entries: int
    difference: int
    estimated_loss: float
    status: FraudReportStatus

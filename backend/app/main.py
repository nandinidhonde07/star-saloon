from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, SessionLocal, engine
from app.models import Barber, InventoryItem, Service, ServiceStatus, User, UserRole
from app.auth import get_password_hash
from app.routers import appointments, auth, barbers, customers, operations, services


def seed_demo_data():
    db = SessionLocal()
    try:
        if db.query(User).first():
            return

        owner = User(
            name="Salon Owner",
            mobile="9999999999",
            email="owner@starsaloon.com",
            hashed_password=get_password_hash("owner123"),
            role=UserRole.owner,
        )
        db.add(owner)

        services_data = [
            ("Haircut", 300, 30),
            ("Beard Trim", 150, 15),
            ("Haircut + Beard", 400, 45),
            ("Hair Color", 800, 60),
            ("Head Massage", 200, 20),
        ]
        for name, price, duration in services_data:
            db.add(Service(service_name=name, price=price, duration=duration, status=ServiceStatus.active))

        barbers_data = [
            ("Ramesh Kumar", "9876543210", 8, "Classic cuts"),
            ("Suresh Patel", "9876543211", 5, "Beard styling"),
            ("Amit Singh", "9876543212", 10, "Hair color"),
            ("Vikram Rao", "9876543213", 3, "Kids cuts"),
        ]
        for name, mobile, exp, spec in barbers_data:
            db.add(Barber(name=name, mobile=mobile, experience=exp, specialization=spec))

        inventory_data = [
            ("Shampoo", 20, 5, "Beauty Supplies Co"),
            ("Hair Wax", 15, 5, "Style Pro"),
            ("Blades", 50, 10, "GroomTech"),
            ("Hair Color Tube", 8, 3, "ColorMax"),
        ]
        for product, qty, min_qty, supplier in inventory_data:
            db.add(InventoryItem(product=product, quantity=qty, minimum_quantity=min_qty, supplier=supplier))

        db.commit()
    finally:
        db.close()


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    seed_demo_data()
    yield


app = FastAPI(
    title=settings.app_name,
    description="AI Powered Smart Salon Management System",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api")
app.include_router(customers.router, prefix="/api")
app.include_router(services.router, prefix="/api")
app.include_router(barbers.router, prefix="/api")
app.include_router(appointments.router, prefix="/api")
app.include_router(operations.router, prefix="/api")


@app.get("/")
def root():
    return {"message": "Star Saloon API", "docs": "/docs", "version": "1.0.0"}


@app.get("/health")
def health():
    return {"status": "healthy"}

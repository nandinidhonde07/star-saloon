from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Star Saloon API"
    debug: bool = True
    database_url: str = "sqlite:///./star_saloon.db"
    secret_key: str = "change-me-in-production-use-openssl-rand-hex-32"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24

    class Config:
        env_file = ".env"


settings = Settings()

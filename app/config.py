from pydantic import BaseSettings

class Settings(BaseSettings):
    mongodb_uri: str = "mongodb://localhost:27017"
    database_name: str = "lab6"
    collection_name: str = "employees"
     

settings = Settings()
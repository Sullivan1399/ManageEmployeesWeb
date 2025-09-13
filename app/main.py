import uvicorn
import os
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from fastapi.middleware.cors import CORSMiddleware

import app.api as api

app = FastAPI(
    title= "Manage Employees Application",
    version= "1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Cho phép frontend gọi API
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/static", StaticFiles(directory="./frontend/static"), name="static")

app.include_router(api.router, prefix="/employees", tags=["Employees"])

@app.get("/", response_class=HTMLResponse, include_in_schema=False)
async def read_root():
    index_path = "./frontend/index.html"
    if not os.path.exists(index_path):
        return HTMLResponse(content="<h1>Index file not found</h1>", status_code=404)
    with open(index_path, "r", encoding="utf-8") as file:
        return HTMLResponse(content=file.read(), status_code=200)

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True, workers=1)
import os

from fastapi import FastAPI
from fastapi import UploadFile
from fastapi import File
from fastapi.middleware.cors import CORSMiddleware

from ingest import ingest_pdf
from rag import ask_question

app = FastAPI()

UPLOAD_DIR = "uploads"

os.makedirs(
    UPLOAD_DIR,
    exist_ok=True
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/upload")

async def upload_pdf(
    file: UploadFile = File(...)
):

    path = f"{UPLOAD_DIR}/{file.filename}"

    with open(path, "wb") as f:
        f.write(await file.read())

    chunks = ingest_pdf(path)

    return {
        "message": "PDF processed",
        "chunks": chunks
    }

@app.post("/ask")

async def ask(data: dict):

    question = data["question"]

    answer = ask_question(question)

    return {
        "answer": answer
    }
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from groq import Groq

import os

from parser import extract_text_from_pdf
from prompts import SYSTEM_PROMPT

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

resume_context = ""

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def root():
    return {
        "message": "Groq Resume Reviewer Backend Running"
    }

@app.post("/review-resume")
async def review_resume(file: UploadFile = File(...)):
    global resume_context

    text = extract_text_from_pdf(file.file)

    resume_context = text

    completion = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": SYSTEM_PROMPT,
            },
            {
                "role": "user",
                "content": f"""
Review this resume professionally.

Resume:

{text}
""",
            },
        ],
        temperature=0.7,
    )

    result = completion.choices[0].message.content

    return {
        "review": result
    }

@app.post("/chat")
async def chat(req: ChatRequest):
    global resume_context

    completion = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": "You are a helpful resume assistant.",
            },
            {
                "role": "user",
                "content": f"""
Resume:

{resume_context}

Question:

{req.message}
""",
            },
        ],
        temperature=0.7,
    )

    reply = completion.choices[0].message.content

    return {
        "reply": reply
    }
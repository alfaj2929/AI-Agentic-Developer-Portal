from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from langchain_openai import AzureChatOpenAI
from langchain.schema import HumanMessage
import requests

app = FastAPI()

# CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Use frontend URL here in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# LangChain Chatbot Setup
chat = AzureChatOpenAI(
    openai_api_key="79708c34-db65-4a9f-b121-25a197d6f665",
    azure_endpoint="https://genaimarketplace-api.kenvue.com",
    openai_api_version="2024-05-01-preview",
    azure_deployment="gpt-4o-mini"
)

class PromptRequest(BaseModel):
    prompt: str

@app.post("/ask-ai/")
async def ask_ai(data: PromptRequest):
    try:
        response = chat.invoke([HumanMessage(content=data.prompt)])
        return {"success": True, "data": response.content}
    except Exception as e:
        return {"success": False, "error": str(e)}

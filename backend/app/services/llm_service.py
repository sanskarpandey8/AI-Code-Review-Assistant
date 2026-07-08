import os
import json

from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage, SystemMessage

from app.prompts.review_prompt import SYSTEM_PROMPT

load_dotenv()

llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    google_api_key=os.getenv("GOOGLE_API_KEY"),
    temperature=0
)


def review_code(code):
    response = llm.invoke(
        [
            SystemMessage(content=SYSTEM_PROMPT),
            HumanMessage(content=code)
        ]
    )

    result = response.content

    # Remove markdown if Gemini wraps JSON inside ```json ... ```
    result = result.replace("```json", "").replace("```", "").strip()

    return json.loads(result)
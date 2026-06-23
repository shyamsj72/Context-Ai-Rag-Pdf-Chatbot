import os
from dotenv import load_dotenv
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv()

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

def get_db():
    return Chroma(
        persist_directory="./chroma_db",
        embedding_function=embeddings
    )

llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    google_api_key=os.getenv("GOOGLE_API_KEY")
)

def ask_question(question):

    db = get_db()

    docs = db.similarity_search(question, k=3)

    if not docs:
        return "No documents found. Please upload a PDF first."

    context = "\n".join(
        [doc.page_content for doc in docs]
    )

    prompt = f"""
Answer only from the context.

Context:
{context}

Question:
{question}
"""

    response = llm.invoke(prompt)

    return response.content
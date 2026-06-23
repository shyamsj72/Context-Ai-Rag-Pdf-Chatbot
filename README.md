# ContextLens AI

ContextLens AI is a modern Retrieval-Augmented Generation (RAG) PDF chatbot built with React, Tailwind CSS, FastAPI, LangChain, and ChromaDB. It enables users to upload PDFs, convert document text into vector embeddings, and ask questions that return accurate, context-aware answers.

## 🚀 Project Overview

This repository contains a complete PDF chatbot solution with:

- **Frontend**: Simple and polished React UI for uploading PDF files and asking questions.
- **Backend**: FastAPI service for ingesting PDFs, generating embeddings, storing vectors, and serving chatbot responses.
- **RAG Pipeline**: Document ingestion with LangChain, vector storage using ChromaDB, and AI response generation via Gemini/OpenAI.

## ✨ Key Features

- Upload PDF documents
- Semantic search over PDF content
- Vector embedding generation
- Context retrieval for question answering
- Simple upload + ask interface
- Dark premium design with glassmorphism styling

## 🧠 Architecture

The core workflow is:

1. Upload a PDF to the backend
2. Extract text and split it into chunks
3. Generate embeddings for the chunked content
4. Persist embeddings in ChromaDB
5. Query the vector store for relevant document context
6. Generate AI-powered answers from the retrieved context

## 💻 Tech Stack

- **React** for the frontend UI
- **Tailwind CSS** for styling
- **FastAPI** for the backend API
- **LangChain** for embeddings and retrieval
- **ChromaDB** for vector storage
- **Gemini / OpenAI** for AI response generation

## 📁 Repository Structure

```text
/ backend/
  ├─ app.py            # FastAPI application entrypoint
  ├─ ingest.py         # PDF ingestion and embedding generation
  ├─ rag.py            # Retrieval and question-answering logic
  ├─ chroma_db/        # Local Chroma vector store data (ignored)
  └─ uploads/          # Uploaded PDF files (ignored)

/ frontend/
  ├─ src/              # React application source
  ├─ package.json      # Frontend dependencies and scripts
  ├─ tailwind.config.js
  └─ postcss.config.js
```

## 🚧 Setup and Run

### Backend

1. Create and activate your Python environment
2. Install dependencies
   ```bash
   pip install -r backend/requirement.txt
   ```
3. Add environment variables in `backend/.env`
   ```env
   GOOGLE_API_KEY=your_api_key_here
   ```
4. Run the backend
   ```bash
   cd backend
   uvicorn app:app --reload
   ```

### Frontend

1. Install dependencies
   ```bash
   cd frontend
   npm install
   ```
2. Run the frontend
   ```bash
   npm run dev
   ```

## 🔒 Notes

- The `.env` files are ignored by Git and should not be committed.
- The Chroma database and uploaded PDFs are also ignored to keep the repository clean.

## 📌 Contribution

Contributions, bug reports, and feature requests are welcome. Please open an issue or submit a pull request on GitHub.

## 📫 Contact

For questions or additional support, use the GitHub repository issues section.

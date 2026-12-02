# RAG with PDF Data, Mistral Embeddings, and Pinecone

This project demonstrates a Retrieval-Augmented Generation (RAG) workflow using a PDF document, Mistral AI embeddings, and a Pinecone vector database.

The PDF is split into smaller text chunks, each chunk is converted into an embedding (vector), and the vectors are stored in Pinecone. When a user asks a question, the question is converted into an embedding and the closest vectors are retrieved. Only the matching context is returned instead of sending the entire PDF to an AI model.

## Architecture

```text
PDF document
    |
    v
PDF text extraction
    |
    v
Recursive text splitting
    |
    v
Mistral embedding model
    |
    v
Pinecone vector database

User query
    |
    v
Mistral embedding model
    |
    v
Vector similarity search
    |
    v
Most relevant document chunks
```


## How It Works

1. The PDF is read with `pdf-parse`.
2. `RecursiveCharacterTextSplitter` divides the extracted text into smaller chunks.
3. Mistral AI's `mistral-embed` model creates an embedding for every chunk.
4. Chunk text and embeddings are uploaded to Pinecone.
5. The user's question is converted into an embedding.
6. Pinecone searches for vectors most similar to the question.
7. The closest matching chunks are returned as the result.

Embeddings represent text as numerical coordinates. Text with similar meanings is usually represented by vectors that are close to one another in the vector space.

## Project Structure

```text
Rag/
|-- app.js              # PDF ingestion and Pinecone query example
|-- story.pdf           # Source PDF used by the example
|-- Rag.excalidraw      # RAG architecture diagram
|-- package.json        # Dependencies and project metadata
|-- package-lock.json   # Locked dependency versions
|-- .env                # Local API credentials (not committed)
`-- .gitignore          # Excludes .env and node_modules
```

## Prerequisites

- Node.js 18 or later
- A Mistral AI API key
- A Pinecone account and API key
- An existing Pinecone index

## Installation

From the project root:

```powershell
cd Rag
npm install
```

## Environment Variables

Create or update `.env` in the `Rag` directory:

```env
MISTRAL_API_KEY=your_mistral_api_key
PINECONE_API_KEY=your_pinecone_api_key
```

Do not commit real credentials to GitHub. The `.gitignore` file already excludes `.env`.

## Pinecone Setup

The current application uses a Pinecone index named:

Create that index in the Pinecone console, or change the index name in `app.js`:

```javascript
const index = pc.index("cohort2-rag");
```

Configure the index dimensions to match the selected embedding model. This example uses Mistral's `mistral-embed` model.

## Current Behavior

`app.js` currently:

- initializes Pinecone with `PINECONE_API_KEY`;
- initializes Mistral embeddings with `MISTRAL_API_KEY`;
- connects to the `cohort2-rag` index;
- embeds the hardcoded question:

  ```text
  how was the internship experience?
  ```

- retrieves the two closest matches with `topK: 2`;
- prints the Pinecone response as JSON.

The PDF parsing, text splitting, embedding generation, and Pinecone upload code is included in `app.js` but commented out. Enable that section before the query section when the index needs to be populated for the first time.

## Run the Project

After setting up the environment variables and Pinecone index:

```powershell
node app.js
```

Example output contains matched records, text stored in record metadata, similarity scores, and record IDs.

## Example Configuration

The ingestion section uses these chunk settings:

```javascript
const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 0
});
```

Each document record is stored with an ID, embedding values, and its source text:

```javascript
{
    id: "doc-0",
    values: [/* embedding coordinates */],
    metadata: {
        text: "Text from the source PDF"
    }
}
```

After changing a PDF or ingestion settings, generate new embeddings and upsert the records again. Existing vectors with the same IDs may otherwise be reused.

## Querying a Different Question

Change the question passed to `embedQuery`:

```javascript
const queryEmbedding = await embeddings.embedQuery(
    "What did the internship involve?"
);
```

You can also adjust the number of returned matches:

```javascript
const result = await index.query({
    vector: queryEmbedding,
    topK: 5,
    includeMetadata: true
});
```

Increasing `topK` provides more context but may increase the prompt size and API cost in a full RAG application.

## Dependencies

- [`@langchain/textsplitters`](https://www.npmjs.com/package/@langchain/textsplitters) - text chunking
- [`@pinecone-database/pinecone`](https://www.npmjs.com/package/@pinecone-database/pinecone) - Pinecone client
- [`pdf-parse`](https://www.npmjs.com/package/pdf-parse) - PDF text extraction
- [`dotenv`](https://www.npmjs.com/package/dotenv) - environment variable loading




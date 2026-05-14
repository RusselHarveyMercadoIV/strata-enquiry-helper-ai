# AI Enquiry Triage Prototype

A robust, AI-powered client enquiry triage tool built for management consulting firms. This single-page application leverages the Google Gemini 2.5 Flash model and Structured Outputs to automatically classify incoming unstructured client messages, determine urgency, route them to the correct internal team, and draft context-aware suggested responses.

## Architecture & Technologies

This prototype is engineered with a strict focus on type safety and runtime reliability.

- **Frontend:** React, Vite, Tailwind CSS, Lucide React
- **Data Contract & Validation:** Zod (for defining the LLM schema and validating the JSON response at runtime)
- **Type Safety:** TypeScript (with types derived natively from the Zod schemas)
- **LLM Integration:** `@google/genai` (utilising Gemini 2.5 Flash with `responseSchema` to guarantee structured JSON output)

## Key Features

- **Reliable Structured Output:** Uses `responseSchema` to enforce a strict JSON contract with the LLM. 
- **Graceful Error Handling:** Translates schema validation failures, network errors, and API key issues into user-friendly UI states with debugging details.
- **Dynamic Prompt Editing:** The system instructions and few-shot examples can be viewed and edited live in the browser, persisting to `localStorage` for rapid iteration.
- **History Tracking:** Automatically saves recent analyses to `localStorage`, allowing users to review and instantly restore previous states.
- **Zero-Dependency Component Library:** Custom UI primitives (Cards, Badges, Buttons) built purely with Tailwind CSS, ensuring a lightweight bundle.

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Copy the example environment file:
   ```bash
   cp .env.local.example .env.local
   ```
   Open `.env.local` and add your Google Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
   *Note: Ensure your key has access to the `gemini-2.5-flash` model.*

3. **Start the development server:**
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the app for production to the `dist/` folder.
- `npm run typecheck`: Runs the TypeScript compiler to verify type safety without emitting files.

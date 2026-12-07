# PATHYA–APATHYA — Smart Ayurvedic Dietary Guide for Everyday Disorders

An editorial, bilingual (**English / हिन्दी**) educational web platform connecting classical Ayurvedic **Pathya–Apathya** dietary reasoning with modern nutritional perspectives for eight everyday health conditions.

## Tech Stack
- **React 19 + TypeScript**
- **Vite + Tailwind CSS v4**
- **React Router**
- **Lucide Icons**
- **Local modular TypeScript/JSON knowledge base** (`src/data/`)

## Running Locally

```bash
cd pathya-apathya
npm install
npm run dev
```

Then open the local URL printed by Vite (`http://localhost:5175`).

To create a production build:

```bash
npm run build
npm run preview
```

## Project Structure
- `src/data/conditions.ts` — 8 everyday health conditions with Pathya, Apathya, Context-dependent foods, Ayurvedic & modern nutrition perspectives, and lifestyle notes.
- `src/data/foods.ts` — 29 everyday Indian foods with Rasa, Guna, Virya, Vipaka, nutritional approximations, and condition-specific classifications.
- `src/data/concepts.ts` — Core concepts (Pathya & Apathya, Rasa, Guna, Virya, Vipaka, Agni, Prakriti, Ritu).
- `src/data/mealPlans.ts` — Illustrative educational meal plans for each condition.
- `src/data/quiz.ts` — Bilingual interactive knowledge quiz.
- `src/data/references.ts` — Editable bibliography of classical texts and modern public-health sources.
- `src/services/ayurvedaChatService.ts` — Knowledge-grounded chatbot supporting Gemini (`gemini-2.5-flash` via `VITE_GEMINI_API_KEY` in `.env.local`) with automatic fallback to `LocalRuleBasedChatProvider` and deterministic medical safety boundaries.

## Educational Notice
This project is an educational reference only. It does not diagnose diseases, prescribe treatments, replace clinical dietary counselling, or advise changing prescribed medications.

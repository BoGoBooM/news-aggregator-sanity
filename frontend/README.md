# News Aggregator – Frontend

A small news aggregator built with **React**, **TypeScript**, **TanStack Query**, **TailwindCSS**, and **shadcn/ui**.

The app fetches articles from **NewsAPI** and uses **Sanity CMS** as a configuration layer to:

- define **allowed news sources** (only these are shown),
- define **topics** using keyword rules (articles are automatically categorized by title).

Changing configuration in Sanity changes the app behavior **without redeploying**.

---

## Tech Stack

- React + TypeScript
- Vite
- TanStack Query (React Query)
- React Router
- TailwindCSS + shadcn/ui
- ESLint + Prettier
- Sanity (headless CMS)
- NewsAPI

---

## Features

- **News feed page**
  - List of articles from NewsAPI
  - Each article shows: title, short description, source, publication date
- **Filtering**
  - by source (from CMS allowed sources)
  - by keyword (search in title)
- **Sorting**
  - by publication date (newest / oldest)
- **Article details page**
  - title, description, source, publication date
  - topic badge (derived from CMS topic rules)
- **CMS integration**
  - Allowed sources loaded from Sanity
  - Topics + keywords loaded from Sanity
  - Articles filtered and categorized dynamically based on CMS config

---

## Getting Started

### 1. Prerequisites

- Node.js (LTS)
- npm
- A **NewsAPI** account and API key: `https://newsapi.org/`
- A **Sanity** project with:
  - `allowedSource` document type
  - `topic` document type

---

### 2. Environment variables

Create a `.env` file in `frontend/`:

VITE_NEWS_API_KEY=YOUR_NEWS_API_KEY
VITE_SANITY_PROJECT_ID=YOUR_SANITY_PROJECT_ID
VITE_SANITY_DATASET=YOUR_SANITY_DATASET

**VITE_NEWS_API_KEY** – API key from https://newsapi.org/.
**VITE_SANITY_PROJECT_ID** – Sanity project ID.
**VITE_SANITY_DATASET** – Sanity dataset name (e.g. production).

---

### 3. Installation

From the frontend directory:

  ```npm install```

---

### 4. Development

  ```npm run dev```

Then open the URL shown in the terminal (usually http://localhost:5173).
Make sure the Sanity project is reachable and CORS is configured for:
http://localhost:5173
your production URL (when deployed)

---

### 5. Scripts

  ```npm run dev```      # start dev server
  ```npm run build```    # type-check + build for production
  ```npm run preview```  # preview production build locally
  ```npm run lint```     # run ESLint

-----

## How the CMS is used

### Allowed Sources

Sanity document type: `allowedSource`

- **Fields:**
  - `name` (string, required) – must **match exactly** `article.source.name` from NewsAPI.
  - `url` (optional) – not required by the frontend logic.

- **Frontend behavior:**
  - Fetches all articles from NewsAPI.
  - Fetches `allowedSources` from Sanity.
  - Displays **only** articles whose `source` is in the allowed sources list.

---

### Topics & Keywords

Sanity document type: `topic`

- **Fields:**
  - `name` (string, required) – human-readable topic name (e.g. `Apple & iOS`).
  - `keywords` (array of strings, required) – list of keywords associated with the topic.

- **Frontend behavior:**
  - Loads `topics` from Sanity.
  - For each article:
    - converts the title to lowercase,
    - checks each topic’s keywords (also lowercased),
    - if any keyword is contained in the title, assigns that topic to the article.
  - The topic name is displayed as a **badge** in:
    - the news list,
    - the article details page.

No topic names, keywords, or allowed sources are hardcoded in the frontend – everything comes from CMS.

---

## Production / Deployment

Typical steps (e.g. Vercel):

1. Connect the GitHub repository containing `frontend/`.
2. Set the same environment variables in the hosting platform:
   - `VITE_NEWS_API_KEY`
   - `VITE_SANITY_PROJECT_ID`
   - `VITE_SANITY_DATASET`
3. Build and deploy.
4. In Sanity project settings, add your production frontend URL to **CORS Origins**.

---

## Definition of Done (per task spec)

- Hosted application link (production deployment).
- Public GitHub repository.
- Loom video:
  - demo of features (feed, filters, sorting, details),
  - showing how changing config in Sanity (allowed sources / topics / keywords) affects the app without redeploy.

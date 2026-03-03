# News Aggregator – CMS (Sanity)

This is the **Sanity Studio** project used as a configuration layer for the News Aggregator frontend.

The CMS manages:

- **Allowed news sources** (which sources are valid and should be displayed)
- **Topics and keywords** (rules used to categorize articles by title)

The frontend never hardcodes sources or topics – everything is loaded from this CMS.

---

## Tech Stack

- Sanity (v3)
- TypeScript

---

## Document Types

### 1. `allowedSource`

Represents a news source that is allowed to appear in the app.

**Fields:**

- `name` (string, required)  
  Must **match exactly** the `source.name` value from the NewsAPI response.  
  Example values:
  - `MacRumors`
  - `9to5Mac`
  - `Le Monde`
- `url` (url, optional)  
  Optional field for the source website (not required by the frontend).

**Frontend behavior:**

- The frontend fetches all articles from NewsAPI.
- It filters them so that **only articles whose `source` is in the `allowedSource` list are displayed**.

---

### 2. `topic`

Defines a topic and its associated keywords.

**Fields:**

- `name` (string, required)  
  Human-readable topic name, e.g.:
  - `Apple & iOS`
  - `Android & Xiaomi`
  - `AI & Tech Policy`
- `keywords` (array of strings, required)  
  List of keywords that, if found in an article title, assign this topic to that article.  
  Example for `Apple & iOS`:
  - `apple`
  - `iphone`
  - `ipad`
  - `macbook`
  - `mac`
  - `macos`
  - `airtag`
  - `watch`
  - `apple watch`
  - `apple store`

**Frontend behavior:**

- The app loads all `topic` documents.
- For each article title:
  - lowercases the title,
  - lowercases all keywords,
  - if any keyword is contained in the title, assigns that topic.
- The topic name is displayed as a badge in the UI.

Changing topics or keywords here immediately affects how articles are categorized, **without redeploying the frontend**.

---

## Getting Started

### 1. Prerequisites

- Node.js (LTS)
- npm
- A Sanity account and project

---

### 2. Installation

From the `cms` directory:

```
bash
npm install
```

---

### 3. Development (run Studio)

```npm run dev```

The terminal will print a local URL, typically:

http://localhost:3333

Open it in the browser to access Sanity Studio.

---

## Sanity Project Configuration

### Project ID and Dataset

The Sanity project is configured in `sanity.config.ts`, including:

- `projectId`
- `dataset` (e.g. `production`)

These values must match the environment variables used by the frontend:

- `VITE_SANITY_PROJECT_ID`
- `VITE_SANITY_DATASET`

---

### CORS Origins

In `manage.sanity.io` → **Project settings → API → CORS Origins** add:

- `http://localhost:5173` (frontend dev)
- Your production frontend URL (e.g. `https://your-app.vercel.app`)

This allows the browser-based frontend to query the Sanity dataset directly.

---

### Dataset Visibility

Ensure the dataset used by the frontend (e.g. `production`) allows **public read access** (or is configured with appropriate tokens, if you choose a private setup).  
For this project, the frontend assumes **unauthenticated read access** for simplicity.

---

## Typical Workflow

### Allowed Sources

- In Studio, create `allowedSource` documents.
- Set `name` to exactly match `source.name` values returned by NewsAPI.
- The frontend will only show articles from these sources.

### Topics & Keywords

- In Studio, create `topic` documents (e.g. `Apple & iOS`, `Android & Xiaomi`, `AI & Tech Policy`, etc.).
- Add relevant `keywords` for each topic.
- The frontend will automatically assign topics based on article titles.

### Live Configuration

- Update allowed sources or topics at any time.
- Refresh the frontend — behavior changes immediately, no deployment required.

---

## Deployment (optional)

Sanity Studio can be:

- run locally (`npm run dev`),
- or deployed using `sanity deploy` (if configured).

For the purposes of this test task, running the Studio locally is sufficient as long as the Sanity dataset is accessible to the frontend.

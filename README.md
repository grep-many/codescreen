# CodeScreen 🧑‍💻

![Next.js](https://img.shields.io/badge/Next.js-16.1-black)
![React](https://img.shields.io/badge/React-19.2-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC)
![Convex](https://img.shields.io/badge/Convex-Backend-5B21B6)
![Clerk](https://img.shields.io/badge/Clerk-Auth-3F3D56)
![Stream](https://img.shields.io/badge/Stream-Video-005FFF)
![License](https://img.shields.io/badge/License-MIT-green)

CodeScreen is a live interview workspace that pairs video calls with a built-in coding panel and scheduling tools.

Tagline: run technical interviews with Stream video, Convex data, and a Monaco-powered editor.

---

# Preview / Screenshot 🖼️

![Preview](preview/screenshot.png)

---

# What This Project Is 📌

- Purpose: provide a focused platform for running technical interviews.
- Main capabilities: schedule interviews, host live video calls, record sessions, and collect feedback.
- Intended use cases: internal hiring loops, remote coding interviews, and interviewer dashboards.

---

# Tech Stack 🧰

## Core Framework ⚙️

- Next.js (App Router)
- React 19
- TypeScript

## UI / Styling 🎨

- Tailwind CSS 4
- shadcn/ui (Radix UI primitives)
- lucide-react icons
- next-themes
- react-resizable-panels

## Data / Backend 🗄️

- Convex (database + functions)
- Clerk (authentication)
- Svix (Clerk webhook verification)

## Video / Collaboration 🎥

- Stream Video React SDK
- Stream Node SDK (token generation)

## Editor 🧠

- Monaco Editor

## Tooling 🛠️

- ESLint
- Prettier
- PostCSS

---

# Architecture Overview 🧭

The app is a Next.js App Router frontend that relies on Clerk for auth, Convex for data storage and server functions, and Stream for video calls and recordings.

```mermaid
graph TD
  User --> NextApp[Next.js App Router UI]
  NextApp --> Clerk[Clerk Auth]
  NextApp --> Convex[Convex Functions + DB]
  NextApp --> Stream[Stream Video API]
  Clerk --> ConvexWebhook[Convex HTTP Action /clerk-webhook]
  ConvexWebhook --> Convex
```

---

# Project Structure 🗂️

```text
.
├─ convex/
│  ├─ auth.config.ts
│  ├─ comments.ts
│  ├─ interviews.ts
│  ├─ users.ts
│  ├─ http.ts
│  ├─ schema.ts
│  └─ _generated/
├─ src/
│  ├─ actions/
│  ├─ app/
│  ├─ components/
│  ├─ constants/
│  ├─ hooks/
│  ├─ lib/
│  ├─ providers/
│  └─ proxy.ts
├─ public/
├─ components.json
├─ env.d.ts
├─ next.config.ts
├─ package.json
└─ tsconfig.json
```

- `convex/` Convex schema and server-side functions (queries, mutations, HTTP actions).
- `src/app/` Next.js routes, layouts, and pages.
- `src/components/` UI and feature components (meeting room, code editor, scheduling).
- `src/actions/` Server actions (Stream token generation).
- `src/providers/` App providers (Clerk, Convex, Stream, themes).
- `src/hooks/` Client hooks for Stream calls and Convex data.
- `src/constants/` Static data for questions, time slots, and UI.
- `src/lib/` Shared utilities and domain helpers.
- `public/` Static assets (empty in this repo).

---

# Core Modules 🧩

**`convex/schema.ts`**  
Purpose: defines Convex tables for users, interviews, and comments.  
Interactions: referenced by queries/mutations in `convex/*.ts` and typed in `convex/_generated`.  
Design decisions: stores Stream call IDs to link video calls to interview records.

**`convex/http.ts`**  
Purpose: Clerk webhook endpoint for user sync.  
Interactions: verifies Svix signatures and calls `api.users.syncUser`.  
Design decisions: creates Convex user records on `user.created`.

**`src/providers/auth.tsx`**  
Purpose: wraps the app with Clerk auth and Convex client.  
Interactions: reads `NEXT_PUBLIC_CONVEX_URL` and Clerk publishable key; provides auth to Convex hooks.  
Design decisions: uses `ConvexProviderWithClerk` to unify auth + data.

**`src/actions/stream.actions.ts`**  
Purpose: server action that creates Stream user tokens.  
Interactions: uses Clerk `currentUser` and `@stream-io/node-sdk`.  
Design decisions: token generation stays server-side with `STREAM_SECRET_KEY`.

**`src/providers/stream-client.tsx`**  
Purpose: initializes the Stream Video client for the signed-in user.  
Interactions: uses `streamTokenProvider` and `NEXT_PUBLIC_STREAM_API_KEY`.  
Design decisions: blocks rendering until the Stream client is ready.

**`src/components/interview-schedule-ui.tsx`**  
Purpose: interview scheduling UI and Stream call creation.  
Interactions: creates Stream calls and writes interview records via Convex mutations.  
Design decisions: stores schedule metadata in Convex and uses client-side time selection.

**`src/components/meeting-room.tsx`**  
Purpose: live interview room with video layouts and coding panel.  
Interactions: Stream call state + Monaco-based `CodeEditor`.  
Design decisions: resizable split view between video and editor.

**`src/components/code-editor.tsx`**  
Purpose: in-meeting coding workspace with predefined questions.  
Interactions: uses local state and Monaco Editor; driven by `CODING_QUESTIONS`.  
Design decisions: no persistence or execution, focused on interview flow.

---

# Runtime Flow 🚦

- User signs in via Clerk and loads the Next.js app.
- Stream Video client is initialized with a server-generated token.
- Interviewers schedule calls: Stream call is created and metadata saved in Convex.
- Candidates join meetings via Stream call IDs; interview room opens with video + code editor.
- After the call, interview status and comments are stored in Convex; recordings are fetched from Stream.

```mermaid
sequenceDiagram
  participant User
  participant UI as Next.js UI
  participant Clerk
  participant Convex
  participant Stream

  User->>UI: Sign in / open app
  UI->>Clerk: Authenticate
  Clerk-->>UI: Session
  UI->>Stream: Get token + create/join call
  UI->>Convex: Create interview / fetch data
  Stream-->>UI: Call + recordings
  UI->>Convex: Update status / submit comments
```

---

# Setup & Installation 🧰

Prerequisites:

- Node.js and npm

Install dependencies:

```bash
npm install
```

---

# Running the Project 🏃

```bash
npm run dev
npm run build
npm run start
npm run lint
```

---

# Configuration 🔧

Create an `.env.local` with these variables:

| Variable | Description | Required |
| --- | --- | --- |
| NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY | Clerk publishable key for the browser | Yes |
| CLERK_SECRET_KEY | Clerk secret key for server-side auth | Yes |
| CLERK_ISSUER | Clerk JWT issuer used by Convex auth | Yes |
| CLERK_WEBHOOK_SECRET | Svix secret for Clerk webhook verification | Yes |
| NEXT_PUBLIC_STREAM_API_KEY | Stream Video API key for the client | Yes |
| STREAM_SECRET_KEY | Stream secret key for server token generation | Yes |
| NEXT_PUBLIC_CONVEX_URL | Convex deployment URL used by the client | Yes |
| CONVEX_DEPLOYMENT | Convex deployment identifier (CLI) | Yes |
| NEXT_PUBLIC_CONVEX_SITE_URL | Convex site URL (CLI) | Yes |
| CONVEX_TMPDIR | Convex temp directory (CLI) | Yes |

---

# Usage ✅

- Sign in with Clerk.
- Interviewers can schedule or start a call from the dashboard.
- Candidates can join upcoming interviews from the home page.
- Use the split meeting room to conduct video interviews and live coding.
- Review recordings and leave feedback after the interview.

---

# Limitations ⚠️

- Code editor state is in-memory only and not persisted or executed.
- New users default to the `candidate` role and there is no UI to promote roles.
- Language icon assets referenced in `CodeEditor` are not present in `public/`.
- Scheduling does not check for conflicting interview times.

---

# Future Improvements 🛣️

- Persist code editor sessions and add optional execution or sandboxing.
- Add role management and admin tools for onboarding interviewers.
- Validate schedule conflicts and add notifications.

---

# License 📄

MIT License. See [![License: MIT](https://img.shields.io/badge/License-MIT-2EA44F.svg)](./LICENSE).
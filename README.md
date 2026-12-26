# MIXLAB AI — Build 0.1.0

A private music-cover studio foundation. This first version includes a working responsive UI, independent creative controls, local mix-recipe history, favourites, and a backend integration boundary.

## Important: what works now

- Song title and original artist fields.
- Independent vocal identity selection.
- Independent band/arrangement selection.
- Multi-select genre fusion.
- Faithful cover / creative remake / AI-decides modes.
- Advanced settings.
- Create mix recipe and Random Mix recipe.
- Local history and favourites, saved in browser localStorage.
- Express backend health endpoint and explicit no-provider response.

## What does NOT work yet

This build does **not** generate, transform, clone, or play music. The UI saves mix recipes only. It deliberately does not pretend that audio has been created. A real music-generation provider has not been selected, approved, or connected.

Real transformation of an existing song, preserving melody/lyrics, and real-person voice reproduction are separate technical and rights-sensitive capabilities. Provider selection must verify API access, supported workflows, authorization, privacy, and cost before integration.

## Requirements

- Node.js 20 or newer
- npm

## Run the frontend

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Run the backend in another terminal

```bash
npm run server
```

Health check: http://localhost:8787/api/health

The generation endpoint intentionally returns HTTP 501 until an approved provider adapter is implemented.

## Architecture

- `src/`: React user interface.
- `server/`: Express API.
- `server/providers/`: replaceable server-side music-provider adapters.
- `.env.example`: server configuration template.

## Privacy and storage

In this first build, configurations and recipes are saved in this browser's localStorage. They are not synced to an account or cloud. Avoid using shared/public devices for private projects. Clearing browser data removes local records.

## No-spend rule

No paid provider is configured. Do not add a paid provider, create a paid subscription, or make a billable API call without explicit owner approval.

## Next development gate

Evaluate candidate music APIs against:
1. Music-to-music / audio-to-audio transformation.
2. Preservation of source melody and structure.
3. Lyrics handling and rights requirements.
4. Vocal separation and authorized voice conversion.
5. Instrumental generation and genre fusion.
6. API availability and technical limits.
7. Private-use terms, retention and data handling.
8. Free tier, pricing, quotas and potential overage controls.

Only after the evaluation and explicit approval should an adapter be implemented.

# Downshift Collective

Premium mobile billboard advertising and custom automotive restoration website.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Container:** Docker

## Local Development (recommended)

This project should live **outside OneDrive** (e.g. `C:\Projects\Downshift-Collective`) to avoid file-sync conflicts with `.next` and `node_modules`.

### With Docker (most stable)

```bash
npm run docker:dev
```

Open [http://localhost:3000](http://localhost:3000)

### Without Docker

```bash
npm install
npm run dev
```

## Production with Docker

```bash
npm run docker:prod
```

Stop containers:

```bash
npm run docker:down
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/             # UI, layout, sections
└── lib/                    # Config, data, images
```

## GitHub

```bash
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/downshift-collective.git
git push -u origin main
```

## Deployment

The production Docker image builds a standalone Next.js output and runs on port `3000`. Deploy to any container host (AWS, Azure, Railway, Fly.io, etc.).

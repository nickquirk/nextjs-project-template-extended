# nextjs-project-template-extended

This project was bootstrapped with a custom "Bleeding Edge" template.

## ⚡ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19 (RC)
- **Styling:** Tailwind CSS v4.0 (CSS-first configuration)
- **Data Fetching:** TanStack React Query v5
- **Popovers/Selects:** Floating UI
- **Testing:** Jest + React Testing Library
- **Deployment:** Docker (Standalone output ready for Cloud Run)

## 📂 Project Structure

- `src/middleware.ts`: Handles Basic Auth for `/admin` routes.
- `src/api/client.ts`: Generic fetch wrappers (`get`, `post`, `patch`, `put`, `remove`) with centralized error handling.
- `src/components/ui/`: Contains reusable UI components like `Button`, `Input`, `Popover`, and `Select`.
- `src/components/providers/`: Contains `QueryProvider`. Make sure to wrap your `layout.tsx` children with this!
- `src/lib/types.ts`: Shared TypeScript interfaces.
- `src/lib/utils/`: Contains generic utility functions like `cn`.

## 🚀 Getting Started

First, run the development server:

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛠️ Testing

```bash
yarn test
yarn test:watch
```

## 🐳 Docker Deployment

This project is configured for standalone output.
```bash
docker build -t nextjs-project-template-extended .
docker run -p 8080:8080 nextjs-project-template-extended
```

## 🛠️ Link Git

1. **Link to Remote Repository:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/nextjs-project-template-extended.git
   ```

2. **Push:**
   ```bash
   git push -u origin main
   ```

# DevOps Project — Production-ready (Node + React + MongoDB using Docker Compose)

This repository contains a production-ready setup:
- Frontend: React (Vite) **built** and served by **nginx** (multi-stage Dockerfile).
- Backend: Node.js + Express (production image, minimal deps).
- MongoDB: Official image, persisted via Docker volume.
- `docker-compose.prod.yml` to run the production stack locally.
- GitHub Actions workflow to build & push images to a container registry (template).

## Run production locally

1. Create an `.env` file in the project root (optional). Example:
```
MONGO_URL=mongodb://mongo:27017/devopsdb
```

2. Build and run (from project root):
```bash
docker compose -f docker-compose.prod.yml up --build -d
```

3. Open:
- Frontend: http://localhost (port 80)
- Backend: http://localhost:5000/healthz

4. To stop:
```bash
docker compose -f docker-compose.prod.yml down
```

## CI/CD (GitHub Actions)
A workflow template is included in `.github/workflows/docker-image.yml`. It uses `docker/build-push-action` to build and push images to GitHub Container Registry (GHCR) or Docker Hub. You will need to set repository secrets (`CR_PAT`, `REGISTRY`, etc.) depending on target.

## Notes
- The frontend Dockerfile performs a production build (vite build) and uses nginx to serve static files with SPA fallback.
- The backend Dockerfile installs only production dependencies.
- This setup is intended for small demos / learning. For real production use, consider:
  - Using a dedicated reverse proxy (Traefik, Nginx) with HTTPS (Let's Encrypt).
  - Running containers on a managed platform (ECS, GKE, AKS) or using Kubernetes.
  - Storing secrets securely (Vault, cloud secret managers).

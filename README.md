# End-to-End DevSecOps Pipeline – Employee Management Application

A DevOps-led reference project: a small React + Spring Boot employee application delivered through an automated, security-gated Jenkins pipeline, published to Docker Hub, deployed to Kubernetes with Helm, and observed with Prometheus, Grafana, Loki and Alloy.

## Architecture

```text
Developer push / pull request -> GitHub webhook -> Jenkins
 -> Maven tests/package + frontend build
 -> SonarQube analysis + quality gate
 -> Trivy filesystem scan
 -> Docker build -> Trivy image scan
 -> Docker Hub (immutable Git SHA tags)
 -> Helm deployment to kubeadm Kubernetes cluster
 -> Prometheus + Grafana + Loki + Alloy

Runtime: React/Nginx -> Spring Boot REST API -> Supabase hosted PostgreSQL
```

## Repository layout

- `backend/`: Spring Boot REST API, Maven, tests, actuator and Prometheus metrics.
- `frontend/`: React/Vite application served by Nginx.
- `database/`: Supabase SQL schema and RLS policy.
- `docker/`: Docker Compose for local development.
- `kubernetes/`: Helm chart for the application.
- `monitoring/`: Prometheus scrape config and Grafana datasource provisioning.
- `Jenkinsfile`: CI/CD pipeline as code.
- `docs/`: architecture, setup, CI/CD, security and operations guides.

## Prerequisites

Java 21, Maven 3.9+, Node.js 20+, npm, Docker Engine, Git, Supabase hosted project, Jenkins, SonarQube, Trivy, Docker Hub, kubectl, Helm and Kubernetes cluster.

> Laptop note: current WSL2 allocation is 4 vCPU and about 5.8 GiB RAM. Run resource-heavy components in phases. A multi-node kubeadm cluster plus Jenkins, SonarQube and full observability is not a realistic all-at-once workload on this allocation. Consider a dedicated Linux VM/host for kubeadm.

## Quick start – Supabase

1. Create a Supabase project.
2. Run `database/supabase/schema.sql` in Supabase SQL Editor.
3. Copy `backend/.env.example` to a local environment file and fill in the Postgres JDBC URL, username and password. JDBC uses DB credentials, not the Supabase anon/service-role API key.
4. Never commit credentials.

## Run backend

```bash
cd backend
mvn -B clean verify
mvn spring-boot:run
```

API: `http://localhost:8080/api/employees`  
Health: `http://localhost:8080/actuator/health`  
Prometheus: `http://localhost:8080/actuator/prometheus`

## Run frontend

```bash
cd frontend
npm install
npm run dev
```

Vite: `http://localhost:5173`. The development proxy forwards `/api` to the backend.

## Local containers

Copy root `.env.example` to `.env`, populate it locally and run:

```bash
docker compose -f docker/compose.yaml --env-file .env up --build
```

Frontend: `http://localhost:8088`.

## CI/CD behaviour

- Pull requests: build/tests, frontend build, SonarQube analysis and Trivy filesystem scan. No image publication or deployment.
- Push to `main`: validations, commit-SHA image tags, image scans and Docker Hub push.
- Kubernetes deployment is opt-in using Jenkins parameter `DEPLOY_TO_K8S`; it remains false until credentials and cluster are configured.
- HIGH/CRITICAL Trivy findings fail the gate by default. Review actual findings instead of blindly suppressing them.

## Jenkins setup

Create:
- `dockerhub-creds`: Docker Hub username + access token.
- `kubeconfig-dev`: least-privilege kubeconfig secret-file credential.
- Configure SonarQube server in Jenkins with name `sonarqube`.

Agent needs JDK 21, Maven 3.9+, Node 20+, Docker CLI/daemon access, Trivy and (for deploy) Helm/kubectl. Create a Pipeline job using “Pipeline script from SCM” and this repository's Jenkinsfile. Configure GitHub push/PR webhook to `https://YOUR-JENKINS-URL/github-webhook/`. A WSL-local Jenkins URL is not reachable by GitHub unless securely exposed or hosted.

Replace `CHANGE_ME` in Jenkinsfile with your Docker Hub namespace.

## Important security/production notes

- Supabase is hosted Postgres; Spring Boot connects using server-side PostgreSQL JDBC credentials.
- Never put Supabase service-role credentials in frontend/browser code.
- SQL enables RLS and revokes direct anon/authenticated table access. Configure a dedicated restricted DB role for the backend before production use.
- Only Actuator health/info/prometheus are exposed.
- This is a learning/lab scaffold, not production-certified. Add authentication/authorization, DB migrations, backups, TLS, secret rotation, image signing/SBOM, network policies and a reviewed threat model before production.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Local setup](docs/LOCAL-SETUP.md)
- [CI/CD and Jenkins](docs/CI-CD.md)
- [Security controls](docs/SECURITY.md)
- [Operations and monitoring](docs/OPERATIONS.md)

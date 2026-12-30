# Architecture

Delivery: GitHub push/PR -> Jenkins webhook -> checkout -> Maven tests/package -> frontend build -> SonarQube quality gate -> Trivy filesystem scan -> Docker build -> Trivy image scan -> Docker Hub push (main only) -> optional Helm deployment.

Runtime: Browser -> React static UI via Nginx -> /api proxy -> Spring Boot REST API -> Supabase hosted PostgreSQL via JDBC.

Frontend/backend are separate deployments and images. Supabase is an external managed database. Jenkins orchestrates delivery. Prometheus/Grafana/Loki/Alloy provide metrics, dashboards and logs.

Laptop: WSL2 has 4 vCPU and about 5.8 GiB RAM. Run heavy components in phases. kubeadm needs a supported Linux host, container runtime and working kernel/network prerequisites; WSL2 is not equivalent to a dedicated Linux VM.

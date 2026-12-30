# CI/CD

Create a Jenkins Pipeline job using “Pipeline script from SCM” and this repository's Jenkinsfile. Configure GitHub push/PR events to `https://YOUR-JENKINS-URL/github-webhook/`. WSL-local Jenkins is not reachable from GitHub without a secure public endpoint or hosted runner.

Pipeline: Checkout -> Maven verify -> frontend npm ci/build -> SonarQube analysis and quality gate on main -> Trivy filesystem scan -> build images -> Trivy image scan -> Docker Hub push for main -> opt-in Helm deployment.

Agent prerequisites: JDK 21, Maven 3.9+, Node 20+, Docker CLI/daemon access, Trivy; Helm/kubectl for deploy. Configure Jenkins SonarQube server name `sonarqube`. Credentials: `dockerhub-creds` (username/access token), `kubeconfig-dev` (secret file). Configure SonarQube webhook back to Jenkins. Replace `CHANGE_ME` with Docker Hub namespace.

Deployment parameter defaults false until the cluster, namespace, DB secret and least-privilege kubeconfig are configured. Backlog: frontend tests, SBOM, signing, provenance, PR status checks, approval, rollout smoke tests and rollback automation.

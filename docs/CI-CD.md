# CI/CD

## Trigger
Create a Jenkins Multibranch Pipeline (recommended) or Pipeline job configured from SCM. Set this repo as source and use the root Jenkinsfile. Configure GitHub push and pull-request webhooks to `https://YOUR-JENKINS-URL/github-webhook/`. A WSL-only Jenkins URL is not reachable from GitHub; use a secure publicly reachable endpoint or hosted agent.

## Pipeline
Checkout -> Maven verify -> frontend npm install/build -> SonarQube analysis + quality gate on main -> Trivy filesystem scan -> build immutable Git-SHA images -> Trivy image scans -> Docker Hub push on main -> opt-in Helm deployment.

## Jenkins agent
JDK 21, Maven 3.9+, Node.js 20+, Docker CLI with daemon access, Trivy. Add Helm/kubectl for deployment. Configure SonarQube server in Jenkins as `sonarqube` and configure its webhook back to Jenkins.

## Credentials
- `dockerhub-creds`: Docker Hub username + access token.
- `kubeconfig-dev`: secret-file credential with least-privilege deploy permissions.
- SonarQube token: configure through Jenkins SonarQube server settings.

Replace `CHANGE_ME` with your Docker Hub namespace. The boolean parameter `DEPLOY_TO_K8S` defaults false. Enable only once the cluster, DB Secret, image pull access and kubeconfig are ready.

## Notes
The current pipeline runs filesystem scanning on every branch; image build/publish and deployment are main-only. Add SonarQube PR decoration/status checks after configuring GitHub integration. For full enterprise flow, add SBOM generation, signing/provenance, manual production approval, smoke tests and rollback.

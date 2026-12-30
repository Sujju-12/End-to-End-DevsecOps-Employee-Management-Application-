# Security

- Never store credentials in Git. Use Jenkins Credentials and Kubernetes Secrets.
- Use Docker Hub access tokens and immutable commit-SHA tags.
- Trivy gates fail on HIGH/CRITICAL findings; review and document accepted risks.
- Backend container runs non-root; Kubernetes pod security contexts use non-root and RuntimeDefault seccomp.
- Only Actuator health/info/prometheus are exposed.
- SQL enables RLS and revokes direct anon/authenticated access. Create a dedicated restricted database user for the backend before deployment.
- Keep Supabase DB credentials server-side and use TLS.
- Give Jenkins deployment identity least-privilege RBAC.
- Add NetworkPolicies and ingress TLS before public exposure.

Not yet production-ready: authentication/authorization, migration tooling, backups, rate limits, secret rotation, SBOM, image signing, provenance and full threat modelling.

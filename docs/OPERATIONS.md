# Operations

## Kubernetes
```bash
kubectl get nodes -o wide
kubectl get pods -n employee-management
kubectl get svc -n employee-management
kubectl rollout status deployment/employee-management-backend -n employee-management
kubectl logs -n employee-management deployment/employee-management-backend --tail=100
```

## API
```bash
curl -fsS http://API_HOST:8080/actuator/health
curl -fsS http://API_HOST:8080/actuator/prometheus | head
```

## Failure drills
1. Deploy an invalid image tag in a test namespace; inspect ImagePullBackOff.
2. Set an incorrect DB password in test deployment; inspect readiness and logs, then restore the Secret.
3. Roll back: `helm rollback RELEASE REVISION -n employee-management`.
4. Observe metrics/logs during drills.

Alert ideas: API unavailable, elevated 5xx rate, p95 latency, pod restarts, CPU/memory pressure, node NotReady.

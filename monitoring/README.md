# Observability

Install after the cluster is stable:
- Prometheus + Grafana: kube-prometheus-stack Helm chart.
- Loki: Grafana Loki Helm chart (single-binary mode for small lab).
- Alloy: Grafana Alloy DaemonSet for container log collection and forwarding.

The supplied Prometheus file is a static scrape example; adapt discovery/ServiceMonitor to the chart. Spring Boot exposes `/actuator/prometheus`.

Dashboards: node and pod CPU/memory, restarts, API request rate/latency/status, JVM heap/GC and Loki logs. Alerts: API unavailable, 5xx increase, restart spike and resource pressure.

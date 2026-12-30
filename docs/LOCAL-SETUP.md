# Local setup

## 1. Required tools
Install/check Java 21, Maven 3.9+, Node 20+, npm, Docker and Git.

## 2. Supabase hosted Postgres
1. Create a Supabase project.
2. Run `database/supabase/schema.sql` in the Supabase SQL Editor.
3. In Project Settings -> Database, copy the JDBC-compatible host, port, database name, username and password. A Supabase pooler may require a different username/port from the direct connection; follow the connection string shown in the dashboard.
4. Set environment variables locally:
   - `SPRING_DATASOURCE_URL` e.g. `jdbc:postgresql://HOST:PORT/postgres?sslmode=require`
   - `SPRING_DATASOURCE_USERNAME`
   - `SPRING_DATASOURCE_PASSWORD`
5. These are PostgreSQL credentials, not Supabase `anon` or `service_role` API keys. Do not expose database credentials in React or commit them to Git.
6. Before connecting the application, create a dedicated least-privilege database login for the API and grant only the required schema/table/sequence privileges. Do not use a Supabase administrative password for a long-lived production application.

## 3. Run backend
```bash
cd backend
mvn -B clean verify
mvn spring-boot:run
```
The application uses Hibernate schema validation. The SQL schema must exist first.

## 4. Run frontend
```bash
cd frontend
npm install
npm run dev
```
Vite serves on port 5173 and proxies `/api` to localhost:8080.

## 5. Test
```bash
curl -fsS http://localhost:8080/actuator/health
curl -i http://localhost:8080/api/employees
```

## 6. Docker Compose
Create root `.env` from `.env.example` and populate only local values:
```bash
docker compose -f docker/compose.yaml --env-file .env up --build
```
UI: http://localhost:8088

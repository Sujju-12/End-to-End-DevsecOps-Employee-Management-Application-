# Local setup

1. Install/check Java 21, Maven 3.9+, Node 20+, npm, Docker and Git.
2. Create a Supabase project and run `database/supabase/schema.sql` in SQL Editor.
3. Set `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD` in your local shell. Use Supabase Project Settings -> Database JDBC connection details (direct or suitable pooler). Require TLS (`sslmode=require`).
4. JDBC uses PostgreSQL credentials, not Supabase anon/service-role API keys.
5. In backend/: `mvn clean verify`, then `mvn spring-boot:run`.
6. In frontend/: `npm install`, then `npm run dev`.
7. Verify: `curl -i http://localhost:8080/actuator/health` and `curl -i http://localhost:8080/api/employees`.

Spring's standard physical naming strategy maps Java camelCase to SQL snake_case. The schema and entity explicitly align column names.

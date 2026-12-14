# SPEC-INFRA-002: Backend and Frontend Dockerfiles

## 1. Specification Metadata

- Specification ID: SPEC-INFRA-002
- Feature Name: Backend and Frontend Dockerfiles
- Domain: INFRA
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-INFRA-001, SPEC-INFRA-003
- Related Tasks: TASK-INFRA-002

## 2. Purpose

Defines the container images of the application.

## 3. Scope

### In Scope
- `backend/Dockerfile`, `frontend/Dockerfile`.

### Out of Scope
- Compose wiring.

## 4. Functional Requirements

- **FR-INFRA-002.1** — The backend image shall be based on `registry.redhat.io/ubi9/openjdk-17-runtime:latest`, create a user `appuser` (uid 1001), copy `target/bookworm-*.jar` as `app.jar`, run as USER 1001, expose 8080, declare a curl HEALTHCHECK on `/actuator/health` and start `java -XX:+UseContainerSupport -XX:MaxRAMPercentage=75.0 -jar app.jar`.
- **FR-INFRA-002.2** — The frontend image shall build with `registry.redhat.io/ubi9/nodejs-20-minimal:latest` (`npm ci`, `npm run build`, build argument `VITE_API_BASE_URL`), then serve `dist` from `registry.redhat.io/ubi9/nginx-120:latest` using `nginx.conf`, exposing port 80.

## 5. Business Rules

- **BR-INFRA-002.1** — The backend Dockerfile copies a pre-built JAR; the JAR must be produced beforehand with Maven (`target/bookworm-*.jar`), it does not build the code itself.
- **BR-INFRA-002.2** — The frontend Dockerfile does not set a non-root USER explicitly `[inherits base image default, NOT VERIFIED IN SOURCE CODE]`.
- **BR-INFRA-002.3** — Base images are pulled from the Red Hat registry and require registry access.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/Dockerfile` — Backend image.
- `frontend/Dockerfile` — Frontend image.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Non-root runtime user for the backend image.

## 13. Acceptance Criteria

GIVEN a built JAR in `backend/target`
WHEN the backend image is built
THEN the container runs as uid 1001

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-INFRA-001

## 16. Traceability

- Specification ID: SPEC-INFRA-002
- Requirement IDs: FR-INFRA-002.1, FR-INFRA-002.2, BR-INFRA-002.1, BR-INFRA-002.2, BR-INFRA-002.3
- Backend source files: `backend/Dockerfile`; `frontend/Dockerfile`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No `.dockerignore` file was found in the repository root listing `[NOT VERIFIED IN SOURCE CODE]`.

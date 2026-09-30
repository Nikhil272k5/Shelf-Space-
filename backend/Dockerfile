FROM registry.redhat.io/ubi9/openjdk-17-runtime:latest AS runtime

WORKDIR /app

RUN useradd -m -u 1001 appuser

COPY target/bookworm-*.jar app.jar

RUN chown appuser:appuser app.jar

USER 1001

EXPOSE 8080

HEALTHCHECK --interval=10s --timeout=5s --retries=12 \
  CMD curl -f http://localhost:8080/actuator/health || exit 1

ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-XX:MaxRAMPercentage=75.0", "-jar", "app.jar"]

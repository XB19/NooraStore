FROM eclipse-temurin:17-jdk AS build
WORKDIR /app
COPY .mvn .mvn
COPY mvnw pom.xml ./
RUN sh ./mvnw -B -q dependency:go-offline
COPY src src
RUN sh ./mvnw -B -q package -DskipTests

FROM eclipse-temurin:17-jre
WORKDIR /app
RUN useradd --system noora && mkdir uploads && chown noora uploads
COPY --from=build /app/target/noora-store-backend-*.jar app.jar
USER noora
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]

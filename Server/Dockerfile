# ------------ Stage 1: Build ------------
FROM maven:3.9.4-eclipse-temurin-21 AS build
WORKDIR /app

# Copy pom.xml first and download deps (cache layer)
COPY pom.xml .
RUN mvn -q -e -B dependency:resolve dependency:resolve-plugins

# Copy source code
COPY src ./src
RUN mvn -q -e -B package -DskipTests

# ------------ Stage 2: Run ------------
FROM eclipse-temurin:21-jdk
WORKDIR /app

# Copy the built JAR from the build stage
COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]

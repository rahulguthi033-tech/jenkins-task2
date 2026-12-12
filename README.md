# Jenkins CI/CD Pipeline with Docker

## Project Overview

This project demonstrates a simple automated CI/CD pipeline using **Jenkins**, **GitHub**, **Node.js**, and **Docker** on an Ubuntu AWS EC2 instance.

When code is pushed to the GitHub `main` branch, a GitHub webhook triggers Jenkins. Jenkins checks out the source code, installs dependencies, runs the test command, builds a Docker image, and deploys the application in a Docker container.

## Technologies Used

- AWS EC2 – Ubuntu
- Git and GitHub
- Jenkins
- GitHub Webhooks
- Node.js 22 and npm
- Docker

## CI/CD Workflow

```text
Developer
   |
   | git push
   v
GitHub Repository
   |
   | GitHub Webhook
   v
Jenkins Pipeline
   |
   +--> Checkout
   |
   +--> Build (npm ci)
   |
   +--> Test (npm test)
   |
   +--> Docker Build
   |
   +--> Deploy (Docker container)
   |
   v
Running Node.js Application
```

## Jenkins Pipeline Stages

1. **Checkout** – Retrieves the source code from GitHub.
2. **Build** – Installs the Node.js dependencies using `npm ci`.
3. **Test** – Runs `npm test`, which checks the JavaScript syntax with `node --check app.js`.
4. **Docker Build** – Builds the Docker image using the project's `Dockerfile`.
5. **Deploy** – Removes the previous container with the configured name and starts the updated container on port `3000`.

## Project Structure

```text
jenkins-task2/
├── app.js
├── package.json
├── package-lock.json
├── Dockerfile
├── .dockerignore
├── Jenkinsfile
├── README.md
└── screenshots/
    ├── 01-nodejs-test-and-start.webp
    ├── 02-docker-image-container-and-logs.webp
    ├── 03-jenkins-pipeline-stage-view.webp
    └── 04-deployed-application-browser.webp
```

## Screenshots

### 1. Node.js application test and start

The terminal shows `npm test` completing and the application starting on port `3000`.

![Node.js test and start.png](https://github.com/rahulguthi033-tech/jenkins-task2/blob/main/screenshots/01-nodejs-test-and-start.png)

### 2. Docker image, running container, and application logs

The terminal shows the Docker image, the running `jenkins-task2-container`, its port mapping, and application startup logs.

![Docker image, container, and logs](https://github.com/rahulguthi033-tech/jenkins-task2/blob/main/screenshots/02-docker-image-container-and-logs.png)

### 3. Jenkins pipeline stage view

The Jenkins Stage View shows the successful pipeline run across Checkout, Build, Test, Docker Build, Deploy, and Declarative Post Actions. The screenshot also includes an earlier failed run, followed by a successful run.

![Jenkins pipeline stage view](https://github.com/rahulguthi033-tech/jenkins-task2/blob/main/screenshots/03-jenkins-pipeline-stage-view.png)

### 4. Deployed application in the browser

The browser shows the application served on port `3000`, including the updated automatic Jenkins CI/CD pipeline message.

![Deployed application](https://github.com/rahulguthi033-tech/jenkins-task2/blob/main/screenshots/04-deployed-application-browser.png)

## Run the Application Manually

Install dependencies:

```bash
npm install
```

Run the test:

```bash
npm test
```

Start the application:

```bash
npm start
```

The application listens on port `3000`.

## Build and Run with Docker

Build the image:

```bash
docker build -t jenkins-task2:v1 .
```

Run the container:

```bash
docker run -d --name jenkins-task2-container -p 3000:3000 jenkins-task2:v1
```

Check the running container and logs:

```bash
docker ps
docker logs jenkins-task2-container
```

## GitHub Webhook

A GitHub webhook is configured to send push events to Jenkins. A push to the configured branch can automatically trigger the Jenkins pipeline.

## Learning Outcomes

- Set up Jenkins on an Ubuntu EC2 instance.
- Connected a GitHub repository to a Jenkins Pipeline job.
- Created a declarative `Jenkinsfile`.
- Automated dependency installation and application testing.
- Built a Docker image from a Node.js application.
- Deployed the application in a Docker container.
- Configured a GitHub webhook for automatic pipeline triggering.

## Repository

GitHub: https://github.com/rahulguthi033-tech/jenkins-task2

---

**Note:** Replace any example host or public IP address with your current EC2 public IP when documenting application access. Do not publish credentials, access tokens, private keys, or Jenkins initial admin passwords in this repository.

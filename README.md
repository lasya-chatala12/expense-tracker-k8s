#  Expense Tracker (Docker + Kubernetes)

## Project Overview

This project is a **full-stack Expense Tracker Web Application** developed to demonstrate practical knowledge of:

* Version Control using Git
* Containerization using Docker
* Container Orchestration using Kubernetes

The application allows users to:

* Add expenses
* View all expenses
* Delete expenses
* Track total spending

---

## Architecture

The application follows a **multi-tier architecture**:

* **Frontend**: HTML, CSS, JavaScript (served via backend)
* **Backend**: Node.js + Express (REST APIs)
* **Database**: MongoDB
* **Containerization**: Docker
* **Orchestration**: Kubernetes (Minikube)

---

##  Project Structure

```
expensetracker/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── Dockerfile
│   └── public/
│       ├── index.html
│       ├── script.js
│       └── style.css
│
├── k8s/
│   ├── backend.yaml
│   ├── backend-service.yaml
│   ├── mongo.yaml
│   └── mongo-service.yaml
│
├── docker-compose.yml
├── README.md
```

---

## Technologies Used

* Node.js
* Express.js
* MongoDB (Mongoose)
* HTML, CSS, JavaScript
* Docker
* Kubernetes (Minikube)
* Git & GitHub

---

##  Features

* Add expense with amount and category
* View all expenses
* Delete expenses
* Dynamic total calculation
* Clean UI

---

##  How to Run (Docker)

### 1. Clone Repository

```
git clone https://github.com/<your-username>/expense-tracker-k8s.git
cd expensetracker
```

### 2. Run using Docker Compose

```
docker-compose up --build
```

### 3. Open in Browser

```
http://localhost:5050
```

---

## ☸️ How to Run (Kubernetes)

### 1. Start Minikube

```
minikube start
```

### 2. Use Minikube Docker

```
minikube docker-env --shell cmd
```

(copy and run SET commands)

### 3. Build Image

```
docker build -t expense-backend ./backend
```

### 4. Apply Kubernetes Files

```
kubectl apply -f k8s/
```

### 5. Check Pods

```
kubectl get pods
```

### 6. Access Application

```
minikube service backend-service
```

---

## Learning Outcomes

* Implemented full-stack web application
* Used Git for version control with incremental commits
* Containerized application using Docker
* Deployed application using Kubernetes
* Understood multi-tier architecture

---

##  Conclusion

This project demonstrates the integration of development and DevOps practices by building, containerizing, and deploying a scalable web application using modern tools.

# AI-EDR
## AI-Driven Behavioural Endpoint Detection and Response Framework

An intelligent endpoint monitoring system that collects system activity, analyses behavioural patterns using Machine Learning, identifies potentially suspicious activities and displays security insights through a web dashboard.

---

## 1. Project Overview

AI-EDR is a Machine Learning-based Endpoint Detection and Response (EDR) prototype designed to monitor computer activity and identify potentially suspicious behaviour.

Traditional antivirus systems often depend on known malware signatures. This project explores behavioural monitoring by collecting system information such as CPU usage, memory usage, running processes, file activities and network connections.

The collected information is sent to a Machine Learning engine, which analyses the telemetry and generates a prediction with a risk score.

The results are stored in MongoDB and displayed through a React-based security dashboard.

### Main Objectives

- Monitor endpoint system activities.
- Collect process, memory, CPU and network information.
- Track file creation, modification and deletion activities.
- Analyse collected telemetry using Machine Learning.
- Generate risk scores and classify activity into LOW, MEDIUM and HIGH levels.
- Display detected security alerts through a web dashboard.
- Support automated telemetry collection and monitoring.
- Provide a synthetic threat simulator for testing and demonstration.

---

## 2. System Architecture

The project consists of four major components:

1. **Endpoint Agent:** Collects system telemetry from the monitored computer.
2. **Backend Server:** Receives telemetry, communicates with the ML engine and manages database operations.
3. **Machine Learning Engine:** Analyses telemetry and predicts suspicious behaviour.
4. **Frontend Dashboard:** Displays endpoint information, telemetry, risk scores and security alerts.

A separate synthetic threat simulator is also provided for testing the detection pipeline.

### 2.1 High-Level Architecture

```mermaid
flowchart TD
    A["Monitored Computer"] --> B["Python Endpoint Agent"]
    B --> C["Node.js / Express Backend"]
    C --> D["Python ML Engine"]
    D --> E["Risk Prediction"]
    E --> C
    C --> F[("MongoDB Database")]
    F --> G["React Frontend Dashboard"]
    G --> H["Security Monitoring"]
```

### 2.2 Data Flow Architecture

```mermaid
sequenceDiagram
    participant Agent as Endpoint Agent
    participant Backend as Node.js Backend
    participant ML as ML Engine
    participant DB as MongoDB
    participant UI as React Dashboard

    loop Approximately every 5 seconds
        Agent->>Backend: Send system telemetry
        Backend->>ML: Request prediction
        ML-->>Backend: Prediction and risk score
        Backend->>DB: Store telemetry
        Backend->>DB: Store alert if suspicious
    end

    UI->>Backend: Request dashboard data
    Backend->>DB: Fetch telemetry and alerts
    DB-->>Backend: Return records
    Backend-->>UI: Send dashboard information
```

### 2.3 Synthetic Threat Simulation Architecture

```mermaid
flowchart TD
    A["Run threat_simulator.py"] --> B["Generate Synthetic Telemetry"]
    B --> C["Submit Artificial Data to Backend"]
    C --> D["Machine Learning Analysis"]
    D --> E["Generate Prediction and Risk Score"]
    E --> F["Store Results in MongoDB"]
    F --> G["Display Results on Dashboard"]
```

**Important:** The synthetic threat simulator is strictly for testing, development and academic demonstration. It does not execute actual malware or perform real cyberattacks.

---

## 3. Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React.js, Tailwind CSS, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Programming Language | Python, JavaScript |
| Machine Learning Library | Scikit-learn |
| ML Algorithm | Random Forest Classifier |
| ML API | FastAPI |
| Model Storage | Joblib |
| Endpoint Monitoring | Python, psutil, Watchdog |
| API Communication | REST API |
| Development Tools | Git, GitHub, VS Code |

### Why Scikit-learn?

Scikit-learn is a Python Machine Learning library used to train, evaluate and make predictions using Machine Learning algorithms.

In this project, Scikit-learn is used to implement the Random Forest classification model.

The model analyses collected telemetry features and predicts whether the activity is normal or suspicious.

---

## 4. How the System Works

### Step 1: Endpoint Monitoring

The Python endpoint agent collects information from the monitored computer.

The collected telemetry includes:

- Process count
- Running process information
- Average process CPU usage
- Average process memory usage
- File creation events
- File modification events
- File deletion events
- Network connection count
- Unique remote IP addresses
- Unique remote ports

The endpoint agent sends telemetry to the backend approximately every five seconds.

### Step 2: Backend Processing

The Node.js backend:

- Receives telemetry from the endpoint agent.
- Validates and processes incoming information.
- Sends telemetry features to the Machine Learning API.
- Receives the prediction and risk score.
- Stores the results in MongoDB.
- Creates security alerts for suspicious predictions.

### Step 3: Machine Learning Analysis

The Python ML engine uses a Random Forest classification model to analyse the collected telemetry.

The model produces:

- **Prediction:** Normal or Suspicious
- **Risk Score:** 0–100
- **Risk Level:** LOW, MEDIUM or HIGH

Current risk thresholds:

| Risk Score | Risk Level |
|---|---|
| 0–30 | LOW |
| 31–69 | MEDIUM |
| 70–100 | HIGH |

These are the project's configured risk thresholds.

The risk score is a model-derived output and should not be interpreted as a confirmed probability of malware infection.

### Step 4: Dashboard Monitoring

The React dashboard displays:

- Total telemetry scans
- Monitored endpoints
- Detected threats
- High-risk alerts
- Endpoint status
- Risk distribution
- Recent security alerts
- Detailed telemetry records

### Step 5: Synthetic Threat Simulation

The project includes a separate Python program called `threat_simulator.py`.

It generates artificial telemetry representing suspicious-looking activity patterns, such as:

- High CPU and memory usage.
- Unusual file activity.
- Increased network connection activity.
- Combined suspicious activity.

The simulator submits these artificial telemetry records directly to the backend.

The backend sends the submitted features to the ML engine, receives the prediction and stores the result in MongoDB.

The frontend dashboard can then display the simulation results.

**This simulator is included only for testing and demonstration purposes. It does not execute actual malware, exploit vulnerabilities or perform real malicious activities.**

---

## 5. Installation and Setup

Follow these steps to install and configure the complete project.

### 5.1 Prerequisites

Install the following software before running the project:

- Git
- Node.js and npm
- Python 3.12
- MongoDB Atlas account or a MongoDB server
- VS Code (recommended)

### 5.2 Clone the Repository

Open Terminal and execute:

```bash
git clone https://github.com/rohith2025/edr-full.git
```

Navigate into the project:

```bash
cd edr-full
```

### 5.3 Setup the Backend

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create an environment file:

```bash
cp .env.example .env
```

Open `.env` and configure the values:

```env
PORT=5001
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
ML_API_URL=http://127.0.0.1:8000
```

Replace the MongoDB placeholder with your actual MongoDB connection string.

Start the backend:

```bash
npm start
```

Backend address:

```text
http://localhost:5001
```

### 5.4 Setup the Machine Learning Engine

Open a new Terminal window from the project root.

Navigate to the ML engine:

```bash
cd edr-full/ml-engine
```

Create a Python virtual environment:

```bash
python3.12 -m venv venv
```

Activate the environment:

```bash
source venv/bin/activate
```

Upgrade pip:

```bash
python -m pip install --upgrade pip
```

Install the required packages:

```bash
pip install -r requirements.txt
```

Start the ML API:

```bash
uvicorn api:app --reload --port 8000
```

ML API address:

```text
http://127.0.0.1:8000
```

**Model requirement:** Make sure the trained model artifact expected by `api.py` is available. If it is not included in the repository, follow your training script to generate it before starting the ML API.

### 5.5 Setup the Endpoint Agent

Open another Terminal window.

Navigate to the endpoint-agent folder:

```bash
cd edr-full/endpoint-agent
```

Create a virtual environment:

```bash
python3 -m venv venv
```

Activate it:

```bash
source venv/bin/activate
```

Install the required packages:

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

Start the endpoint agent:

```bash
python3 agent.py
```

The agent will begin collecting system telemetry and sending it to the backend.

### 5.6 Setup the Frontend

Open another Terminal window.

Navigate to the frontend folder:

```bash
cd edr-full/frontend
```

Install dependencies:

```bash
npm install
```

Create an environment file:

```bash
cp .env.example .env
```

Configure the backend URL:

```env
VITE_API_URL=http://localhost:5001/api
```

Start the frontend:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

---

## 6. Running the Complete Project

The complete project requires four running services.

Open four separate Terminal windows.

### Terminal 1 – Machine Learning Engine

```bash
cd edr-full/ml-engine
source venv/bin/activate
uvicorn api:app --reload --port 8000
```

### Terminal 2 – Backend Server

```bash
cd edr-full/backend
npm start
```

### Terminal 3 – Endpoint Agent

```bash
cd edr-full/endpoint-agent
source venv/bin/activate
python3 agent.py
```

### Terminal 4 – Frontend

```bash
cd edr-full/frontend
npm run dev
```

### Application URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5001 |
| ML Engine | http://127.0.0.1:8000 |

**Recommended startup order:**

1. Ensure MongoDB is available.
2. Start the ML engine.
3. Start the backend server.
4. Start the endpoint agent.
5. Start the frontend.

---

## 7. Testing and Simulation

AI-EDR supports two types of testing:

1. Normal Endpoint Monitoring
2. Synthetic Threat Simulation

### 7.1 Normal Endpoint Monitoring

This test checks whether the endpoint agent can collect and send real system telemetry.

Steps:

1. Start the ML engine and backend.
2. Start the endpoint agent.
3. Allow it to collect normal system activity.
4. Open the frontend dashboard.
5. Check telemetry records and predictions.
6. Observe the generated risk scores.

Run the agent:

```bash
cd edr-full/endpoint-agent
source venv/bin/activate
python3 agent.py
```

The agent collects and submits telemetry approximately every five seconds.

### 7.2 Synthetic Threat Simulation

This test checks how the application processes artificial suspicious-looking telemetry.

The project includes `threat_simulator.py` inside the `endpoint-agent` folder.

**Step 1: Start the required services**

Make sure MongoDB, the ML engine and backend are running.

The frontend should also be running if you want to observe the results immediately.

**Step 2: Open a new Terminal window**

Navigate to the endpoint-agent folder:

```bash
cd edr-full/endpoint-agent
```

**Step 3: Activate the Python environment**

```bash
source venv/bin/activate
```

**Step 4: Run the simulator**

```bash
python3 threat_simulator.py
```

The simulator will submit multiple artificial telemetry profiles to the backend.

**Step 5: Observe the results**

Open the dashboard:

```text
http://localhost:5173
```

Check the following sections:

| Dashboard Section | What to Check |
|---|---|
| Dashboard | Updated scan and threat statistics |
| Telemetry | Submitted simulated telemetry |
| Alerts | Alerts created for suspicious predictions |
| Endpoints | Simulated endpoint records |

---

## 8. Future Enhancements

The following features can improve the project in future versions.

### 8.1 Machine Learning Improvements

- Evaluate Random Forest against other classification algorithms.
- Improve feature engineering and model validation.
- Reduce false-positive and false-negative predictions.
- Introduce Explainable AI to understand why an activity was classified as suspicious.
- Improve the reliability of risk scoring.

### 8.2 Endpoint Monitoring Improvements

- Add more detailed process-level monitoring.
- Improve network traffic analysis.
- Monitor suspicious process behaviour.
- Add file integrity monitoring.
- Support Windows and Linux endpoints in addition to macOS.

### 8.3 Security Improvements

- Add secure endpoint authentication.
- Introduce role-based access control.
- Implement analyst login and session management.
- Add secure communication between agents and backend.
- Implement endpoint isolation as a carefully controlled response feature.

### 8.4 Dashboard Improvements

- Add real-time alert notifications.
- Add detailed endpoint activity timelines.
- Include historical risk analysis.
- Add downloadable security reports.
- Introduce advanced alert filtering and investigation workflows.

### 8.5 Deployment Improvements

- Containerize services using Docker.
- Introduce CI/CD pipelines.
- Deploy backend and ML services to cloud infrastructure.
- Add centralized logging and monitoring.
- Improve application scalability.

---

## 9. Current Project Limitations


- The risk score is a model output, not proof that an endpoint is compromised.
- Network telemetry collection can be restricted by operating system permissions.
- The current endpoint agent is a prototype and does not implement full enterprise-grade EDR capabilities.
- The synthetic threat simulator submits artificial telemetry and does not execute malware.
- The current prototype is primarily developed and tested in a macOS environment.

---

## 10. Conclusion

AI-EDR demonstrates how endpoint monitoring, backend development, Machine Learning and database technologies can be integrated into a single security monitoring platform.

The project provides a foundation for behavioural endpoint monitoring, suspicious activity classification and centralized security visibility.

The inclusion of a synthetic threat simulator also makes it possible to test and demonstrate the complete detection pipeline without executing actual malware.

The long-term goal is to develop this prototype into a more accurate, scalable and intelligent Endpoint Detection and Response solution.

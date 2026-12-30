
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
import pandas as pd
import joblib

app = FastAPI(title="AI-EDR ML Detection API")

# Load trained model
saved = joblib.load("model.pkl")
model = saved["model"]
FEATURES = saved["features"]


class Telemetry(BaseModel):
    processCount: float = Field(ge=0)
    averageProcessCpu: float = Field(ge=0, le=100)
    averageProcessMemory: float = Field(ge=0)
    filesCreated: float = Field(ge=0)
    filesModified: float = Field(ge=0)
    filesDeleted: float = Field(ge=0)
    networkConnections: float = Field(ge=0)
    uniqueRemoteIPs: float = Field(ge=0)
    uniqueRemotePorts: float = Field(ge=0)


@app.get("/")
def home():
    return {"message": "AI-EDR ML API is running"}


@app.get("/health")
def health():
    return {"status": "healthy", "model": "Random Forest"}


@app.post("/predict")
def predict(data: Telemetry):

    try:
        values = data.model_dump()

        input_data = pd.DataFrame(
            [[values[f] for f in FEATURES]],
            columns=FEATURES
        )

        prediction = int(model.predict(input_data)[0])

        probabilities = model.predict_proba(input_data)[0]

        suspicious_index = list(model.classes_).index(1)

        risk_score = round(
            float(probabilities[suspicious_index]) * 100
        )

        if risk_score >= 70:
            risk_level = "HIGH"
        elif risk_score >= 31:
            risk_level = "MEDIUM"
        else:
            risk_level = "LOW"

        return {
            "prediction": (
                "suspicious" if prediction == 1 else "normal"
            ),
            "riskScore": risk_score,
            "riskLevel": risk_level
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

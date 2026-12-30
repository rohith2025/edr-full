
import pandas as pd
import joblib

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

# Load dataset
df = pd.read_csv("dataset/telemetry.csv")

# Features
FEATURES = [
    "processCount",
    "averageProcessCpu",
    "averageProcessMemory",
    "filesCreated",
    "filesModified",
    "filesDeleted",
    "networkConnections",
    "uniqueRemoteIPs",
    "uniqueRemotePorts"
]

X = df[FEATURES]
y = df["label"]

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y
)

# Train model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42,
    class_weight="balanced"
)

model.fit(X_train, y_train)

# Evaluate
predictions = model.predict(X_test)

print("Accuracy:", accuracy_score(y_test, predictions))
print("\nClassification Report:")
print(classification_report(y_test, predictions, zero_division=0))
print("\nConfusion Matrix:")
print(confusion_matrix(y_test, predictions))

# Save model and feature order
joblib.dump(
    {"model": model, "features": FEATURES},
    "model.pkl"
)

print("\nModel saved successfully as model.pkl")

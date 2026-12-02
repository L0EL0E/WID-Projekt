"""
Backend der Passanten-App
===============================================================

Das Backend stellt zwei Endpunkte bereit:

    /api/spec   Vega-Lite-Spezifikation OHNE Daten
    /api/data   Nur die Daten 

Starten (im Ordner backend/ (ändern mit cd ./backend), Umgebung aktiviert):
    python -m uvicorn main:app --reload
"""

import altair as alt
import pandas as pd
from fastapi import (FastAPI, Response)
from fastapi.middleware.cors import CORSMiddleware

df = pd.read_csv("./data/Gesamtdatensatz.csv")
df["timestamp"] = pd.to_datetime(df["timestamp"], utc=True)
df["stunde"] = df["timestamp"].dt.tz_convert("Europe/Zurich").dt.hour

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/spec")
def spec():
    chart = (
        alt.Chart(alt.NamedData(name="passanten"))
        .mark_line()
        .encode(
            x=alt.X(
                "stunde:O", title="Stunde"
            ),
            y=alt.Y(
                "n:Q", title="Ø Passanten pro Stunde"
            ),
        )
        .properties(
            width="container",
            height=250,
        )
    )
    return chart.to_dict()

@app.get("/api/data")
def data(location: str ="Bahnhofstrasse (Mitte)"):
    d = df[df["location_name"] == location]
    print(d.columns)
    agg = (
        d.groupby("stunde", as_index=False)["pedestrians_count"]
        .mean()
        .rename(columns={"pedestrians_count": "n"})
        .round(1)
    )
    return Response(agg.to_json(orient="records"), media_type="application/json")
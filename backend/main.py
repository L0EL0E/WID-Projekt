"""
Backend der Passanten-App
===============================================================

Das Backend stellt vier Endpunkte bereit:

    /api/spec/forschungsfrage   Vega-Lite-Spezifikation für die Forschungsfrage
    /api/spec/datenerkundung    Vega-Lite-Spezifikation für die Datenerkundung
    /api/data/forschungsfrage   Nur die Daten für die Forschungsfrage
    /api/data/datenerkundung    Die Daten für die Datenerkundung

Starten (im Ordner backend/ (ändern mit cd ./backend), Umgebung aktiviert):
    python -m uvicorn main:app --reload
"""

import altair as alt
import pandas as pd
from fastapi import (FastAPI, Response, Request)
from fastapi.middleware.cors import CORSMiddleware
import os, time

df = pd.read_csv("./data/Gesamtdatensatz.csv")
df["ts_zurich"] = pd.to_datetime(df["timestamp"], utc=True).dt.tz_convert("Europe/Zurich")
df["stunde"] = df["ts_zurich"].dt.hour

app = FastAPI()
origins = [os.getenv("FRONTEND_ORIGIN") or "" , "http://localhost:5173"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

hover = alt.selection_point(on='pointerover', empty=False)

async def def_global_header(request: Request, call_next):
    start = time.perf_counter()
    response = await call_next(request)
    duration_ms = (time.perf_counter() - start) * 1000
    response.headers["X-Process-Time"] = f"{duration_ms:.2f} ms"
    return response

def def_spec_forschungsfrage():
    chart = (
        alt.Chart(alt.NamedData(name="passanten"))
        .mark_bar()
        .encode(
            x=alt.X("location_name:N", title="Messstelle"),  
            y=alt.Y("kinder:Q", title="Anzahl Kinder"),
        tooltip=[
            alt.Tooltip("location_name:N", title="Messstelle"),
            alt.Tooltip("kinder:Q", title="Anzahl Kinder")
        ]
        ).add_params(hover)
        .properties(
            width="container",
            height=250,
        )
    )
    return chart.to_dict()

def def_spec_datenerkundung():
    return

def def_data_forschungsfrage(month: str = "2025-06"):
    year_str, month_str = month.split("-")
    year, m = int(year_str), int(month_str)
    
    d = df[(df["ts_zurich"].dt.year == year) & (df["ts_zurich"].dt.month == m)]

    agg = (
        d.groupby("location_name", as_index=False)["child_pedestrians_count"]
        .sum()
        .rename(columns={"child_pedestrians_count": "kinder"})
    )
    agg["kinder"] = agg["kinder"].round().astype(int)
    agg["monat"] = month

    return Response(agg.to_json(orient="records"), media_type="application/json")

def def_data_datenerkundung():
    return

@app.middleware("http")
def global_header(request: Request, call_next):
    return def_global_header(request, call_next)

@app.get("/api/spec/forschungsfrage")
def spec_forschungsfrage():
    return def_spec_forschungsfrage()

@app.get("/api/spec/datenerkundung")
def spec_datenerkundung():
    return def_spec_datenerkundung()

@app.get("/api/data/forschungsfrage")
def data_forschungsfrage():
    return def_data_forschungsfrage()

@app.get("/api/data/datenerkundung")
def data_datenerkundung():
    return def_data_datenerkundung()
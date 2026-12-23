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
from fastapi import (FastAPI, Response, Request, Query)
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

standorte_map = {
    "Nord": "Bahnhofstrasse (Nord)",
    "Mitte": "Bahnhofstrasse (Mitte)",
    "Süd": "Bahnhofstrasse (Süd)",
    "Lintheschergasse": "Lintheschergasse",
}

async def def_global_header(request: Request, call_next):
    start = time.perf_counter()
    response = await call_next(request)
    duration_ms = (time.perf_counter() - start) * 1000
    response.headers["X-Process-Time"] = f"{duration_ms:.2f} ms"
    return response

def def_spec_forschungsfrage():
    chart = (
        alt.Chart(alt.NamedData(name="passanten"))
        .mark_bar(color='#0b3a6b')
        .encode(
            x=alt.X("location_name:N", title="Messstelle"),  
            y=alt.Y("anteil:Q", title="Anteil Kinder", axis=alt.Axis(format="%")),
        tooltip=[
            alt.Tooltip("location_name:N", title="Messstelle"),
            alt.Tooltip("anteil:Q", title="Anteil Kinder", format=".2%"),
            alt.Tooltip("kinder:Q", title="Anzahl Kinder"),      
            alt.Tooltip("gesamt:Q", title="Passanten gesamt", format=","),
        ]
        ).add_params(hover)
        .properties(
            width="container",
            height=250,
        )
    )
    return chart.to_dict()

def def_spec_datenerkundung():
    chart = (
        alt.Chart(alt.NamedData(name="erkundung"))
        .mark_line(point=alt.OverlayMarkDef(size=25))
        .encode(
            x=alt.X("zeit:T", title="Zeitraum", axis=alt.Axis(labelOverlap="parity")),
            y=alt.Y("anzahl:Q", title="Anzahl Passanten"),
            color=alt.Color("location_name:N", title="Messstelle"),
            tooltip=[
                alt.Tooltip("zeit:T", title="Zeitraum"),
                alt.Tooltip("anzahl:Q", title="Anzahl"),
                alt.Tooltip("location_name:N", title="Messstelle")
            ],
        )
        .add_params(hover)
        .properties(width="container", height=250)
    )
    return chart.to_dict()

def waehle_zaehlspalte(personengruppen: list[str], richtungen: list[str]) -> str:
    pg = set(personengruppen)
    ri = set(richtungen)

    if pg == {"Kinder"} and ri == {"right to left"}:
        return "child_rtl_pedestrians_count"
    if pg == {"Kinder"} and ri == {"left to right"}:
        return "child_ltr_pedestrians_count"
    if pg == {"Erwachsene"} and ri == {"right to left"}:
        return "adult_rtl_pedestrians_count"
    if pg == {"Erwachsene"} and ri == {"left to right"}:
        return "adult_ltr_pedestrians_count"
    if pg == {"Kinder"}:
        return "child_pedestrians_count"
    if pg == {"Erwachsene"}:
        return "adult_pedestrians_count"
    if ri == {"right to left"}:
        return "rtl_pedestrians_count"
    if ri == {"left to right"}:
        return "ltr_pedestrians_count"
    return "pedestrians_count"

def def_data_forschungsfrage(month: str = "2025-06"):
    year_str, month_str = month.split("-")
    year, m = int(year_str), int(month_str)
    
    d = df[(df["ts_zurich"].dt.year == year) & (df["ts_zurich"].dt.month == m)]

    agg = (
        d.groupby("location_name", as_index=False)
        .agg(kinder=("child_pedestrians_count", "sum"),
             gesamt=("pedestrians_count", "sum"))
    )
    agg["anteil"] = (agg["kinder"] / agg["gesamt"]).fillna(0).round(4) # fillna verhinter null (falss Messung 0 hat)
    agg["kinder"] = agg["kinder"].round().astype(int)
    agg["gesamt"] = agg["gesamt"].round().astype(int)
    agg["monat"] = month

    return Response(agg.to_json(orient="records"), media_type="application/json")

def def_data_datenerkundung(
    standorte: list[str] | None = None,
    von_datum: str | None = None,
    bis_datum: str | None = None,
    gruppierung: str = "Tag",
    personengruppen: list[str] | None = None,
    richtungen: list[str] | None = None,
    temp_min: float = -30.0,
    temp_max: float = 50.0,
):
    standorte = standorte or []
    personengruppen = personengruppen or []
    richtungen = richtungen or []

    d = df[(df["temperature"] >= temp_min) & (df["temperature"] <= temp_max)].copy()

    if standorte:
        mapped = [standorte_map.get(s, s) for s in standorte]
        d = d[d["location_name"].isin(mapped)]

    if von_datum:
        von_ts = pd.Timestamp(von_datum, tz="Europe/Zurich")
        d = d[d["ts_zurich"] >= von_ts]

    if bis_datum:
        bis_ts = pd.Timestamp(bis_datum, tz="Europe/Zurich") + pd.Timedelta(days=1)
        d = d[d["ts_zurich"] < bis_ts]

    freq_map = {
        "Stunde": "h",
        "Tag": "D",
        "Woche": "W",
        "Monat": "M",
    }
    freq = freq_map.get(gruppierung, "D")
    d["zeit"] = d["ts_zurich"].dt.tz_localize(None).dt.to_period(freq).dt.start_time.astype(str)

    col = waehle_zaehlspalte(personengruppen, richtungen)
    agg = (
        d.groupby(["zeit", "location_name"], as_index=False)[col]
        .sum()
        .rename(columns={col: "anzahl"})
    )
    agg["anzahl"] = agg["anzahl"].round().astype(int)

    return Response(agg.to_json(orient="records"), media_type="application/json")

@app.middleware("http")
async def global_header(request: Request, call_next):
    start = time.perf_counter()
    response = await call_next(request)
    duration_ms = (time.perf_counter() - start) * 1000
    response.headers["X-Process-Time"] = f"{duration_ms:.2f} ms"
    return response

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
def data_datenerkundung(
    standorte: list[str] | None = Query(default=None),
    von_datum: str | None = None,
    bis_datum: str | None = None,
    gruppierung: str = "Tag",
    personengruppen: list[str] | None = Query(default=None),
    richtungen: list[str] | None = Query(default=None),
    temp_min: float = -30.0,
    temp_max: float = 50.0,
):
    return def_data_datenerkundung(
        standorte=standorte,
        von_datum=von_datum,
        bis_datum=bis_datum,
        gruppierung=gruppierung,
        personengruppen=personengruppen,
        richtungen=richtungen,
        temp_min=temp_min,
        temp_max=temp_max,
    )
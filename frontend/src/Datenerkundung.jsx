import { useEffect, useState } from "react";
import { KarteExploration } from "./Karte_Exploration";
import { Filter } from "./Filter";
import dayjs from "dayjs";
import { Fakten } from "./Fakten";
import { Graph } from "./Graph";

const API = "http://localhost:8000/api"

export const anfangsfilter = {
    standorte: [],
    vonDatum: dayjs('2025-06-01'),
    bisDatum: dayjs('2025-06-30'),
    gruppierung: "Tag",
    personengruppen: [], 
    richtungen: [], 
    temperatur: [-30, 50],
};


export const Datenerkundung = () => {
    const [filter, setFilter] = useState(anfangsfilter);
    const [spec, setSpec] = useState(null);
    const [rows, setRows] = useState(null);

    const reset_filter_button = () => {setFilter(anfangsfilter)};

    useEffect(() => {
        fetch(`${API}/spec/datenerkundung`)
        .then((res) => res.json())
        .then((res) => setSpec(res))
        .catch((err) => console.error("Spec konnte nicht geladen werden:", err))
    }, []);

    useEffect(() => {
        const params = new URLSearchParams();

        filter.standorte.forEach((s) => params.append("standorte", s));
        filter.personengruppen.forEach((p) => params.append("personengruppen", p));
        filter.richtungen.forEach((r) => params.append("richtungen", r));

        if (filter.vonDatum) {
            params.append("von_datum", dayjs(filter.vonDatum).format("YYYY-MM-DD"));
        }
        if (filter.bisDatum) {
            params.append("bis_datum", dayjs(filter.bisDatum).format("YYYY-MM-DD"));
        }

        params.append("gruppierung", filter.gruppierung);
        params.append("temp_min", filter.temperatur[0]);
        params.append("temp_max", filter.temperatur[1]);

        fetch(`${API}/data/datenerkundung?${params.toString()}`)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);  // Fehler und fehlende Daten abfragen
                return res.json();})
        .then((res) => setRows(res))
        .catch((err) => console.error("Daten konnten nicht geladen werden:", err));

    }, [filter]);

    return(
    <div className="datenerkundung">
        <div className="unterkapitel">Datenerkundung</div>
        <div style={{padding: 10, backgroundColor: '#f3f8fe'}}>
            Nun bist du an der Reihe, erkunde die Daten auf deine Weise und versuche dich durch die verschiedenen Filter zu klicken
        </div>
        <div className="darstellungen">          
            <div className="karte-container">
                <KarteExploration filter={filter} setFilter={setFilter}/>
            </div>
            <Filter
            filter={filter}
            setFilter={setFilter}
            reset_filter_button={reset_filter_button}
            />
            <Fakten filter={filter} data={rows} ></Fakten>
            <Graph filter={filter} spec={spec} data={rows} name="erkundung"/>
            

        </div>
    </div>
    );
};
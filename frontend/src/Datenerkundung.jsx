import { useState } from "react";
import { KarteExploration } from "./Karte_Exploration";
import { Filter } from "./Filter";
import { VisuelleDarstellungen } from "./VisuelleDarstellungen";

export const anfangsfilter = {
    standorte: [],
    vonDatum: null,
    bisDatum: null,
    gruppierung: "Tag",
    personengruppen: [], 
    richtungen: [], 
    temperatur: [-30, 50],
};


export const Datenerkundung = () => {
    const [filter, setFilter] = useState(anfangsfilter)
    const reset_filter_button = () => {setFilter(anfangsfilter)}

    return(
    <div className="datenerkundung">
        <div className="unterkapitel">Datenerkundung</div>
        <div style={{padding: 10}}>
            Nun bist du an der Reihe, erkunde die Daten auf deine Weise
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
            <VisuelleDarstellungen filter={filter}/>
        </div>
    </div>
    );
};
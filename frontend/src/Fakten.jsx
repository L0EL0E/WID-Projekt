import { Button } from "@mui/material"

export const Fakten = ({filter, data = []}) => {
    const rows = Array.isArray(data) ? data : [];
    
    const gesamt = rows.reduce((summe, eintrag) => summe + (eintrag.anzahl ?? 0), 0);
    const durchschnitt = rows.length > 0 ? Math.round(gesamt / rows.length) : 0;
    const maximum = rows.reduce(
        (max, eintrag) => Math.max(max, eintrag.anzahl ?? 0),
        0
    );

    return(
    /*<div className="fakten">
        <div>Gruppierung: {filter.gruppierung}</div>
        <div>Temperatur: {filter.temperatur[0]}°C bis {filter.temperatur[1]}°C</div>
        <Button variant="outlined">test1</Button>
        <Button variant="outlined">test2</Button>
        <Button variant="outlined">test3</Button>
        
    </div>*/
    <div className="fakten">
            <div><strong>Kennzahlen</strong></div>
            <div>Gesamt: {gesamt.toLocaleString("de-CH")}</div>
            <div>Durchschnitt ({filter.gruppierung}): {durchschnitt.toLocaleString("de-CH")}</div>
            <div>Spitzenwert: {maximum.toLocaleString("de-CH")}</div>
            <div>Datensätze: {rows.length}</div>
            <div>
                Temperaturfilter: {filter.temperatur[0]}°C bis {filter.temperatur[1]}°C
            </div>
        </div>
)}
import { Karte } from "./Karte";
import { Filter } from "./Filter";
import { Erkundungsgraph } from "./Erkundungsgraph";


export const Datenerkundung = () => (
    <div className="datenerkundung">
        <div className="unterkapitel">Datenerkundung</div>
        <div style={{padding: 10}}>Nun bist du an der Reihe, erkunde die Daten auf deine Weise</div>
        <div className="darstellungen">
            
            <div className="karte-container">
                <Karte/>
            </div>
            <Filter/>
            <Erkundungsgraph className="graph-container">
                platzhalter für Graph
            </Erkundungsgraph>
        </div>
    </div>
)
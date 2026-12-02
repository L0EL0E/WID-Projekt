import { Karte } from "./Karte";
import { Filter } from "./Filter";
import { VisuelleDarstellungen } from "./VisuelleDarstellungen";


export const Datenerkundung = () => (
    <div className="datenerkundung">
        <div className="unterkapitel">Datenerkundung</div>
        <div style={{padding: 10}}>Nun bist du an der Reihe, erkunde die Daten auf deine Weise</div>
        <div className="darstellungen">
            
            <div className="karte-container">
                <Karte/>
            </div>
            <Filter/>
            <VisuelleDarstellungen/>
        </div>
    </div>
)
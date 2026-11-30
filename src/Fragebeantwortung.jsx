import { Karte } from "./Karte";



export const Fragebeantwortung = () => (
    <div className="fragebeantwortung">
        <div className="unterkapitel" style={{paddingBottom: 0}}>Projektfrage:</div>
        <div className="unterkapitel" style={{paddingTop: 0}}>An welcher Messstelle sind im gesamten Monat Juni 2025 anteilsmässig am meisten Kinder unterwegs?</div>
        <div className="darstellungen">
            
            <div className="karte-container">
                <Karte/>
            </div>
            <div className="graph-container">
                platzhalter für Graph
            </div>
        </div>
    </div>
)
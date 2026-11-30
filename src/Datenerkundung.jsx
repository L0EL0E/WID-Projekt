import { Karte } from "./Karte";


export const Datenerkundung = () => (
    <div className="datenerkundung">
        <div className="unterkapitel">Datenerkundung</div>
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
import { Fakten } from "./Fakten";
import { Graph } from "./Graph";



export const VisuelleDarstellungen = ({filter}) => {
    return(
    <div>
        <Fakten filter={filter}/>
        <Graph filter={filter}/>
    </div>
)}
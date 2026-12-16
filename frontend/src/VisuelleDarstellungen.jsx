import { Fakten } from "./Fakten";
import { Graph } from "./Graph";

export const VisuelleDarstellungen = ({filter, spec, data, name}) => {
    return(
    <div>
        <Fakten filter={filter} data={data}/>
        <Graph filter={filter} spec={spec} data={data} name={name}/>
    </div>
)}
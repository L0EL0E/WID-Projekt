import { Button } from "@mui/material"



export const Graph = ({filter}) => {
    return(
    <div className="graph">
        <div>Graph ({filter.gruppierung}) – Standorte:{" "}
        {filter.standorte.length > 0 ? filter.standorte.join(", ") : "Alle"}</div>
        <Button variant="outlined">test10</Button>

    </div>
)}
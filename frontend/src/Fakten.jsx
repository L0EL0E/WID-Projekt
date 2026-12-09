import { Button } from "@mui/material"




export const Fakten = ({filter}) => {
    return(
    <div className="fakten">
        <div>Gruppierung: {filter.gruppierung}</div>
        <div>Temperatur: {filter.temperatur[0]}°C bis {filter.temperatur[1]}°C</div>
        <Button variant="outlined">test1</Button>
        <Button variant="outlined">test2</Button>
        <Button variant="outlined">test3</Button>
        
    </div>
)}

import { Button, Checkbox } from "@mui/material";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Slider from '@mui/material/Slider';
import { useState } from 'react';


export const Filter = () => {
    const [temperatur, setTemperatur] = useState([-30, 50]);
    const handleTemperaturSliderChange = (event, newValue) => {
        setTemperatur(newValue);
    };

    return(
    <div className="filterbox">
            <div>Filtere die Daten nach deinen Wünschen:</div>
            <div>Standorte</div>
                <FormGroup>
                    <FormControlLabel control={<Checkbox />} label="Nord" />
                    <FormControlLabel control={<Checkbox />} label="Mitte" />
                    <FormControlLabel control={<Checkbox />} label="Süd" />
                    <FormControlLabel control={<Checkbox />} label="Lintheschergasse" />
                </FormGroup>
            <div>Zeitraum: von bis</div>

            <div>Zusammenfassen nach (Stunde, Tag, Woche, Monate)</div>
            
            <div>Personengruppe</div>
                <FormGroup>
                    <FormControlLabel control={<Checkbox />} label="Erwachsene" />
                    <FormControlLabel control={<Checkbox />} label="Kinder" />
                </FormGroup>
            <div>Richtung</div>
                <FormGroup>
                    <FormControlLabel control={<Checkbox />} label="rtl" />
                    <FormControlLabel control={<Checkbox />} label="ltr" />
                </FormGroup>
            <div>Temperatur</div>
                <Slider 
                value={temperatur} 
                onChange={handleTemperaturSliderChange}
                valueLabelDisplay="auto"
                min={-30}
                max={50}
                />
            <Button variant="outlined">Filter zurücksetzen</Button>
    </div>
    );
};
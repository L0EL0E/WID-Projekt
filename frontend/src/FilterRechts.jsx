import { Button, Checkbox, ButtonGroup } from "@mui/material";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Slider from '@mui/material/Slider';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { useState, useEffect } from "react";



export const FilterRechts = ({filter, setFilter}) => {
    const marks = [
        {value:-20, label: '-20°C'}, 
        {value: 0, label: '0°C'},
        {value:20, label: '20°C'},
        {value:40, label: '40°C'}
    ]
    const handleArrayChange = (feld, wert) => {
        setFilter((prev) => ({
            ...prev,
            [feld]: prev[feld].includes(wert)
                ? prev[feld].filter((eintrag) => eintrag !== wert)
                : [...prev[feld], wert],
        }));
    };

    const handleGruppierungChange = (einheit) => {
        setFilter((prev) => ({
          ...prev,
          gruppierung: einheit,
        }));
      };

    const handleTemperaturSliderChange = (event, newValue) => {
        setFilter((prev) => ({
            ...prev,
            temperatur: newValue,
        }));
    };
  const [tempLokal, setTempLokal] = useState(filter.temperatur) // lokaler Zwischenstand für Temperatur
    useEffect(() => {setTempLokal(filter.temperatur); }, [filter.temperatur])



    return(
    <LocalizationProvider dateAdapter={AdapterDayjs}>
    <div className="filterbox">
            <div>Zusammenfassen nach</div>
                <ButtonGroup variant="outlined" sx={{display:'flex', justifyContent:'center'}}>
                    <Button variant={filter.gruppierung === "Stunde" ? "contained" : "outlined"}
                        onClick={() => handleGruppierungChange("Stunde")}
                        >Stunde</Button>

                    <Button variant={filter.gruppierung === "Tag" ? "contained" : "outlined"}
                        onClick={() => handleGruppierungChange("Tag")}
                        >Tag</Button>
                    <Button variant={filter.gruppierung === "Woche" ? "contained" : "outlined"}
                        onClick={() => handleGruppierungChange("Woche")}
                        >Woche</Button>
                    <Button variant={filter.gruppierung === "Monat" ? "contained" : "outlined"}
                        onClick={() => handleGruppierungChange("Monat")}
                        >Monat</Button>
                </ButtonGroup>
               
            <div>Personengruppe</div>
                <FormGroup>
                    <FormControlLabel control={<Checkbox 
                        checked={filter.personengruppen.includes("Erwachsene")}
                        onChange={() => handleArrayChange("personengruppen", "Erwachsene")}
                        />} label="Erwachsene" />
                    <FormControlLabel control={<Checkbox 
                        checked={filter.personengruppen.includes("Kinder")}
                        onChange={() => handleArrayChange("personengruppen", "Kinder")}
                        />} 
                        label="Kinder" />
                </FormGroup>

            <div>Richtung</div>
                <FormGroup>
                    <FormControlLabel control={<Checkbox 
                        checked={filter.richtungen.includes("right to left")}
                        onChange={() => handleArrayChange("richtungen", "right to left")}
                        />} label="right to left" />
                    <FormControlLabel control={<Checkbox 
                        checked={filter.richtungen.includes("left to right")}
                        onChange={() => handleArrayChange("richtungen", "left to right")}
                        />} 
                        label="left to right" />
                </FormGroup>

            <div>Temperatur</div>
                <Slider 
                value={tempLokal} 
                onChange={(e, v) => setTempLokal(v)} // Anzeige
                onChangeCommitted={(e, v) => setFilter(prev => ({ ...prev, temperatur: v }))}  // löst Request aus
                valueLabelDisplay="auto"
                min={-30}
                max={50}
                marks={marks}
                sx={{width: 300, display:'block', mx:'auto'}}
                />
            
    </div>
    </LocalizationProvider>
    );
};
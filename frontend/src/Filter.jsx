import { useState } from "react";
import { Button, Checkbox, ButtonGroup } from "@mui/material";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from "dayjs";


export const Filter = ({filter, setFilter, reset_filter_button}) => {
    const [fromDate, setFromDate] = useState(null);
    const [toDate, setToDate] = useState(null);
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

    return(
    <LocalizationProvider dateAdapter={AdapterDayjs}>
    <div className="filterbox">
            <div>Filtere die Daten nach deinen Wünschen:</div>

            <div>Standorte</div>
                <FormGroup>
                    <FormControlLabel 
                        control={<Checkbox 
                            checked={filter.standorte.includes("Nord")}
                            onChange={() => handleArrayChange("standorte", "Nord")}
                            />} 
                        label="Nord" />
                    <FormControlLabel 
                        control={<Checkbox
                            checked={filter.standorte.includes("Mitte")}
                            onChange={() => handleArrayChange("standorte", "Mitte")}
                            />} 
                        label="Mitte" />
                    <FormControlLabel 
                        control={<Checkbox 
                            checked={filter.standorte.includes("Süd")}
                            onChange={() => handleArrayChange("standorte", "Süd")}
                            />} 
                        label="Süd" />
                    <FormControlLabel 
                        control={<Checkbox 
                            checked={filter.standorte.includes("Lintheschergasse")}
                            onChange={() => handleArrayChange("standorte", "Lintheschergasse")}
                            />} 
                        label="Lintheschergasse" />
                </FormGroup>

            <div>Zeitraum</div>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, my: 1, width: 200}} 
                style={{padding: 5}}
                >
                    <DatePicker
                        label="Von"
                        format="DD.MM.YYYY"
                        value={filter.vonDatum}
                        onChange={(newValue) => setFilter((prev) => ({...prev, vonDatum: newValue}))}
                        slotProps={{ textField: { size: 'small' } }}
                        minDate={dayjs('2021-09-28')}
                        maxDate={dayjs('2025-07-30')}
                    />
                    <DatePicker
                        label="Bis"
                        format="DD.MM.YYYY"
                        value={filter.bisDatum}
                        onChange={(newValue) => setFilter((prev) => ({...prev, bisDatum: newValue}))}
                        slotProps={{ textField: { size: 'small' } }}
                        minDate={dayjs('2021-09-28')}
                        maxDate={dayjs('2025-07-30')}
                    />
                </Box>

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
                        label="left to richt" />
                </FormGroup>

            <div>Temperatur</div>
                <Slider 
                value={filter.temperatur} 
                onChange={handleTemperaturSliderChange}
                valueLabelDisplay="auto"
                min={-30}
                max={50}
                marks={marks}
                sx={{width: 300, display:'block', mx:'auto'}}
                />
            <Button variant="outlined" sx={{display:'block', mx:'auto'}} onClick={reset_filter_button}>Filter zurücksetzen</Button>
    </div>
    </LocalizationProvider>
    );
};
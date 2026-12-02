
import { Button, Checkbox } from "@mui/material";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Slider from '@mui/material/Slider';
import { useState } from 'react';
import Box from '@mui/material/Box';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

export const Filter = () => {
    const [temperatur, setTemperatur] = useState([-30, 50]);
    const handleTemperaturSliderChange = (event, newValue) => {
        setTemperatur(newValue);
    };
    const [fromDate, setFromDate] = useState(null);
    const [toDate, setToDate] = useState(null);

    return(
    <LocalizationProvider dateAdapter={AdapterDayjs}>
    <div className="filterbox">
            <div>Filtere die Daten nach deinen Wünschen:</div>
            <div>Standorte</div>
                <FormGroup>
                    <FormControlLabel control={<Checkbox />} label="Nord" />
                    <FormControlLabel control={<Checkbox />} label="Mitte" />
                    <FormControlLabel control={<Checkbox />} label="Süd" />
                    <FormControlLabel control={<Checkbox />} label="Lintheschergasse" />
                </FormGroup>
            <div>Zeitraum:</div>
                <Box sx={{ display: 'flex', gap: 2, my: 1 }}>
                    <DatePicker
                        label="Von"
                        value={fromDate}
                        onChange={(newValue) => setFromDate(newValue)}
                        slotProps={{ textField: { size: 'small' } }}
                    />
                    <DatePicker
                        label="Bis"
                        value={toDate}
                        onChange={(newValue) => setToDate(newValue)}
                        slotProps={{ textField: { size: 'small' } }}
                    />
                </Box>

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
    </LocalizationProvider>
    );
};
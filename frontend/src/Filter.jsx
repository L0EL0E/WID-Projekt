
import { Button, Checkbox, ButtonGroup } from "@mui/material";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Slider from '@mui/material/Slider';
import { useState } from 'react';
import Box from '@mui/material/Box';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';



export const Filter = () => {
    const [temperatur, setTemperatur] = useState([-30, 50]);
    const handleTemperaturSliderChange = (event, newValue) => {
        setTemperatur(newValue);
    };
    const [fromDate, setFromDate] = useState(null);
    const [toDate, setToDate] = useState(null);
    const marks = [
        {value:-20, label: '-20°C'}, 
        {value: 0, label: '0°C'},
        {value:20, label: '20°C'},
        {value:40, label: '40°C'}
    ]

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
            <div>Zeitraum</div>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, my: 1, width: 200}} 
                style={{padding: 5}}
                >
                    <DatePicker
                        label="Von"
                        format="DD.MM.YYYY"
                        value={fromDate}
                        onChange={(newValue) => setFromDate(newValue)}
                        slotProps={{ textField: { size: 'small' } }}
                    />
                    <DatePicker
                        label="Bis"
                        format="DD.MM.YYYY"
                        value={toDate}
                        onChange={(newValue) => setToDate(newValue)}
                        slotProps={{ textField: { size: 'small' } }}
                    />
                </Box>

            <div>Zusammenfassen nach</div>
                <ButtonGroup variant="outlined" sx={{display:'flex', justifyContent:'center'}}>
                    <Button>Stunde</Button>
                    <Button>Tag</Button>
                    <Button>Woche</Button>
                    <Button>Monat</Button>
                </ButtonGroup>
            <div>Personengruppe</div>
                <FormGroup>
                    <FormControlLabel control={<Checkbox />} label="Erwachsene" />
                    <FormControlLabel control={<Checkbox />} label="Kinder" />
                </FormGroup>
            <div>Richtung</div>
                <FormGroup>
                    <FormControlLabel control={<Checkbox />} label="right to left" />
                    <FormControlLabel control={<Checkbox />} label="left to richt" />
                </FormGroup>
            <div>Temperatur</div>
                <Slider 
                value={temperatur} 
                onChange={handleTemperaturSliderChange}
                valueLabelDisplay="auto"
                min={-30}
                max={50}
                marks={marks}
                sx={{width: 300, display:'block', mx:'auto'}}
                />
            <Button variant="outlined" sx={{display:'block', mx:'auto'}}>Filter zurücksetzen</Button>
    </div>
    </LocalizationProvider>
    );
};
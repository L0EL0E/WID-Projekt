import { FilterRechts } from "./FilterRechts";
import { FilterLinks } from "./FilterLinks";
import { Button } from "@mui/material";



export const Filter = ({filter, setFilter, reset_filter_button}) => {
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
    <div className="filterbox">
        <div style={{padding: 10}}>Filtere die Daten nach deinen Wünschen:</div>
        <div className="filter-zeile">
            <FilterLinks filter={filter} setFilter={setFilter} />
            <FilterRechts
                filter={filter}
                setFilter={setFilter}
                reset_filter_button={reset_filter_button}
            />       
        </div>
        <Button variant="outlined" sx={{display:'block', mx:'auto', margin:5}} onClick={reset_filter_button}>
            Filter zurücksetzen
        </Button>
    </div>
    );
};
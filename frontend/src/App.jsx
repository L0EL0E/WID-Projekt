import { useEffect, useState } from 'react'
import {Header} from './Header';
import {Fragebeantwortung} from './Fragebeantwortung';
import {Footer} from './Footer';
import './App.css'
import { Datenerkundung } from './Datenerkundung';

const API = "http://localhost:8000/api"

const ORTE = [
  "Bahnhofstrasse (Nord)",
  "Bahnhofstrasse (Mitte)",
  "Bahnhofstrasse (Süd)",
  "Lintheschergasse",
];

function App() {
  const [ort, setOrt] = useState(ORTE[1])
  const [spec, setSpec] = useState(null)
  const [rows, setRows] = useState(null)

useEffect(() =>{
  fetch(`${API}/spec`)
    .then((res) => res.json())
    .then((res) => setSpec(res))
    .catch((err) => console.error("Spec konnte nicht geladen werden:", err));
}, []);

useEffect(() => {
  fetch(`${API}/data?location=${encodeURIComponent(ort)}`)
  .then((res) => res.json())
  .then((res) => setRows(res))
  .catch((err) => console.error("Daten konnten nicht geladen werden:", err));
}, [ort]);

  return (
    <div className='app'>
      <Header/>
      {spec && rows && <Fragebeantwortung spec={spec} data={rows} name="passanten"/>}
      <Datenerkundung/>
      <Footer/>
    </div>
  )
}

export default App
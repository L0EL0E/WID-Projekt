import { useState } from 'react'
import {Header} from './Header';
import {Fragebeantwortung} from './Fragebeantwortung';
import {Footer} from './Footer';
import './App.css'
import { Datenerkundung } from './Datenerkundung';

function App() {
  const [spec, setSpec] = useState(null)
  const [rows, setRows] = useState(null)

  return (
    <div className='app'>
      <Header/>
      <Fragebeantwortung spec={spec} data={rows}/>
      <Datenerkundung/>
      <Footer/>
    </div>
  )
}

export default App
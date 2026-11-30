import { useState } from 'react'
import {Header} from './Header';
import {Fragebeantwortung} from './Fragebeantwortung';
import {Footer} from './Footer';
import './App.css'
import { Datenerkundung } from './Datenerkundung';

function App() {

  return (
    <div className='app'>
      <Header/>
      <Fragebeantwortung/>
      <Datenerkundung/>
      <Footer/>
    </div>
  )
}

export default App
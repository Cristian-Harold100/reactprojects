import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Dadosreportagem from '../components/Dadosreportagem'

function App() {
  return (
    <>
    <Dadosreportagem titulo = "Aula01" desricao = "React01" paragrafo = "texto01" />
    <Dadosreportagem titulo = "Aula02" desricao = "React02" paragrafo = "texto02" />
    </>
  )
}

export default App

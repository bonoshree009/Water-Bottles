
import { Suspense } from 'react'
import './App.css'
import Bottol from './components/bottol/Bottol'

function App() {
const bottolfetch = fetch("../public/bottol.json").then(res => res.json())

  return (
    <>
      <h1>Water Bottol</h1>
      <Suspense fallback={<h2> Data Loding</h2>}>
       <Bottol bottolfetch ={bottolfetch }></Bottol>
      
      </Suspense>
     
    </>
  )
}

export default App

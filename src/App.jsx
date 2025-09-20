import { Suspense } from 'react'
import './App.css'
import Countries from './Copmonants/Countries/Countries'

const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())

function App() {
 

  return (
    <>
      <Suspense fallback={<p>I am Loading All countries like Spinner...</p>}>

        <Countries countriesPromise={countriesPromise}></Countries>

      </Suspense>
  
      
    
    </>
  )
}

export default App

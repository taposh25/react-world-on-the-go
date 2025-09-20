import Countries from './components/Countries/Countries';
import { Suspense } from 'react';
import './App.css'

// using arrow function
const fetchCountries = async() =>{
 const res = await fetch('https://openapi.programming-hero.com/api/all');
 return res.json()
  }
function App() {
  const countriesPromise = fetchCountries();

  return (
    <>
     
    <Suspense fallback={<h3>Countries are loading on....</h3>}>
        <Countries countriesPromise={countriesPromise}></Countries>
    </Suspense>
   
    </>
  )
}

export default App

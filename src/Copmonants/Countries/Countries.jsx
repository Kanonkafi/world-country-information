import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'
//import { Linter } from 'eslint';

const Countries = ({countriesPromise}) => {
    //koita jaigai visite korse  ter count ta dekhabe ba ter information ta dekabe se jonno useState hook use korse r jekhane useState hook shekhane handler use 
    const [visitedCountries, setVisitedCountries]= useState([])

     //handler use r props o banate hobe karon akne kono button nai ase kothai country class er modhe
     const handleVisitedCountries=(country)=>{
        console.log('handle visited country',country)
        //koita jaigai visite korse  ter count dekte pabo
        const newVisitedCountries=[...visitedCountries,country]
        setVisitedCountries(newVisitedCountries)
     }

    
    const countriesData=use(countriesPromise);

    const countries=countriesData.countries
       // console.log(countries);

    return (
        <div>
           <h1>I want to visite The number of Countries: {countries.length}</h1> 

           <h4>Total Countries visited:{visitedCountries.length}</h4>
           {/* chassi j kon kon deshe ghurse seter nam o dekhabe */}
           <ol>
            {
                visitedCountries.map(country=> <li>{country.name.common}

                </li>)
            }
           </ol>
           
           
           <div className='countries'>
             
           {
            countries.map (country=> <Country key={country.cca3.cca3}
            country={country} 
            handleVisitedCountries={handleVisitedCountries}>

            </Country>)
           }
           </div>

        </div>
    );
};

export default Countries;
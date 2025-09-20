
import { useState } from 'react';
import './Country.css';
const Country = ({country,handleVisitedCountries}) => {
    //uesState hook use
     const [visited,setVisited] = useState(false);

    // button er jonno handle add korse jehotu handle add korse tai uesState hook use korai lagbe show koranor nonno
    const handleVisited = () => {
       setVisited(!visited);
       // jehutu aki button diu kaj korbe tai eter modhei countries class er hadle tao call kore delam
       handleVisitedCountries(country);
    }
    //console.log(country.name.common)
    //console.log(country.flags.flags.png)
    return (
        // button a clik korle jekhane jekhane visit korsre ogulor color dynamik vabe change korer jonno class keo dynamik korse
        <div className={`country ${visited && 'country-visited'}` }>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />

            <h3>Name: {country.name.common}</h3>
            <h3>Population:{country.population.population}</h3>
              
            <h3>Area: {country.area.area}
                  {/* condition Rendering  area ta k button o korbo*/}
                 {country.area.area>300000 ? " Big Country" : " Small Country"}
            </h3>
                      {/* Button rendering button add korlei handler add korte hoi ,Not Visited take condition banabo */}
            <button onClick={handleVisited}>{visited ? "Visited" : "Not Visited"} </button>          
        </div>
    );
};

export default Country;
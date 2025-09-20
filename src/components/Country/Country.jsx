import React, { useState } from 'react';
import './Country.css';


const Country = ({country, handleVisitedCountries}) => {
    // console.log(country);
    // console.log(handleVisitedCountries);
    const [visited, setVisited] = useState(false);
  

    const handleVisited = () =>{
        // console.log('button clicked');
          setVisited(visited? false: true);

          handleVisitedCountries(country);
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.png} />
            <h3>Name: {country.name.common} </h3>
            <p>populations: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area > 300000 ? "Big Country" : "Small Country"}</p>

            <button onClick={handleVisited}>
                {visited ? 'visited' : "Not Visited"}
            </button>
        </div>
    );
};

export default Country;
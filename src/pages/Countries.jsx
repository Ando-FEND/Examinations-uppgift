import React, { useEffect, useState } from 'react'
import Select from 'react-select';
import { fetchUniqueRegions, fetchCountriesByRegion } from '../api/countriesApi';
import { Link } from 'react-router-dom';
import '../styles/navigationBtn.css'
import '../styles/home.css'
import '../styles/countries.css'
import HomeCard from '../components/HomeCard.jsx';
import { useDispatch }from 'react-redux';





const Countries = () => {
    const [regions, setRegions] = useState ([]);
    const [countries, setCountries] = useState ([]);

    useEffect (() => {
        fetchUniqueRegions().then(setRegions);
    }, []);

    const handleRegionClick = (region) => {
        fetchCountriesByRegion(region).then(setCountries)
    };
    const dispatch = useDispatch();


    const [selectedRegion, setSelectedRegion] = useState('');
    const regionOptions = regions.map(region => ({ value: region, label: region }));
  
  return (
  <>
    <HomeCard
      className="homecard--region"
      icon={null}
      text="Choose a region "
      as="h2"
      subtext={<p className='subtext'>And tap a country for more details</p>}
    >
      <div className='region-select-container'>
        <Select
          options={regionOptions}
          onChange={selected => {
          setSelectedRegion(selected.value);
  }}
          placeholder="Select region"
          classNamePrefix="react-select"
          value={regionOptions.find(option => option.value === selectedRegion) || null}
        />
        <button
          className='NavBtn region-btn'
          onClick={() => handleRegionClick(selectedRegion)}
        >
          Confirm 
        </button>
      </div>
    </HomeCard>

    <div className="countries-grid">
      {countries.map(country => (
        <div key={country.cca3}>
          <Link to={`/countries/${country.cca3}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <HomeCard
              className="homecard--country"
              icon={<img className="country-flag" src={country.flags.png} alt={country.name.common} />}
              text={<span className="country-name"> {country.name.common}</span>}
              as="h3"
            />
          </Link>
        </div>
      ))}
    </div>
  </>
)
}

export default Countries

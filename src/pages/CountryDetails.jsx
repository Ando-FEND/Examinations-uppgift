import {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import { fetchCountryByCode } from '../api/countriesApi';
import { useDispatch } from 'react-redux';
import { addCountry } from '../redux/CollectionSlice';
import HomeCard from '../components/HomeCard';
import '../styles/NavigationBtn.css';
import '../styles/countrydetails.css';

const CountryDetails = () => {
    const {countryName} = useParams();
    const [country, setCountry] = useState(null);
    
    useEffect(() => {
        fetchCountryByCode(countryName).then(setCountry);
    }, [countryName]);

    const dispatch = useDispatch();

  if (!country) return <div>Laddar...</div>;

  return (
    <div>
      <HomeCard>
        <h2>{country.name.common}</h2>
        <img className='country-flag-details' src={country.flags.png} alt={country.name.common} />
        <div className='country-details'>
        <h3>Capital: {country.capital}</h3>
        <h3>Region: {country.region}</h3>
        <h3>Subregion: {country.subregion}</h3>
        <h3>Population: {country.population.toLocaleString()}</h3>
        </div>
        <iframe
        width="200"
        height="150"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        src={`https://www.google.com/maps?q=${country.latlng[0]},${country.latlng[1]}&z=5&output=embed`}
        />
        <div className='button-container'>
        <button className="NavBtn" onClick={() => dispatch(addCountry(country))}>Save country <i className="fa-regular fa-bookmark"></i></button>
        <button className="NavBtn" onClick={() => window.history.back( )}>Back</button>
        </div>        
      </HomeCard>
       </div>
  )
}

export default CountryDetails

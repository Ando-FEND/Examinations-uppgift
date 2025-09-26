import React from 'react'
import { useSelector } from 'react-redux';  
import { removeCountry } from '../redux/CollectionSlice';
import { useDispatch } from 'react-redux';
import HomeCard from '../components/HomeCard';
import '../styles/collection.css';
import { Link, replace } from 'react-router-dom';


const Collection = () => {
  const collection = useSelector(state => state.collection);
  const dispatch = useDispatch();
  return (
    <div>
      <div className='collection-wrapper'>
      <HomeCard>
        <h1>Your Collection</h1>
        </HomeCard>
        </div>
        <div className='collection-grid'>
        <div className='countries-grid'>
            {collection.map(country => (
                <div key={country.cca3}>
                  <Link to={`/countries/${country.cca3}`} replace>
                  <HomeCard className="homecard--country"
                    icon={<img className='country-flag' src={country.flags.png} alt={country.name.common} />}
                    text={<span className='country-name'>{country.name.common}</span>}
                    as='h3'
                    >
                    <button className='remove-button' onClick={e => { e.preventDefault(); dispatch(removeCountry(country)); }}>
              Remove
            </button>
                </HomeCard>
                </Link>
                </div>
                
            ))}
        </div>
        </div>
        
        </div>
  )
}

export default Collection

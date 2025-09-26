import axios from 'axios';

const BASE_URL = 'https://restcountries.com/v3.1';

export const fetchCountriesByRegion = async (region) => {
    const response = await axios.get(`${BASE_URL}/region/${region}`);
    return response.data
}


export const fetchCountryByCode = (code) =>
  fetch(`https://restcountries.com/v3.1/alpha/${code}`)
    .then(res => res.json())
    .then(data => data[0]);

export const fetchUniqueRegions = async () => {
    const response = await axios.get ('https://restcountries.com/v3.1/all?fields=region');
    const allRegions = response.data.map(country => country.region);
    const uniqueRegions = [...new Set(allRegions)].filter(Boolean);
    return uniqueRegions
}




import {createSlice} from '@reduxjs/toolkit'



const loadFromLocalStorage = () => {
    try {
        const data = localStorage.getItem('collection');
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
};

const saveToLocalStorage = (collection) => {
    localStorage.setItem('collection', JSON.stringify(collection));
};

const collectionSlice = createSlice({
    name: 'collection',
    initialState: loadFromLocalStorage(),
    reducers: {
        addCountry: (state, action) => {
            state.push(action.payload);
            saveToLocalStorage(state);
        },
        removeCountry: (state, action) => {
            const newState = state.filter(c => c.cca3 !== action.payload.cca3);
            saveToLocalStorage(newState);
            return newState;
        }
    }

});

export const {addCountry, removeCountry} = collectionSlice.actions;
export default collectionSlice.reducer;
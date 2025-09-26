import { configureStore } from "@reduxjs/toolkit";  
        // import slices here later
import collectionReducer from './CollectionSlice';
export const store = configureStore ({
    reducer: {
        // Add reducers here later 
        collection: collectionReducer,
    },
});

export default store;
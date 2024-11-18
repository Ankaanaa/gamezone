import { configureStore } from '@reduxjs/toolkit'
import favoritesReducer from './features/favorites/favoritesSlice'
import usersReducer from './features/users/usersSlice'
export const makeStore = () => {
    return configureStore({
        reducer:{
            favorites:favoritesReducer,
            users:usersReducer,
        }
    })
}


export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
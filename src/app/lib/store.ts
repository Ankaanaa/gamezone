import { configureStore } from '@reduxjs/toolkit'
import favoritesReducer from './features/favorites/favoritesSlice'
import filterReducer from './features/filter/filterSlice'
import ModalReducer from './features/modal/modalSlice'
import usersReducer from './features/users/usersSlice'

export const makeStore = () => {
    return configureStore({
        reducer:{
            favorites:favoritesReducer,
            users:usersReducer,
            modal:ModalReducer,
            filter:filterReducer
        }
    })
}


export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
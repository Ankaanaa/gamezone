import { PayloadAction, createSlice } from '@reduxjs/toolkit'

interface Game {
    id: number;
    name: string;
    img: string;
    price: string;
    promo: string;
    description:string;
}

interface Games {
    games:Game[]
}
const initialState: Games = {
    games: [],
}
const savedGames = typeof window !== 'undefined' ? localStorage.getItem('games') : null
const initialGames =  savedGames ? JSON.parse(savedGames) : []

const FavoritesSlice = createSlice({
    name:'favorites',
    initialState: {
        games:initialGames
    },
    reducers: {
        addFavorites: (state, action: PayloadAction<Game>) => {
            console.log("make")
            const isExist  = state.games.some((el:Game) => el.id === action.payload.id)
            if(!isExist) {
                debugger
                state.games.push(action.payload)
                if (typeof window !== 'undefined') {
                    localStorage.setItem('games', JSON.stringify(state.games))
                  }
            }
        },
        removeFavorites: (state, action:PayloadAction<number>) => {
            state.games = state.games.filter((el:any) => el.id !== action.payload)
            if (typeof window !== 'undefined') {
                localStorage.setItem('games', JSON.stringify(state.games))
              }
        }
    }
})


export  const {addFavorites, removeFavorites} = FavoritesSlice.actions
export default FavoritesSlice.reducer
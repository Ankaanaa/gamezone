import { PayloadAction, createSlice } from '@reduxjs/toolkit'


interface category {
    category: string,
    mode: 'ADD' | 'DELETE'
}
interface price {
    price: number | null,
    mode: 'UP' | 'DOWN',
}
interface AddSystem {
    add: boolean,
    OP: 'MAC' | 'WINDOWS'
}
interface DeleteSystem {
    delete:boolean,
    OP: 'MAC' | 'WINDOWS'
}
interface FilterInter {
    category: string[],
    platforms:{
        mac: boolean,
        windows:boolean
    },
    price:{
        down:number | null;
        up:number | null;
    }
    mode:'showDefaultGame' | 'filterActive'
}

const initialState:FilterInter = {
    category: [],
    price:{
        down:0,
        up:0,
    },
    platforms:{
        mac:false,
        windows:false,
    },
    mode: 'showDefaultGame',
}
const FilterSlice = createSlice({
    name:"filter",
    initialState,
    reducers:{
       addAndDeleteCategory: (state, action: PayloadAction<category>) => {
        if(action.payload.mode === 'ADD') {
            state.category?.push(action.payload.category)
            state.mode =  'filterActive'
        }else if (action.payload.mode === 'DELETE') {
            state.category =  state.category?.filter((el) => !action.payload.category.includes(el))
            if(state.category.length === 0 && state.platforms.mac === false && state.platforms.windows === false && state.price.down === 0 && state.price.up === 0 ) {
                state.mode = 'showDefaultGame'
            }
        }

        
       },
       addPlatforms:(state, action:PayloadAction<AddSystem>) => {
        if(action.payload.OP === 'WINDOWS') {
            state.platforms.windows = action.payload.add
            state.mode = 'filterActive'
        }else if (action.payload.OP === 'MAC') {
            state.platforms.mac = action.payload.add
            state.mode = 'filterActive'
        }
       },
       deletePlatforms: (state, action: PayloadAction<DeleteSystem>) => {
        if(action.payload.OP === 'WINDOWS') {
            state.platforms.windows = action.payload.delete
            if(state.category.length === 0 && state.platforms.mac === false && state.platforms.windows === false && state.price.down === 0 && state.price.up === 0 ) {
                state.mode = 'showDefaultGame'
            }
        }else if(action.payload.OP === 'MAC') {
            state.platforms.mac = action.payload.delete
            if(state.category.length === 0 && state.platforms.mac === false && state.platforms.windows === false && state.price.down === 0 && state.price.up === 0 ) {
                state.mode = 'showDefaultGame'
            }
        }
       },
       addPrice: (state, action: PayloadAction<price>) => {
        if(action.payload.mode === 'DOWN') {
            state.price.down = action.payload.price
            state.mode = 'filterActive'
            if(state.category.length === 0 && state.platforms.mac === false && state.platforms.windows === false && state.price.down === 0 && state.price.up === 0 ) {
                state.mode = 'showDefaultGame'
            }

        }else if (action.payload.mode === 'UP') {
            state.price.up = action.payload.price
            state.mode = 'filterActive'
            if(state.category.length === 0 && state.platforms.mac === false && state.platforms.windows === false && state.price.down === 0 && state.price.up === 0 ) {
                state.mode = 'showDefaultGame'
            }
        }
       }
    }
})

export const {addAndDeleteCategory, addPlatforms, deletePlatforms, addPrice} = FilterSlice.actions

export default FilterSlice.reducer
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface User {
    id:number,
    email:string,
    password:string,
}
interface Users {
    users:User[]
}

const initialState: Users =  {
    users: []
}
const UsersSlice = createSlice({
    name:'users',
    initialState,
    reducers: {
        registerUser: (state, action:PayloadAction<User>) => {
            const isNewUser = state.users.find((el: User) => el.email === action.payload.email)
            if(!isNewUser) {
                state.users.push(action.payload)
            }
        }
    }
})

export const {registerUser } = UsersSlice.actions

export default UsersSlice.reducer
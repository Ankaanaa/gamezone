import { createSlice } from '@reduxjs/toolkit'


interface ModalState {
    isModal: boolean;
  }

const initialState:ModalState = {
    isModal: false
}
const ModalSlice = createSlice({
    name:'modal',
    initialState,
    reducers:{
        toggleModal: (state) => {
            state.isModal = !state.isModal
        }
    }
})

export const {toggleModal} = ModalSlice.actions
export default ModalSlice.reducer
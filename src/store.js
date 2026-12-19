import { configureStore, createSlice } from '@reduxjs/toolkit'

const listySlice = createSlice({
  name: 'listy',
  initialState: [],
  reducers: {
    ustawListy(state, akcja) {
      return akcja.payload
    },
    dodajDoList(state, akcja) {
      state.unshift(akcja.payload)
    }
  }
})

export const { ustawListy, dodajDoList } = listySlice.actions
export const store = configureStore({
  reducer: { listy: listySlice.reducer }
})

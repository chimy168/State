import { configureStore } from '@reduxjs/toolkit'
import { counterSlice } from './features/counter/counterSlice'
import { Counter } from './features/counter/counter'

// ...

export const makeStore = () => {
return configureStore({
reducer: {
    Counter: counterSlice
},
})
}
  


export type AppStore = ReturnType<typeof makeStore>

export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
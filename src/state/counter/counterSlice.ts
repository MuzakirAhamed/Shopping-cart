import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit"

type CounterState = {
    value: number
}

const initialValues: CounterState = {
    value: 0
}

const counterSlice = createSlice({
    name: "counter",
    initialState: initialValues,
    reducers: {
        increament: (state) => {
            state.value += 1
        },
        decreament: (state) => {
            state.value -= 1
        },
        increamentByAmount: (state, action: PayloadAction<number>) => {
            state.value += action.payload
        }
    },
    extraReducers: (builder) => {
        builder.addCase(incrementAsync.pending, () => {
            console.log("Pending")
        })
            .addCase(incrementAsync.fulfilled, (state, action: PayloadAction<number>) => {
                state.value += action.payload
            })
    }
})

export const incrementAsync = createAsyncThunk(
    "counter/increment",
    async (amount: number) => {
        await new Promise((resolve) => setTimeout(resolve, 1000))
        return amount
    }
)

export const { increament, decreament, increamentByAmount } = counterSlice.actions
export default counterSlice.reducer
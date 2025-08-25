import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import axios from "axios"

type Product = {
    id: number,
    title: string,
    description: string,
    price: number,
    rating: number,
    thumbnail: string
}

type ProductType = {
    products: Product[],
    isLoading: boolean,
    isError?: boolean,
    error?: string
}

const initialValues: ProductType = {
    products: [],
    isLoading: false,
    isError: false,
    error: ""
}

export const productAsync = createAsyncThunk(
    "cart/fetch",
    async () => {
        const { data } = await axios.get<{ products: Product[] }>("https://dummyjson.com/products")
        return data.products
    }
)

export const productSlice = createSlice({
    name: "products",
    initialState: initialValues,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(productAsync.pending, (state) => {
            state.isLoading = true
        }).addCase(productAsync.fulfilled, (state, action: PayloadAction<Product[]>) => {
            state.isLoading = false;
            state.products = action.payload;
        }).addCase(productAsync.rejected, (state, action) => {
            state.error = action.error.message;
            state.isError = true;
            state.isLoading = false;
        })
    },
})


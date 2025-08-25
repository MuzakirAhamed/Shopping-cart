import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

type Product = {
    id: number,
    title: string,
    description: string,
    price: number,
    rating: number,
    thumbnail: string
}

type Cart = {
    cart: Product[]
}
const initialValues: Cart = { cart: [] }

export const cartSlice = createSlice({
    name: "cart",
    initialState: initialValues,
    reducers: {
        addProduct: (state, action: PayloadAction<Product>) => {
            state.cart = [...state.cart, action.payload]
        },
        removeProduct: (state, action: PayloadAction<number>) => {
            state.cart = state.cart.filter((item) => item.id != action.payload)
        }
    },
})

export const { addProduct, removeProduct } = cartSlice.actions
export default cartSlice
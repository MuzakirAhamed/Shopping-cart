import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../state/store"
import { removeProduct } from "../state/cart/cartSlice"

const CartPage = () => {

    const { cart } = useSelector((state: RootState) => state.cart)
    const dispatch = useDispatch()
    if (cart.length == 0) return <p>No Items in the Cart</p>
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl p-6">
                <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

                <div className="space-y-4">
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between border-b pb-4"
                        >
                            <div className="flex items-center gap-4">
                                <img
                                    src={item.thumbnail}
                                    alt="Product"
                                    className="w-20 h-20 object-cover rounded-lg border"
                                />
                                <div>
                                    <h2 className="text-lg font-semibold">Product Name {item.title}</h2>
                                    <p className="text-sm text-gray-500">{item.description}</p>
                                    <p className="text-sm font-medium mt-1">💲{item.price}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center border rounded-lg">
                                    <button className="px-3 py-1 border-r">-</button>
                                    <span className="px-4">1</span>
                                    <button className="px-3 py-1 border-l">+</button>
                                </div>
                                <button onClick={() => dispatch(removeProduct(item.id))} className="cursor-pointer text-red-500 hover:text-red-600">
                                    🗑️
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 flex justify-end">
                    <div className="w-full md:w-1/3 bg-gray-50 border rounded-2xl p-4 shadow-sm">
                        <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                        <div className="flex justify-between text-sm mb-2">
                            <span>Subtotal</span>
                            <span>₹ 1998</span>
                        </div>
                        <div className="flex justify-between text-sm mb-2">
                            <span>Shipping</span>
                            <span>₹ 100</span>
                        </div>
                        <div className="flex justify-between font-semibold text-lg mt-4 border-t pt-2">
                            <span>Total</span>
                            <span>₹ 2098</span>
                        </div>
                        <button className="w-full bg-blue-600 text-white py-2 rounded-xl mt-4 hover:bg-blue-700">
                            Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartPage

import { useDispatch } from "react-redux";
import { type AppDispatch } from "../state/store";
import { addProduct } from "../state/cart/cartSlice";
import { useState } from "react";

type Product = {
    id: number,
    title: string,
    description: string,
    price: number,
    rating: number,
    thumbnail: string
}
type CardProps = {
    data: Product
}
const Card = ({ data }: CardProps) => {
    const dispatch = useDispatch<AppDispatch>()
    const [isAdd, setIsAdd] = useState<boolean>(false)
    const handleAdd = () => {
        setIsAdd(true)
        dispatch(addProduct(data))
    }

    return (
        <div className="card bg-base-100 w-96 shadow-md hover:shadow-lg transition-shadow duration-200">
            <figure className="bg-gray-100">
                <img
                    src={data.thumbnail}
                    alt={data.title}
                    className="w-full h-56 object-cover"
                />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-lg font-semibold">{data.title}</h2>
                <p className="text-sm text-gray-600 line-clamp-2">{data.description}</p>
                <p className="font-medium">💰 Price: ${data.price}</p>
                <p className="text-sm text-yellow-500">⭐ Ratings: {data.rating}</p>

                <div className="card-actions justify-end mt-4">
                    {isAdd ? (
                        <span className="text-green-600 font-semibold">✅ Added!</span>
                    ) : (
                        <button
                            onClick={handleAdd}
                            className="btn btn-primary btn-sm"
                        >
                            Add to Cart
                        </button>
                    )}
                </div>
            </div>
        </div>

    )
}

export default Card

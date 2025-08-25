import { useEffect } from "react";
import { type AppDispatch, type RootState } from "../state/store";
import { useDispatch, useSelector } from "react-redux"
import { productAsync } from "../state/product/productSlice";
import Card from "../components/Card";

const Home = () => {
    const { products, isLoading, isError, error } = useSelector((state: RootState) => state.products)
    const dispatch = useDispatch<AppDispatch>()
    useEffect(() => {
        dispatch(productAsync())
    }, [dispatch])
    if (isLoading) {
        return <p>Loading...</p>
    }
    if (isError) {
        return <p>{error}</p>
    }
    return (
        <div className="m-6">
            <div className="text-3xl font-semibold ">Products</div>
            <ul className="grid grid-cols-3 gap-4">
                {products.map((product) => (
                    <li key={product.id}>
                        <Card data={product} />
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default Home

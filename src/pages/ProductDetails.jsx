import { useEffect, useState } from "react";
import { useParams } from "react-router";
import api from "../utils/axios";

const ProductDetails = () => {
    const [loading, setLoading] = useState(true)
    const [product, setProduct] = useState({})
    const { productId } = useParams();

    const fetchProductDetails = async () => {
        try {
            const res = await api.get(`/products/${productId}`)
            console.log(res)
            setProduct(res.data)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProductDetails()
    }, [productId])

    if (!loading) {
        return (
            <div className="w-full h-full p-5 flex items-center gap-12">
                <img className="w-[500px] h-[300px] object-contain border border-zinc-300" src={product.images[0]} alt="" />
                <div className="flex flex-col gap-1">
                    <h2 className="text-xl font-semibold">{product.title}</h2>
                    <p>{product.description}</p>
                    <p className="font-bold text-2xl">{product.price}$</p>
                </div>
            </div>
        )
    }
}

export default ProductDetails
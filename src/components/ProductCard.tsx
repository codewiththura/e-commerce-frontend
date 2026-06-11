import type { Product } from "../types"
import { useCart } from "../context/CartContext"

interface ProductCardProps {
    product: Product
}
export const ProductCard = ({ product }: ProductCardProps) => {
    const { addToCart } = useCart()

    const handleAddToCart = () => {
        addToCart(product);
    }

    return (
        <div className="border border-neutral-200 bg-white p-4 flex flex-col">
            <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover bg-neutral-100"
            />
            <div className="mt-4 flex-1">
                <h3 className="text-base font-medium text-neutral-900">{product.name}</h3>
                <p className="mt-1 text-sm text-neutral-500">{product.category}</p>
                <p className="mt-2 text-lg font-medium text-neutral-900">${product.price.toFixed(2)}</p>
            </div>
            <button
                onClick={() => handleAddToCart()}
                className="mt-4 w-full bg-rose-600 text-white py-2 px-4 hover:bg-rose-700 transition-colors"
            >
                Add to cart
            </button>
        </div>
    )
}
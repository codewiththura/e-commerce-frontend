import type { Product } from "../types"
import { ProductCard } from "./ProductCard"

interface ProductGirdProps {
    products: Product[]
}

export const ProductGird = ({ products }: ProductGirdProps) => {
    if (products.length == 0) {
        return (
            <div className="text-center py-12 text-neutral-500">
                No products found.
            </div>
        )
    }

    return (
        <div className="grid grid-col-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {
                products.map(
                    product => (
                        <ProductCard product={product} key={product.id} />
                    )
                )
            }
        </div>
    )
}
export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    image: string;
}

export interface CartItem extends Product {
    quantity: number
}

export interface CartContextType {
    cart: CartItem[]
    addToCart: (product: Product, quantity?: number) => void
    clearCart: () => void
    updateQuantity: (productId: number, quantity: number) => void
    removeFromCart: (productId: number) => void
    totalItems: number
    totalPrice: number
}
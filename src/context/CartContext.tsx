import { createContext, useContext, useState } from "react";
import type { CartContextType, CartItem, Product } from "../types";

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

    const [cart, setCart] = useState<CartItem[]>([]);
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)


    const addToCart = (product: Product, quantity: number = 1) => {
        console.log({ product, quantity });
        setCart(
            prev => {
                const existing = prev.find(item => item.id === product.id)

                if (existing) {
                    return prev.map(
                        item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
                    )
                }

                return [...prev, { ...product, quantity }]
            }
        )
        console.log("Product Added")
    }

    const removeFromCart = (productId: number) => {
        setCart(prev => prev.filter(item => item.id !== productId))
    }

    const updateQuantity = (productId: number, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return
        }

        setCart(prev => prev.map(
            item => item.id === productId ? { ...item, quantity } : item
        ))
    }

    const clearCart = () => {
        setCart([]);
    }


    const value: CartContextType = { cart, totalItems, totalPrice, addToCart, updateQuantity, clearCart, removeFromCart }

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )

}

export const useCart = (): CartContextType => {
    const context = useContext(CartContext)
    if (!context) {
        throw new Error('useCart must be used within a CartProvider')
    }
    return context
}
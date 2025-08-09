"use client";
import { IproductItemProps } from "@/components/ProductItem";
import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
type ShoppingCartCtxProvicerProps = {
    children: React.ReactNode;
};
type CartItems = {
    id: number;
    qty: number;
};

type TShoppingCartCtx = {
    cartItems: CartItems[];
    handleIncreaseProductQty: (id: number) => void;
    handleDecreaseProductQty: (id: number) => void;
    getProductQty: (id: number) => number;
    cartTotalQty: number;
    handleRemoveProduct: (id: number) => void;
    subtotalOrder: () => Promise<number>;
};

const ShoppingCartCtx = createContext({} as TShoppingCartCtx);

export const useShoppingCartCtx = () => {
    return useContext(ShoppingCartCtx);
};

export function ShoppingCartCtxProvider({ children }: ShoppingCartCtxProvicerProps) {
    const [cartItems, setCartItems] = useState<CartItems[]>([]);

    const cartTotalQty = cartItems.reduce((totalQty, item) => {
        return totalQty + item.qty;
    }, 0);

    const getProductQty = (id: number) => {
        return cartItems.find((item) => item.id == id)?.qty || 0;
    };

    const handleIncreaseProductQty = (id: number) => {
        setCartItems((currentItems) => {
            const isNotProductExist = currentItems.find((item) => item.id == id) == null;
            if (isNotProductExist) {
                return [...currentItems, { id, qty: 1 }];
            } else {
                return currentItems.map((item) => {
                    if (item.id == id) {
                        return {
                            ...item,
                            qty: item.qty + 1,
                        };
                    } else {
                        return item;
                    }
                });
            }
        });
        toast.success("Product added to the cart!");
    };
    const handleDecreaseProductQty = (id: number) => {
        setCartItems((currentItems) => {
            // item in cart and greater than 1
            // item in cart and just 1
            // item dosent in the cart
            const isLastOne = currentItems.find((item) => item.id == id)?.qty == 1;

            if (isLastOne) {
                return currentItems.filter((item) => item.id != id);
            } else {
                return currentItems.map((item) => {
                    if (item.id == id) {
                        return {
                            ...item,
                            qty: item.qty - 1,
                        };
                    } else {
                        return item;
                    }
                });
            }
        });
    };

    const handleRemoveProduct = (id: number) => {
        setCartItems((currentItems) => {
            return currentItems.filter((item) => item.id != id);
        });
        toast("Product removed from the cart!", {
            action: {
                label: "Undo",
                onClick: () => handleIncreaseProductQty(id),
            },
        });
    };

    useEffect(() => {
        const storedCartItems = localStorage.getItem("cartItems");
        if (storedCartItems) {
            setCartItems(JSON.parse(storedCartItems));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    const subtotalOrder = async () => {
        if (cartItems.length > 1) {
            const result = await fetch("http://localhost:2999/products");
            const data = (await result.json()) as IproductItemProps[];
            return cartItems.reduce((total, item) => {
                const selectedProduct = data.find((product) => product.id == item.id);
                return total + (selectedProduct?.price || 0) * item.qty;
            }, 0);
        } else {
            return 0;
        }
    };

    return (
        <ShoppingCartCtx.Provider
            value={{
                cartItems,
                handleIncreaseProductQty,
                getProductQty,
                cartTotalQty,
                handleDecreaseProductQty,
                handleRemoveProduct,
                subtotalOrder,
            }}
        >
            {children}
        </ShoppingCartCtx.Provider>
    );
}

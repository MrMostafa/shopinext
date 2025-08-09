"use client";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { useShoppingCartCtx } from "@/context/ShoppingCartCtx";
import AddToCartButton from "./AddToCartButton";

interface IQuantityInputProps {
    id: number;
}

const QuantityInput = ({ id }: IQuantityInputProps) => {
    const { cartItems, handleIncreaseProductQty, getProductQty, handleDecreaseProductQty, handleRemoveProduct } =
        useShoppingCartCtx();
    // console.log(cartItems);
    return (
        <div>
            {getProductQty(id) == 0 ? (
                <div className="mt-2">
                    <AddToCartButton id={id} />
                </div>
            ) : (
                <>
                    <div className="mt-2">
                        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Quantity
                        </label>
                        <Button
                            variant="default"
                            size="icon"
                            className="size-8"
                            onClick={() => handleIncreaseProductQty(id)}
                        >
                            <Plus />
                        </Button>
                        <span className="mx-2">{getProductQty(id)}</span>
                        <Button
                            variant="default"
                            size="icon"
                            className="size-8"
                            onClick={() => handleDecreaseProductQty(id)}
                        >
                            {getProductQty(id) == 1 ? <Trash2 /> : <Minus />}
                        </Button>
                    </div>
                    <div className="mt-2">
                        <Button
                            variant="destructive"
                            onClick={() => {
                                if (confirm("Are you sure?")) {
                                    handleRemoveProduct(id);
                                }
                            }}
                        >
                            <Trash2 />
                            Delete item
                        </Button>
                    </div>
                </>
            )}
        </div>
    );
};

export default QuantityInput;

"use client";

import { Button } from "./ui/button";
import { useShoppingCartCtx } from "@/context/ShoppingCartCtx";

type IAddToCartButtonProps = {
    id: number;
};
const AddToCartButton = ({ id }: IAddToCartButtonProps) => {
    const { handleIncreaseProductQty } = useShoppingCartCtx();
    return (
        <Button
            variant="default"
            className=""
            onClick={() => {
                handleIncreaseProductQty(id);
            }}
        >
            Add to Cart
        </Button>
    );
};

export default AddToCartButton;

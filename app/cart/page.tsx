"use client";

import AlertBox from "@/components/AlertBox";
import CartItem from "@/components/CartItem";
import Container from "@/components/Container";
import { IproductItemProps } from "@/components/ProductItem";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useShoppingCartCtx } from "@/context/ShoppingCartCtx";
import { commifyNumber } from "@/utils/numbers";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface IDiscountCode {
    id: number;
    code: string;
    percentage: number;
}

const Cart = () => {
    const { cartItems } = useShoppingCartCtx();
    // console.log("cartItems", cartItems);

    const [findedDiscountCode, setFindedDiscountCode] = useState({} as IDiscountCode);
    const [discountCode, setDiscountCode] = useState("");
    const [data, setData] = useState<IproductItemProps[]>([]);
    const [discountedPrice, setDiscountedPrice] = useState(0);
    const [finalPrice, setFinalPrice] = useState(0);
    const [subTotalPrice, setSubTotalPrice] = useState(0);
    useEffect(() => {
        calcSubTotatlPrice();
        calcDiscount();
        calcFinalPrice();
        axios(`http://localhost:2999/products`).then((result) => {
            const { data } = result;
            setData(data);
        });
    }, []);
    useEffect(() => {
        calcSubTotatlPrice();
        calcDiscount();
        calcFinalPrice();
    }, [cartItems]);
    const calcSubTotatlPrice = () => {
        const _subTotalPrice = cartItems.reduce((total, item) => {
            const selectedProduct = data.find((product) => product.id == item.id);
            return total + (selectedProduct?.price || 0) * item.qty;
        }, 0);
        setSubTotalPrice(_subTotalPrice);
    };

    const textSubTotalPrice = cartItems.reduce((total, item) => {
        const selectedProduct = data.find((product) => product.id == item.id);
        return total + (selectedProduct?.price || 0) * item.qty;
    }, 0);

    // todo: calc final price without discount

    const handleSubmitDiscount = () => {
        console.log("discountCode", discountCode);
        if (!discountCode) {
            return toast.error("Please add a discount code!");
        }

        axios(`http://localhost:2999/discounts?code=${discountCode}`)
            .then((result) => {
                console.log(result);
                // const data = result.data;
                const data = result.data as IDiscountCode[];
                if (data.length < 1) {
                    return toast.warning("discount code dose not found, try another one!");
                }
                setFindedDiscountCode(data[0]);
                // calcDiscount();
                const discountedPrice = (subTotalPrice * data[0].percentage) / 100;
                // const finalPrice = subTotalPrice - discountedPrice;
                setDiscountedPrice(discountedPrice);
                // setFinalPrice(finalPrice);
            })
            .catch((error) => {
                console.log(error);
            });
    };
    function calcDiscount() {
        console.log("findedDiscountCode", findedDiscountCode);
        if (!findedDiscountCode.id) {
            setDiscountedPrice(0);
            return;
        }
        const discountedPrice = (subTotalPrice * findedDiscountCode.percentage) / 100;
        setDiscountedPrice(discountedPrice);
        // calcFinalPrice();
    }
    function calcFinalPrice() {
        console.log("discountedPrice in calcFinalPrice", discountedPrice);
        console.log("subTotalPrice in calcFinalPrice", subTotalPrice);
        const finalPrice = subTotalPrice - discountedPrice;
        setFinalPrice(finalPrice);
    }
    return (
        <Container>
            <h1 className="text-2xl font-bold my-2">Cart</h1>
            <div className="grid grid-cols-12">
                <div className="col-span-9 ">
                    <div className="">
                        {cartItems.length ? (
                            <>
                                {cartItems.map((item) => (
                                    <CartItem key={item.id} {...item} />
                                ))}
                            </>
                        ) : (
                            <>
                                <AlertBox
                                    title="Cart is Empty!"
                                    variant="default"
                                    description="Go to the Shop page and select some products!"
                                />
                            </>
                        )}
                    </div>
                </div>
                <div className="col-span-3">
                    <div className="border bg-slate-100 rounded-2xl p-4 ml-2">
                        <p>
                            Sub Total:
                            <span className="ml-2">{commifyNumber(subTotalPrice)} $</span>
                        </p>
                        <p>
                            Discount: <span className="ml=2">{commifyNumber(discountedPrice)} $</span>
                        </p>
                        <p>
                            Total:{" "}
                            <span className="ml=2">
                                {discountedPrice ? commifyNumber(finalPrice) : commifyNumber(subTotalPrice)} $
                            </span>
                        </p>
                    </div>
                    <div className="mt-3 border rounded-2xl p-4 ml-2">
                        <Accordion type="single" collapsible>
                            <AccordionItem value="item-1">
                                <AccordionTrigger>Do you have a discount Code?</AccordionTrigger>
                                <AccordionContent>
                                    <div className="flex w-full max-w-sm items-center gap-2">
                                        {/* TODO: disable input text due to calc discountvalue after user change the cart */}
                                        <Input
                                            onChange={(e) => setDiscountCode(e.target.value)}
                                            type="text"
                                            placeholder="Discount Code"
                                        />
                                        <Button
                                            onClick={() => {
                                                handleSubmitDiscount();
                                            }}
                                            type="submit"
                                            variant="outline"
                                        >
                                            Apply Code!
                                        </Button>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>
                </div>
            </div>
        </Container>
    );
};

export default Cart;

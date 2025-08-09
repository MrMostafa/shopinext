import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";
import { IproductItemProps } from "./ProductItem";
import QuantityInput from "./QuantityInput";
import { commifyNumber } from "@/utils/numbers";

interface ICartItemProps {
    id: number;
    qty: number;
}

const CartItem = ({ id, qty }: ICartItemProps) => {
    const [data, setData] = useState({} as IproductItemProps);
    useEffect(() => {
        axios(`http://localhost:2999/products/${id}`).then((result) => {
            const { data } = result;
            setData(data);
        });
    }, []);

    return (
        <div>
            <div className="grid grid-cols-12 bg-slate-100 rounded-2xl mb-2">
                <div className="col-span-3">
                    {data.image && (
                        <Image
                            src={data.image}
                            alt={data.title}
                            width={600}
                            height={100}
                            className="rounded-l-2xl"
                            style={{ aspectRatio: "600/400", objectFit: "cover" }}
                        />
                    )}
                </div>
                <div className="col-span-9">
                    <div className="pl-4">
                        <h2 className="text-xl font-bold">{data.title}</h2>
                        <p>
                            Price <span className="ml-1">{commifyNumber(data.price ?? 0)}$</span>
                        </p>
                        <QuantityInput id={data.id} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartItem;

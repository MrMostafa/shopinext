import Container from "@/components/Container";
import ProductCarousel from "@/components/ProductCarousel";
import { IproductItemProps } from "@/components/ProductItem";
import QuantityInput from "@/components/QuantityInput";

import Image from "next/image";
interface IproductProps {
    params: Promise<{ id: number }>;
    searchParams: Promise<`unknown`>;
}

const Product = async ({ params }: IproductProps) => {
    const { id } = await params;
    const result = await fetch(`http://localhost:2999/products/${id}`);
    const data = (await result.json()) as IproductItemProps;

    return (
        <Container>
            <div className="grid grid-cols-12 mt-4 rounded-2xl border-2">
                <div className="col-span-3">
                    {data.galleryImages ? (
                        <>
                            <ProductCarousel images={data.galleryImages} />
                        </>
                    ) : (
                        <Image src={data.image} alt={data.title} width={600} height={400} className="rounded-l-2xl" />
                    )}
                </div>
                <div className="col-span-9">
                    <div className="pl-4">
                        <h2 className="font-bold text-3xl">{data.title}</h2>
                        <p className="text-gray-700">{data.description}</p>
                        <p className="text-2xl font-bold">
                            Price:<span>{data.price}$</span>
                        </p>
                        <QuantityInput id={id} />
                    </div>
                </div>
            </div>
        </Container>
    );
};

export default Product;

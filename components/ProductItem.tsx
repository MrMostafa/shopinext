import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import AddToCartButton from "./AddToCartButton";

export interface IproductItemProps {
    id: number;
    image: string;
    galleryImages?: { id: number; title: string; url: string }[];
    title: string;
    description: string;
    price: number;
}

const ProductItem = ({ id, image, title, description, price }: IproductItemProps) => {
    return (
        <div className="w-full max-w-md mx-auto">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl dark:bg-gray-950">
                <Link href={`store/${id}`}>
                    <Image
                        src={image}
                        alt={title}
                        width={600}
                        height={400}
                        className="w-full h-64 object-cover"
                        style={{ aspectRatio: "600/400", objectFit: "cover" }}
                    />
                </Link>
                <div className="p-4 space-y-2">
                    <Link href={`/store/${id}`}>
                        <h3 className="text-xl font-semibold">{title}</h3>
                    </Link>
                    <p className="text-gray-500 dark:text-gray-400">{description}</p>
                    <div className="flex items-center justify-between">
                        <span className="text-lg font-bold">${price}</span>

                        <AddToCartButton id={id} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductItem;

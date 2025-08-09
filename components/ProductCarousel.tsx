import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from "next/image";

interface IProductCarouselProps {
    images: { id: number; title: string; url: string }[];
}
const ProductCarousel = ({ images }: IProductCarouselProps) => {
    return (
        <Carousel className="w-full max-w-xs">
            <CarouselContent>
                {images.map((_, index) => (
                    <CarouselItem key={index}>
                        {_.url && <Image alt={_.title} src={_.url} width={600} height={400} />}
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    );
};

export default ProductCarousel;

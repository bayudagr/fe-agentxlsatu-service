import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "lib/shadcn/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import React from "react";

interface PromoProps {
    ref?: React.Ref<HTMLDivElement>;
}

const Promo = ({ ref }: PromoProps) => {
    const images = [
        "brochure-1.jpeg",
        "brochure-2.jpeg",
        "brochure-3.jpeg",
        "brochure-4.jpeg",
    ];

    const plugin = Autoplay({
        delay: 3000,
        stopOnInteraction: true,
    });

    return (
        <div className="container mx-auto px-4 py-8" ref={ref}>
            <div className="mb-6">
                <h2 className="text-3xl font-semibold">
                    Cek Promo Paket Internet
                </h2>
            </div>
            <Carousel
                plugins={[plugin]}
                className="w-full"
                onMouseEnter={() => plugin.stop()}
                onMouseLeave={() => plugin.reset()}
            >
                <CarouselContent>
                    {images.map((image, index) => (
                        <CarouselItem
                            key={image}
                            className="basis-full md:basis-1/2 lg:basis-1/3"
                        >
                            <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-lg bg-muted">
                                <img
                                    src={`${import.meta.env.VITE_ENDPOINT_ASSETS}${image}`}
                                    alt={`Brochure ${index + 1}`}
                                    className="h-full w-full object-contain"
                                />
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </div>
    );
};

export default Promo;

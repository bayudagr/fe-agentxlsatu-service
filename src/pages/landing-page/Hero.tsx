import { Button } from "lib/shadcn/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { getWhatsappUrl } from "src/helpers/utility";
// import banner from "assets/image/hero-promo.jpeg"
// import banner2 from "assets/image/hero-promo2.jpeg"

interface HeroProps {
    scrollToPackages: () => void;
}

export function Hero({ scrollToPackages }: HeroProps) {
    const whatsappUrl = `https://wa.me/6285776059613?text=${encodeURIComponent(
        "Halo, saya ingin bertanya tentang paket yang Anda tawarkan.",
    )}`;

    return (
        <section className="relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 -z-10 bg-background">
                <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
            </div>

            <div className="mx-auto flex items-center px-6 py-20 lg:px-8 bg-main-color">
                <div className="grid w-full items-center gap-16 lg:grid-cols-2">
                    {/* Content */}
                    <div className="max-w-2xl">
                        <div className="mb-6 inline-flex items-center rounded-full border bg-neutral-50 px-4 py-1.5 text-sm text-muted-foreground">
                            <span className="mr-2 h-2 w-2 rounded-full bg-primary" />
                            Solusi internet ngebut
                        </div>

                        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-neutral-50">
                            Lebih mudah
                            <span className="block text-primary cl-secondary-color">
                                internetan di rumah.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-50">
                            Promo Spesial WiFi Rumah Andal untuk Warrior!
                            <br />
                            Koneksi Stabil untuk Semua Aktivitas Keluarga di
                            Rumah & Usaha Anda.
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Button
                                size="lg"
                                className="group"
                                onClick={scrollToPackages}
                            >
                                Lihat Paket
                                <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                            </Button>

                            <Button
                                size="lg"
                                variant="outline"
                                className="group hover:bg-[var(--cl-secondary-color)] hover:text-white"
                                onClick={() =>
                                    window.open(
                                        getWhatsappUrl(
                                            undefined,
                                            "Halo, saya ingin bertanya tentang paket yang Anda tawarkan.",
                                        ),
                                        "_blank",
                                    )
                                }
                            >
                                <Phone className="mr-2 size-4 fill-current" />
                                Hubungi kami
                            </Button>
                        </div>

                        {/* <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex -space-x-2">
                                {["A", "B", "C", "D"].map((item) => (
                                    <div
                                        key={item}
                                        className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-medium"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>

                            <span>
                                Trusted by{" "}
                                <strong className="text-foreground">
                                    10,000+
                                </strong>{" "}
                                users
                            </span>
                        </div> */}
                    </div>

                    {/* <div className="relative w-fit align-center">
                        <div className="relative border bg-card p-2 shadow-2xl">
                            <img
                                src={banner}
                                alt="promo"
                                className="max-h-[450px]"
                            />
                            <img
                                src={banner2}
                                alt="promo"
                                className="max-h-[450px]"
                            />
                        </div>

                        <div className="absolute -right-6 -top-6 -z-10 size-24 rounded-full bg-primary/20 blur-2xl" />
                        <div className="absolute -bottom-8 -left-8 -z-10 size-32 rounded-full bg-primary/10 blur-3xl" />
                    </div> */}
                </div>
            </div>
        </section>
    );
}

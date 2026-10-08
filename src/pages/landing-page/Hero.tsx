import { Button } from "lib/shadcn/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { getWhatsappUrl } from "src/helpers/utility";
import ContactDialog from "./components/ContactDialog";
// import banner from "assets/image/hero-promo.jpeg"
// import banner2 from "assets/image/hero-promo2.jpeg"

interface HeroProps {
    scrollToPackages: () => void;
}

export function Hero({ scrollToPackages }: HeroProps) {
    return (
        <section className="relative overflow-hidden bg-main-color">
            {/* Background */}
            <div className="absolute inset-0 -z-10 bg-background">
                <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
            </div>

            <div className="container mx-auto flex items-center px-6 py-20 lg:px-8">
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

                            <ContactDialog
                                trigger={
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        className="group hover:bg-[var(--cl-secondary-color)] hover:text-white"
                                    >
                                        <Phone className="mr-2 size-4 fill-current" />
                                        Hubungi kami
                                    </Button>
                                }
                                onOk={(custName) =>
                                    window.open(
                                        getWhatsappUrl(
                                            undefined,
                                            `Halo ${import.meta.env.VITE_ADMIN_NAME}, saya ${custName} ingin bertanya tentang paket yang Anda tawarkan.`,
                                        ),
                                        "_blank",
                                    )
                                }
                                okText="Hubungi kami"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

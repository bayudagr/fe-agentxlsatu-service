import { Card, CardContent, CardHeader, CardTitle } from "lib/shadcn/ui/card";
import { Badge } from "lib/shadcn/ui/badge";
import { Check } from "lucide-react";
import type { JSX } from "react/jsx-runtime";
import { PiDevices } from "react-icons/pi";
import { TbRouter } from "react-icons/tb";
import { Button } from "lib/shadcn/ui/button";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsappUrl } from "src/helpers/utility";

type PiDevices = {
    key: string;
    icon: JSX.Element;
    text: string;
};

type Package = {
    name: string;
    description: string;
    variant: string;
    price: string;
    features: PiDevices[];
    popular?: boolean;
};

const packages: Package[] = [
    {
        name: "Starter",
        variant: "20",
        description: "Untuk kebutuhan browsing dan media sosial",
        price: "Rp 189.000",
        features: [
            { key: "devices", icon: <PiDevices />, text: "Hingga 3 perangkat" },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Biaya instalasi Rp 100.000,-",
            },
        ],
    },
    {
        name: "Value",
        variant: "30",
        description: "Untuk kebutuhan browsing, media sosial, dan streaming HD",
        price: "Rp 219.000",
        features: [
            { key: "devices", icon: <PiDevices />, text: "Hingga 5 perangkat" },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
    },
    {
        name: "Smart",
        variant: "250",
        description: "Untuk kebutuhan browsing, media sosial, dan streaming HD",
        price: "Rp 229.000",
        features: [
            { key: "devices", icon: <PiDevices />, text: "Hingga 7 perangkat" },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
        popular: true,
    },
    {
        name: "Family",
        variant: "350",
        description: "Untuk kebutuhan browsing, media sosial, dan streaming HD",
        price: "Rp 279.000",
        features: [
            { key: "devices", icon: <PiDevices />, text: "Hingga 8 perangkat" },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
    },
    {
        name: "Superuser",
        variant: "400",
        description:
            "Untuk kebutuhan browsing, media sosial, dan streaming HD (4K)",
        price: "Rp 300.000",
        features: [
            {
                key: "devices",
                icon: <PiDevices />,
                text: "Hingga 10 perangkat",
            },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
    },
    {
        name: "Ultra",
        variant: "600",
        description:
            "Untuk kebutuhan browsing, media sosial, streaming HD (4K), dan Video Conference",
        price: "Rp 500.000",
        features: [
            {
                key: "devices",
                icon: <PiDevices />,
                text: "Hingga 15 perangkat",
            },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
    },
    {
        name: "Extreme",
        variant: "1000",
        description:
            "Untuk kebutuhan browsing, media sosial, streaming HD (4K), dan Video Conference",
        price: "Rp 900.000",
        features: [
            {
                key: "devices",
                icon: <PiDevices />,
                text: "Hingga 18 perangkat",
            },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
    },
];

interface PackageListProps {
    ref?: React.Ref<HTMLDivElement>;
}

export default function PackageList({ ref }: PackageListProps) {
    return (
        <div className="container mx-auto px-4 py-8" ref={ref}>
            <div className="mb-6">
                <h2 className="text-3xl font-semibold">Pilihan Paket</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                    Pilih paket yang sesuai dengan kebutuhan internet rumah
                    Anda.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {packages.map((pkg) => (
                    <Card key={pkg.name} className="relative">
                        {pkg.popular && (
                            <Badge className="absolute right-4 top-4">
                                Popular
                            </Badge>
                        )}

                        <CardHeader>
                            <div className="flex flex-col items-start justify-between mt-2 gap-4 xs:flex-row xs:items-center">
                                <div>
                                    <CardTitle>{pkg.name}</CardTitle>

                                    <p className="text-sm text-muted-foreground">
                                        {pkg.description}
                                    </p>
                                </div>
                                <div className="flex flex-row items-baseline">
                                    <span className="text-2xl font-bold text-[var(--cl-primary-color)]">
                                        {pkg.variant}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                        Mbps
                                    </span>
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent className="h-full">
                            <div className="flex flex-col h-full">
                                <div className="mb-5">
                                    <span className="text-3xl font-bold text-[var(--cl-primary-color)]">
                                        {pkg.price}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                        {" "}
                                        / month
                                    </span>
                                </div>

                                <ul className="space-y-3">
                                    {pkg.features.map((feature) => (
                                        <li
                                            key={feature.key}
                                            className="flex items-center gap-2 text-sm"
                                        >
                                            {feature.icon}
                                            <span>{feature.text}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-6 flex-1 flex items-end">
                                    <Button
                                        className="w-full"
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            window.open(
                                                getWhatsappUrl(
                                                    undefined,
                                                    `Halo, saya ingin bertanya tentang paket ${pkg.name} ${pkg.variant}Mbps di area saya.`,
                                                ),
                                                "_blank",
                                            )
                                        }
                                    >
                                        <FaWhatsapp className="h-6 w-6 text-green-500" />
                                        Yuk, Cek coverage area
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

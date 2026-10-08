import { Card, CardContent, CardHeader, CardTitle } from "lib/shadcn/ui/card";
import { Badge } from "lib/shadcn/ui/badge";
import type { JSX } from "react/jsx-runtime";
import { PiDevices } from "react-icons/pi";
import { TbRouter } from "react-icons/tb";
import { Button } from "lib/shadcn/ui/button";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsappUrl } from "src/helpers/utility";
import { ToggleGroup, ToggleGroupItem } from "lib/shadcn/ui/toggle-group";
import { useMemo, useState } from "react";
import { Separator } from "lib/shadcn/ui/separator";
import ContactDialog from "./components/ContactDialog";
import { Typography } from "components/global/ui/typography/Typography";

type PiDevices = {
    key: string;
    icon: JSX.Element;
    text: string;
};

type Package = {
    name: string;
    description: string;
    variant: string;
    type: string;
    speed: number;
    price: number;
    features: PiDevices[];
    tags: string[];
    period: number;
    popular?: boolean;
};

const packages: Package[] = [
    {
        name: "Bulanan",
        variant: "100",
        type: "FWA",
        speed: 10,
        description: "Untuk kebutuhan browsing dan media sosial",
        price: 219000,
        features: [
            { key: "devices", icon: <PiDevices />, text: "Hingga 8 perangkat" },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
        tags: ["Browsing", "Sosial Media", "Streaming"],
        period: 1,
        popular: true,
    },
    {
        name: "Pay 3 Get 4 (50)",
        variant: "50",
        type: "FWA",
        speed: 5,
        description: "Untuk kebutuhan browsing dan media sosial",
        price: 650000,
        features: [
            { key: "devices", icon: <PiDevices />, text: "Hingga 5 perangkat" },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
        tags: ["Browsing", "Sosial Media"],
        period: 4,
    },
    {
        name: "Pay 3 Get 4 (100)",
        variant: "100",
        type: "FWA",
        speed: 10,
        description: "Untuk kebutuhan browsing dan media sosial",
        price: 790000,
        features: [
            { key: "devices", icon: <PiDevices />, text: "Hingga 8 perangkat" },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
        tags: ["Browsing", "Sosial Media", "Streaming"],
        period: 4,
    },
    {
        name: "Smart",
        variant: "250",
        type: "Fiber",
        speed: 25,
        description: "Untuk kebutuhan browsing, media sosial, dan streaming HD",
        price: 229000,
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
        tags: ["Browsing", "Sosial Media", "Streaming HD"],
        popular: true,
        period: 1,
    },
    {
        name: "Family",
        variant: "300",
        type: "Fiber",
        speed: 30,
        description: "Untuk kebutuhan browsing, media sosial, dan streaming HD",
        price: 239000,
        features: [
            {
                key: "devices",
                icon: <PiDevices />,
                text: "Hingga 12 perangkat",
            },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
        tags: ["Browsing", "Sosial Media", "Streaming HD"],
        period: 1,
    },
    {
        name: "Superuser",
        variant: "400",
        type: "Fiber",
        speed: 40,
        description:
            "Untuk kebutuhan browsing, media sosial, dan streaming HD (4K)",
        price: 299000,
        features: [
            {
                key: "devices",
                icon: <PiDevices />,
                text: "Hingga 14 perangkat",
            },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
        tags: ["Browsing", "Sosial Media", "Streaming HD (4K)"],
        period: 1,
    },
    {
        name: "Ultra",
        variant: "500",
        type: "Fiber",
        speed: 50,
        description:
            "Untuk kebutuhan browsing, media sosial, streaming HD (4K), dan Video Conference",
        price: 399000,
        features: [
            {
                key: "devices",
                icon: <PiDevices />,
                text: "Hingga 16 perangkat",
            },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
        tags: [
            "Browsing",
            "Sosial Media",
            "Streaming HD (4K)",
            "Video Conference",
        ],
        period: 1,
    },
    {
        name: "Extreme",
        variant: "1000",
        type: "Fiber",
        speed: 100,
        description:
            "Untuk kebutuhan browsing, media sosial, streaming HD (4K), dan Video Conference",
        price: 899000,
        features: [
            {
                key: "devices",
                icon: <PiDevices />,
                text: "Hingga 20 perangkat",
            },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
        tags: [
            "Browsing",
            "Sosial Media",
            "Streaming HD (4K)",
            "Video Conference",
        ],
        period: 1,
    },
];

interface ToggleMenuProps {
    menu: string;
    setMenu: React.Dispatch<React.SetStateAction<string>>;
}

const ToggleMenu = ({ menu, setMenu }: ToggleMenuProps) => {
    return (
        <ToggleGroup
            // type="single"
            value={[menu]}
            onValueChange={(val) => setMenu(val[0] ?? "")}
            spacing={0}
            className="rounded-md bg-muted p-1 w-100"
        >
            <ToggleGroupItem
                value="FWA"
                className="rounded-sm px-4 data-[pressed]:bg-background data-[pressed]:shadow-sm w-1/2"
            >
                FWA
            </ToggleGroupItem>

            <ToggleGroupItem
                value="Fiber"
                className="rounded-sm px-4 data-[pressed]:bg-background data-[pressed]:shadow-sm w-1/2"
            >
                Fiber
            </ToggleGroupItem>
        </ToggleGroup>
    );
};

interface PackageListProps {
    ref?: React.Ref<HTMLDivElement>;
}

export default function PackageList({ ref }: PackageListProps) {
    const [menu, setMenu] = useState<string>("FWA");

    const handleChangePackage = (typeMenu: string): Package[] => {
        return packages.filter((item) => item.type === typeMenu) ?? [];
    };

    const activeMenuList: Package[] = useMemo(
        () => handleChangePackage(menu),
        [menu],
    );

    const getIndicatorBgStyle = (percentage: number) => {
        const bottomLimit = 10;
        const multiplier = (90 - bottomLimit) / 100;
        const adjustedPercentage = percentage * multiplier;
        const greenEnd = Math.floor(adjustedPercentage - 10 + bottomLimit);
        const blueEnd = Math.floor(adjustedPercentage + bottomLimit);

        const cssRule = `linear-gradient(to right,#00a280 0% -40%,#134b86 ${greenEnd}% -50%,#f5f5f5 ${blueEnd}% -100%)`;
        console.log({ cssRule });

        return cssRule;
    };

    const formatNumber = (number: number) =>
        new Intl.NumberFormat("id-ID").format(number);

    return (
        <div className="container mx-auto px-4 py-8" ref={ref}>
            <div className="mb-6">
                <h2 className="text-3xl font-semibold">Pilihan Paket</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                    Pilih paket yang sesuai dengan kebutuhan internet rumah
                    Anda.
                </p>
            </div>

            <div className="flex items-center ">
                <ToggleMenu menu={menu} setMenu={setMenu} />
            </div>
            <div className="w-full mb-6">
                {menu === "FWA" ? (
                    <span className="text-sm text-muted-foreground">
                        *Internet rumah berbasis jaringan seluler yang praktis
                        tanpa kabel
                    </span>
                ) : menu === "Fiber" ? (
                    <span className="text-sm text-muted-foreground">
                        *Internet rumah berbasis jaringan fiber optik yang cepat
                        dan stabil
                    </span>
                ) : null}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {activeMenuList.map((pkg) => (
                    <Card key={pkg.name} className="relative rounded-xl">
                        <CardHeader className="absolute right-0 top-0 left-0 bg-[linear-gradient(to_right,#00a280,#134b86)] rounded-t-xl">
                            <div className="flex flex-row justify-between items-center py-3">
                                <CardTitle className="text-neutral-50">
                                    {pkg.name}
                                </CardTitle>
                                {pkg.popular && <Badge>Popular</Badge>}
                            </div>
                        </CardHeader>

                        <CardContent className="h-full mt-8 px-3">
                            <div className="flex flex-col h-full">
                                <div
                                    className="my-5 mx-auto h-[10px] w-full rounded-[5px]"
                                    style={{
                                        backgroundImage: getIndicatorBgStyle(
                                            pkg.speed,
                                        ),
                                    }}
                                ></div>
                                <div className="flex flex-row justify-between gap-4 items-center px-1">
                                    <span className="text-xs font-semibold">
                                        Kecepatan internet
                                    </span>
                                    <div className="flex flex-row items-baseline">
                                        <span className="text-2xl font-bold text-[var(--cl-primary-color)]">
                                            {pkg.variant}
                                        </span>
                                        <span className="text-sm text-muted-foreground">
                                            Mbps
                                        </span>
                                    </div>
                                </div>

                                <Separator className="bg-[rgba(0,0,0,0.1)] data-horizontal:h-[2px] my-5" />

                                <div className="flex flex-wrap gap-2 px-1">
                                    <Typography.Text className="w-full font-semibold text-sm">
                                        Ideal untuk kamu:
                                    </Typography.Text>
                                    {pkg.tags.map((tag) => (
                                        <Badge
                                            key={tag}
                                            className="bg-[var(--cl-primary-color)] text-neutral-50 rounded-sm"
                                        >
                                            <span className="text-xs font-light">
                                                {tag}
                                            </span>
                                        </Badge>
                                    ))}
                                </div>

                                <Separator className="bg-[rgba(0,0,0,0.1)] data-horizontal:h-[2px] my-5" />

                                <ul className="space-y-3 px-1 font-semibold">
                                    {pkg.features.map((feature) => (
                                        <li
                                            key={feature.key}
                                            className="flex items-center gap-2 text-sm"
                                        >
                                            {feature.icon}
                                            <span className="text-xs">
                                                {feature.text}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <Separator className="bg-[rgba(0,0,0,0.1)] data-horizontal:h-[2px] my-5" />

                                <div className="mb-5 px-1">
                                    {/* Price */}
                                    <div>
                                        <span className="text-lg font-bold text-[var(--cl-primary-color)]">
                                            {`Hanya Rp${formatNumber(pkg.price)},-`}
                                        </span>
                                        <span className="text-sm text-[var(--cl-primary-color)]">
                                            /bulan
                                        </span>
                                    </div>

                                    {/* Price after ppn */}
                                    <div>
                                        <span className="text-md font-bold text-muted-foreground">
                                            <span className="font-light">
                                                Harga Setelah PPN
                                            </span>
                                            {` Rp${formatNumber(pkg.price + pkg.price * 0.11)},-`}
                                        </span>
                                        <span className="text-sm text-muted-foreground">
                                            {`/${pkg.period > 1 ? `${pkg.period} ` : ""}bulan`}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-6 flex-1 flex items-end px-1">
                                    <ContactDialog
                                        trigger={
                                            <Button
                                                className="rounded-md bg-[#00a280] font-normal"
                                                size="sm"
                                            >
                                                <FaWhatsapp className="h-6 w-6 text-neutral-50" />
                                                <span className="">
                                                    {" "}
                                                    Yuk, Cek coverage
                                                </span>
                                            </Button>
                                        }
                                        onOk={(custName) =>
                                            window.open(
                                                getWhatsappUrl(
                                                    undefined,
                                                    `Halo ${import.meta.env.VITE_ADMIN_NAME}, saya ${custName} ingin bertanya tentang paket ${pkg.name} ${pkg.variant}Mbps yang Anda tawarkan.`,
                                                ),
                                                "_blank",
                                            )
                                        }
                                        okText="Hubungi kami"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

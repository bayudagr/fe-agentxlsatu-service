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
import ContactPopover from "./components/ContactPopover";
import { cn } from "lib/shadcn/lib/utils";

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
    price: string;
    features: PiDevices[];
    popular?: boolean;
};

const packages: Package[] = [
    {
        name: "Bulanan",
        variant: "100",
        type: "FWA",
        speed: 10,
        description: "Untuk kebutuhan browsing dan media sosial",
        price: "Rp 219.000",
        features: [
            { key: "devices", icon: <PiDevices />, text: "Hingga 5 perangkat" },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
        popular: true,
    },
    {
        name: "Pay 3 Get 4 (50)",
        variant: "50",
        type: "FWA",
        speed: 5,
        description: "Untuk kebutuhan browsing dan media sosial",
        price: "Rp 650.000",
        features: [
            { key: "devices", icon: <PiDevices />, text: "Hingga 3 perangkat" },
            {
                key: "router",
                icon: <TbRouter />,
                text: "Gratis biaya instalasi",
            },
        ],
    },
    {
        name: "Pay 3 Get 4 (100)",
        variant: "100",
        type: "FWA",
        speed: 10,
        description: "Untuk kebutuhan browsing dan media sosial",
        price: "Rp 790.000",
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
        type: "Fiber",
        speed: 25,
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
        type: "Fiber",
        speed: 35,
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
        type: "Fiber",
        speed: 40,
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
        type: "Fiber",
        speed: 60,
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
        type: "Fiber",
        speed: 100,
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

    const getIndicatorBgClass = (percentage: number) => {
        // const bottomLimit = 10
        // const greenEnd = (percentage - 10)  + bottomLimit;
        // const blueEnd = percentage + bottomLimit;

        return `bg-[linear-gradient(to_right,#00a280_0%_-40%,#134b86_0%_-50%,#f5f5f5_5%_-100%)] my-5 mx-auto h-[10px] w-full rounded-[5px]`;
    };

    return (
        <div className="container mx-auto px-4 py-8" ref={ref}>
            <div className="mb-6">
                <h2 className="text-3xl font-semibold">Pilihan Paket</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                    Pilih paket yang sesuai dengan kebutuhan internet rumah
                    Anda.
                </p>
            </div>

            <div className="mb-6 flex items-center justify-center ">
                <ToggleMenu menu={menu} setMenu={setMenu} />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {activeMenuList.map((pkg) => (
                    <Card key={pkg.name} className="relative rounded-xl">
                        {/* {pkg.popular && (
                            <Badge className="absolute right-4 top-4 z-99">
                                Popular
                            </Badge>
                        )} */}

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
                                    className={getIndicatorBgClass(pkg.speed)}
                                ></div>
                                <div className="flex flex-col items-start justify-between gap-4 xs:flex-row xs:items-center mb-5 px-1">
                                    <div>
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
                                <div className="mb-5 px-1">
                                    <span className="text-3xl font-bold text-[var(--cl-primary-color)]">
                                        {pkg.price}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                        {" / month"}
                                    </span>
                                </div>

                                <ul className="space-y-3 px-1">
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

                                <div className="mt-6 flex-1 flex items-end px-1">
                                    <ContactPopover
                                        trigger={
                                            <Button
                                                className="rounded-md bg-[#00a280] font-normal"
                                                // variant="outline"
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

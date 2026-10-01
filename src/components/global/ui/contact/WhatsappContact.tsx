import { Button } from "lib/shadcn/ui/button";
import { FaWhatsapp } from "react-icons/fa";

type WhatsAppContactProps = {
    phone: string;
    name?: string;
    message?: string;
};

export default function WhatsAppContact({
    phone,
    name = "WhatsApp",
    message = "Halo, saya ingin bertanya tentang paket yang Anda tawarkan.",
}: WhatsAppContactProps) {
    // Remove everything except numbers
    const whatsappNumber = phone.replace(/\D/g, "");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        message,
    )}`;

    return (
        // <a
        //     href={whatsappUrl}
        //     target="_blank"
        //     rel="noopener noreferrer"
        //     className="flex items-center gap-3 rounded-lg border p-2 transition-colors hover:bg-muted"
        // >
        //     <FaWhatsapp className="h-6 w-6 text-green-500" />

        //     <div className="flex flex-col">
        //         <span className="font-medium text-foreground">{name}</span>
        //         <span className="text-sm text-muted-foreground">{phone}</span>
        //     </div>
        // </a>
        <Button
            size="sm"
            variant="outline"
            className="group px-6 hover:bg-slate-900 cursor-pointer"
            onClick={() => window.open(whatsappUrl, "_blank")}
        >
            <FaWhatsapp className="h-6 w-6 text-green-500" />
            <div className="flex flex-col items-start">
                <span className="font-medium text-foreground group-hover:text-white">
                    {name}
                </span>
                {/* <span className="text-sm text-muted-foreground">{phone}</span> */}
            </div>
        </Button>
    );
}

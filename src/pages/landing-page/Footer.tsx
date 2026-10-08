import WhatsAppContact from "components/global/ui/contact/WhatsappContact";
import { getWhatsappNumber, getWhatsappUrl } from "src/helpers/utility";
import ContactDialog from "./components/ContactDialog";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "lib/shadcn/ui/button";

const Footer = () => {
    return (
        <div className="mx-auto flex items-center px-6 py-6 lg:px-8 bg-main-color text-neutral-50 align-center justify-center">
            <div className="max-w-[1400px] flex flex-col justif xs:flex-row gap-4">
                <div className="flex-1 flex flex-col gap-2">
                    <span className="font-bold">Disclaimer</span>
                    <span className="text-xs text-justify">
                        Website ini merupakan website pribadi yang dikelola oleh
                        tim agent, sebagai sales/representatif pemasaran produk
                        dari XL Satu. Website ini dibuat untuk memberikan
                        informasi mengenai produk, layanan, dan penawaran yang
                        tersedia. Untuk memastikan keakuratan informasi atau
                        melakukan konfirmasi terkait produk dan transaksi, Anda
                        dapat menghubungi tim agent XL Satu melalui kontak yang
                        tersedia di website ini atau melakukan verifikasi
                        langsung kepada XL Satu melalui kanal resminya.
                    </span>
                </div>
                <div className="flex-1 flex flex-col gap-2">
                    <span className="font-bold">Hubungi Kami</span>
                    <span className="text-xs text-justify">
                        Jika Anda memiliki pertanyaan atau membutuhkan bantuan
                        lebih lanjut, jangan ragu untuk menghubungi kami melalui
                        informasi kontak yang tersedia di bawah ini.
                    </span>
                    <div>
                        <ContactDialog
                            trigger={
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="group px-6 hover:bg-slate-900 cursor-pointer"
                                >
                                    <FaWhatsapp className="h-6 w-6 text-green-500" />
                                    <div className="flex flex-col items-start">
                                        <span className="font-medium text-foreground group-hover:text-white">
                                            {import.meta.env.VITE_ADMIN_NAME}
                                        </span>
                                    </div>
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
    );
};

export default Footer;

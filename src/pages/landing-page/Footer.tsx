import WhatsAppContact from "components/global/ui/contact/WhatsappContact";
import { getWhatsappNumber } from "src/helpers/utility";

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
                        <WhatsAppContact
                            phone={getWhatsappNumber(
                                import.meta.env.VITE_WHATSAPP_NUMBER,
                            )}
                            name={
                                import.meta.env.VITE_ADMIN_NAME ||
                                "Administrator"
                            }
                            message="Halo, saya ingin bertanya tentang paket yang Anda tawarkan."
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;

import { Layout } from "components/global/ui";
import { Hero } from "./Hero";
import Header from "./Header";
import PackageList from "./PackageList";
import Footer from "./Footer";
import { useRef } from "react";
import Promo from "./Promo";

const LandingPage = () => {
    const packageRef = useRef<HTMLDivElement>(null);

    const scrollToPackages = () => {
        packageRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <Layout>
            <Layout.Header>
                <Header />
            </Layout.Header>
            <Layout.Content>
                <Hero scrollToPackages={scrollToPackages} />
                {/* <Promo /> */}
                <PackageList ref={packageRef} />
            </Layout.Content>
            <Layout.Footer>
                <Footer />
            </Layout.Footer>
        </Layout>
    );
};

export default LandingPage;

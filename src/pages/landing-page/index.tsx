import { Layout } from "components/global/ui"
import { Hero } from "./Hero"
import Header from "./Header"

const LandingPage = () => {
    return (
        <Layout>
            <Layout.Header>
                <Header />
            </Layout.Header>
            <Layout.Content>
                <Hero />
            </Layout.Content>
        </Layout>
    )
}

export default LandingPage

import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import MotionProvider from "@/components/MotionProvider";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const description = "Independent consultancy and specialist training delivered by a senior practitioner with thirty years operational experience in law and order.";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "Drone Defender | Counter UAS Advisory for High-Risk Sites",
        template: "%s | Drone Defender",
    },
    description,
    openGraph: { type: "website", locale: "en_GB", siteName: SITE_NAME, images: ["/og.jpg"] },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};

/* Plain facts about the business, in the form search engines and AI assistants read */
const organisation = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "ProfessionalService",
            "@id": `${SITE_URL}/#organisation`,
            name: SITE_NAME,
            legalName: "Drone Defender Limited",
            url: SITE_URL,
            logo: `${SITE_URL}/icon.png`,
            image: `${SITE_URL}/og.jpg`,
            email: "enquiries@dronedefender.solutions",
            description,
            knowsAbout: ["Counter-UAS", "Counter-drone consultancy", "Drone threat assessment", "Counter-drone training", "Airspace security"],
            makesOffer: ["Counter-UAS consultancy", "Counter-UAS training"].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
        },
        { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME, publisher: { "@id": `${SITE_URL}/#organisation` }, inLanguage: "en-GB" },
    ],
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: "#12345A",
};

import { Analytics } from "@vercel/analytics/next";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en-GB">
            <body className="antialiased" suppressHydrationWarning>
                <a href="#main" className="skip-link">Skip to content</a>
                <MotionProvider>
                <LoadingScreen />
                <Header />
                <main id="main" tabIndex={-1} style={{ paddingTop: '90px' }}>
                    {children}
                </main>
                <Footer />
                </MotionProvider>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
                <Analytics />
            </body>
        </html>
    );
}

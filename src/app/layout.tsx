import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Footer2 from "./components/ui/Footer2";
import Navbar from "./components/ui/Navbar";
import "./globals.css";

// ✅ Import Source Sans 3
const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"], // Adjust as needed
});

export const metadata: Metadata = {
  title: {
    default: "BizVaarta | WhatsApp Marketing & Chatbot Platform",
    template: "%s - BizVaarta",
  },
  description:
    "BizVaarta is a powerful WhatsApp business messaging and chatbot platform. Automate customer engagement, run bulk marketing campaigns, and deploy AI chatbots to scale your business. With features like personalized messaging, comprehensive analytics, and seamless CRM integration, BizVaarta helps businesses worldwide build stronger customer relationships and drive growth.",
  keywords: "WhatsApp marketing, WhatsApp chatbot, bulk messaging, business automation, AI chatbot, automated responses, customer engagement, marketing platform, business messaging, lead generation",

  // Open Graph (Facebook, LinkedIn, WhatsApp etc.)
  openGraph: {
    title: "BizVaarta | Your Complete WhatsApp Engagement Platform",
    description:
      "Revolutionize your business with our WhatsApp marketing and chatbot platform. Power your engagement, automate interactions, and grow your customer base with ease.",
    url: "https://bizvaarta.com",
    siteName: "BizVaarta",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "BizVaarta - WhatsApp Marketing & Chatbot Platform",
      },
    ],
  },

  // Twitter (X)
  twitter: {
    card: "summary_large_image",
    site: "@bizvaarta",
    creator: "@bizvaarta",
    title: "BizVaarta | Your Complete WhatsApp Engagement Platform",
    description: "Automate your customer engagement with a powerful WhatsApp marketing and chatbot solution. Grow your business with targeted bulk messaging and 24/7 AI support.",
    images: ["/logo.png"],
  },

  // Canonical & alternates (SEO)
  alternates: {
    canonical: "https://bizvaarta.com",
  },

  // Favicons / icons
  icons: {
    icon: "/favicon.ico",
    apple: "/icon.png",
  },

  // Additional metadata (optional for better SEO)
  metadataBase: new URL("https://bizvaarta.com"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sourceSans3.variable} antialiased`}>
        <Navbar />
        <div className="min-h-dvh flex-1 w-full text-foreground dark:text-dark-foreground bg-background dark:bg-dark-background">
          {children}
        </div>
        <Footer2 />
        {/* Toaster MUST be inside body */}
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
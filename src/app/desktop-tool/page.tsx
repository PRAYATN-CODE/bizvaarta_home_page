import type { Metadata } from "next";
import DesktopToolLandingPage from "../components/desktop-tool/DesktopToolLandingPage";

export const metadata: Metadata = {
  // --- Primary SEO Tags ---
  title: {
    default: "BizVaarta Desktop Tool | Secure WhatsApp Bulk Sender & Automation",
    template: "%s - BizVaarta",
  },
  description:
    "Download the BizVaarta Desktop Tool for secure, high-speed WhatsApp bulk messaging and powerful automation. Keep your data private with local storage while scaling your marketing campaigns with our rich-featured, user-friendly software for Windows and Mac.",
  keywords: [
    "WhatsApp desktop tool",
    "bulk messaging software",
    "secure WhatsApp sender",
    "WhatsApp automation",
    "desktop marketing tool",
    "local data privacy",
    "high-speed bulk messaging",
    "WhatsApp lead generation tool",
    "automated messaging",
    "offline WhatsApp tool",
    "marketing software",
  ],

  // --- Open Graph (Social Sharing) ---
  openGraph: {
    title: "BizVaarta Desktop Tool: Power Your WhatsApp Campaigns",
    description:
      "Take control of your WhatsApp marketing. Our desktop tool offers unmatched security, speed, and automation for all your high-volume messaging needs.",
    url: "https://bizvaarta.com/desktop-tool",
    siteName: "BizVaarta",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "BizVaarta Desktop Tool for WhatsApp Marketing",
      },
    ],
  },

  // --- Twitter Card ---
  twitter: {
    card: "summary_large_image",
    site: "@bizvaarta",
    creator: "@bizvaarta",
    title: "Get the BizVaarta WhatsApp Desktop Tool",
    description: "Experience secure, fast, and automated WhatsApp bulk messaging with the BizVaarta desktop application. Download now for Windows and Mac.",
    images: ["/logo.png"],
  },

  // --- Canonical & Icons ---
  alternates: {
    canonical: "https://bizvaarta.com/desktop-tool",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/icon.png",
  },

  // --- Robots & Metadata Base ---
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

const page = () => {
  return (
    <div>
      <DesktopToolLandingPage />
    </div>
  )
}

export default page

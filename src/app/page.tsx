import type { Metadata } from "next";
import HomePage from './components/home/HomePage';

export const metadata: Metadata = {
  // --- Primary SEO Tags ---
  title: {
    default: "BizVaarta | WhatsApp Marketing & AI Chatbot Platform",
    template: "%s - BizVaarta",
  },
  description:
    "BizVaarta is a powerful WhatsApp business messaging and chatbot platform. Automate customer engagement, run bulk marketing campaigns, and deploy AI chatbots to scale your business. With features like personalized messaging, comprehensive analytics, and seamless CRM integration, BizVaarta helps businesses worldwide build stronger customer relationships and drive growth.",
  keywords: [
    "WhatsApp marketing",
    "WhatsApp chatbot",
    "bulk messaging",
    "business automation",
    "AI chatbot",
    "automated responses",
    "customer engagement",
    "marketing platform",
    "business messaging",
    "lead generation",
    "WhatsApp API",
    "customer support",
    "omnichannel marketing",
    "marketing automation",
    "WhatsApp for business",
  ],

  // --- Open Graph (Social Sharing) ---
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

  // --- Twitter Card ---
  twitter: {
    card: "summary_large_image",
    site: "@bizvaarta", // Replace with your official Twitter handle
    creator: "@bizvaarta",
    title: "BizVaarta | Your Complete WhatsApp Engagement Platform",
    description: "Automate your customer engagement with a powerful WhatsApp marketing and chatbot solution. Grow your business with targeted bulk messaging and 24/7 AI support.",
    images: ["/logo.png"],
  },

  // --- Canonical & Icons ---
  alternates: {
    canonical: "https://bizvaarta.com",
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

export default function Home() {
  return (
    <div>
      <HomePage />
    </div>
  );
}

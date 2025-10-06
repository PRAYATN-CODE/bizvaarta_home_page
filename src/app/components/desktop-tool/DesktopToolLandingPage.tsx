import Image from 'next/image';
import { FC } from 'react';
import Button from '../ui/Button';

// --- Type Definitions ---

interface ToolFeatureProps {
    icon: string;
    title: string;
    description: string;
}

// --- Reusable Components ---
const SectionHeader: FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
    <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-3 text-foreground">
            {title}
        </h2>
        <p className="text-xl max-w-3xl mx-auto text-muted-foreground">
            {subtitle}
        </p>
    </div>
);

const ToolFeatureCard: FC<ToolFeatureProps> = ({ icon, title, description }) => (
    <div className="p-8 bg-card rounded-xl shadow-sm hover:shadow-md flex flex-col items-center text-center h-full border border-gray-200">
        <div className="flex items-center justify-center w-16 h-16 rounded-full mb-6 bg-background-secondary text-accent-foreground">
            <span className="text-3xl">{icon}</span>
        </div>
        <h3 className="text-2xl font-bold mb-3 text-foreground">
            {title}
        </h3>
        <p className="text-base text-muted-foreground">
            {description}
        </p>
    </div>
);

// --- Main Layout Components ---

const DesktopHeroSection: FC = () => (
    <section className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
                <span className="inline-block px-4 py-1 mb-4 text-xs font-semibold uppercase rounded-full bg-secondary text-secondary-foreground shadow-sm">
                    The Power of Desktop Automation
                </span>
                <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight text-foreground">
                    Bulk Messaging, <span className="text-primary">Secured</span>.
                </h1>
                <p className="text-xl md:text-2xl mb-10 text-muted-foreground">
                    Unlock maximum engagement with our **dedicated desktop tool** for reliable, high-volume WhatsApp campaigns and powerful automation.
                </p>

                <a href="https://bizvaarta.com/api/download/myapp" download>
                    <Button primary={true} className="w-full sm:w-auto">
                        <span className="mr-2">⬇️</span> Download BizVaarta Desktop (Windows/Mac)
                    </Button>
                </a>

                <p className="mt-4 text-sm text-muted-foreground">
                    Requires a BizVaarta account. Start your 7-day free trial on our platform!
                </p>
            </div>

            <div className="flex justify-center">
                {/* Placeholder for a professional image/mockup of the desktop tool interface */}
                <div className="p-4 bg-card rounded-xl shadow-sm w-full max-w-lg border border-border">
                    <div className="rounded-lg flex items-center justify-center h-64">
                        <div className="text-center">
                            <Image
                                src="/image.png"
                                alt="Desktop Tool Interface Mockup"
                                width={800}
                                height={450}
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>
                    <div className="mt-4 flex justify-between text-sm font-medium text-foreground">
                        <span>Security Rating: <span className="text-primary">A+</span></span>
                        {/* <span>OS Compatibility: <span className="text-accent">Win / Mac</span></span> */}
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const ToolFeaturesSection: FC = () => {
    const features: ToolFeatureProps[] = [
        {
            icon: "🔒",
            title: "End-to-End Security",
            description: "Your contact lists and campaign data are handled locally. Benefit from unparalleled security and data privacy, keeping your critical assets protected.",
        },
        {
            icon: "⚡",
            title: "High-Speed Bulk Send",
            description: "Leverage native desktop power for superior campaign performance. Send thousands of personalized messages faster and more efficiently than web-based tools.",
        },
        {
            icon: "⚙️",
            title: "Advanced Automation Flows",
            description: "Design complex auto-reply and follow-up sequences directly on your machine, ensuring continuous engagement without constant monitoring.",
        },
        {
            icon: "✅",
            title: "Compliance & Safety",
            description: "Our tool includes proprietary algorithms to randomize sending patterns, significantly reducing the risk of WhatsApp account bans or flags.",
        },
        {
            icon: "📊",
            title: "Detailed Local Reporting",
            description: "Access granular, real-time analytics stored securely on your desktop. Deep dive into delivery rates, reads, and responses for immediate optimization.",
        },
        {
            icon: "🔄",
            title: "Effortless Data Sync",
            description: "Seamlessly synchronize your contact tags, lists, and analytics between the desktop application and your main BizVaarta cloud dashboard.",
        },
    ];

    return (
        <section className="py-20 md:py-28 bg-background-secondary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    title="Designed for Professionals, Built for Scale"
                    subtitle="Discover the rich features that make our desktop tool the gold standard for secure and robust WhatsApp marketing campaigns."
                />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <ToolFeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const CTASection: FC = () => (
    <section className="py-20 md:py-28 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-extrabold text-foreground mb-4">
                Ready to Power Up Your Campaigns?
            </h2>
            <p className="text-xl text-foreground opacity-90 mb-8">
                Take control of your engagement. Secure, fast, and fully automated.
            </p>
            <a href="https://bizvaarta.com/api/download/myapp" download>
                <Button primary={false} className="bg-white text-accent hover:bg-background-secondary">
                    Get Started - Free Download
                </Button>
            </a>
            <p className="mt-6 text-sm text-foreground opacity-70">
                Compatible with the latest versions of macOS and Windows.
            </p>
        </div>
    </section>
);

// --- Main App Component ---

const DesktopToolLandingPage: FC = () => {
    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Note: Header/Footer assumed to be rendered by the surrounding layout component */}
            <main>
                <DesktopHeroSection />
                <ToolFeaturesSection />
                <CTASection />
            </main>
        </div>
    );
};

export default DesktopToolLandingPage;

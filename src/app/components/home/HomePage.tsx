import { FC } from 'react';
import Button from '../ui/Button';

// --- Type Definitions ---

interface FeatureProps {
  icon: string;
  title: string;
  description: string;
  accentColorClass?: string;
}

interface StepProps {
  stepNumber: number;
  title: string;
  description: string;
}

// --- Reusable Components ---

const SectionHeader: FC<{ title: string; subtitle: string; id: string }> = ({ title, subtitle, id }) => (
  <div id={id} className="text-center mb-12">
    <h2 className="text-4xl md:text-5xl font-extrabold mb-3 text-foreground">
      {title}
    </h2>
    <p className="text-xl max-w-2xl mx-auto text-muted-foreground">
      {subtitle}
    </p>
  </div>
);

const FeatureCard: FC<FeatureProps> = ({ icon, title, description, accentColorClass = 'bg-primary' }) => (
  <div className="p-6 bg-card rounded-xl shadow-sm hover:shadow-lg flex flex-col h-full border border-gray-200">
    <div className={`flex items-center justify-center w-12 h-12 rounded-full mb-4 ${accentColorClass} text-primary-foreground`}>
      <span className="text-xl">{icon}</span>
    </div>
    <h3 className="text-xl font-bold mb-3 text-foreground">
      {title}
    </h3>
    <p className="text-sm flex-grow text-muted-foreground">
      {description}
    </p>
  </div>
);

// --- Main Content Components ---

const HeroSection: FC = () => (
  <section className="py-20 md:py-32 text-center bg-background">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-foreground">
        Unlock the Power of <span className="text-primary">WhatsApp Marketing</span> with BizVaarta
      </h1>
      <p className="text-xl md:text-2xl mb-8 text-muted-foreground">
        Bizvaarta is a WhatsApp marketing and chatbot platform that helps businesses grow by optimizing engagement and automating interactions.
      </p>
      <div className="flex justify-center space-x-4">
        <Button primary={true}>Get Started</Button>
      </div>

      <div className="mt-16 grid grid-cols-3 gap-4 max-w-md mx-auto p-6 rounded-xl shadow-sm border border-gray-200 bg-card">
        <div className="flex flex-col items-center">
          <span className="text-3xl font-bold text-accent">390+</span>
          <span className="text-sm text-muted-foreground">Users</span>
        </div>
        <div className="flex flex-col items-center border-l border-r border-gray-200 px-4">
          <span className="text-3xl font-bold text-accent">20+</span>
          <span className="text-sm text-muted-foreground">Locations</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-3xl font-bold text-accent">50+</span>
          <span className="text-sm text-muted-foreground">Server</span>
        </div>
      </div>
    </div>
  </section>
);

const WhatsAppMarketingSection: FC = () => (
  <section id="marketing" className="py-20 md:py-28 bg-card">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader
        id="marketing-header"
        title="Your Complete WhatsApp Engagement Platform"
        subtitle="Powerful effective campaigning to customers and new leads."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <FeatureCard
          icon="💬"
          title="Personalized Campaigns"
          description="Personalized messages for each contact to boost engagement."
          accentColorClass="bg-primary"
        />
        <FeatureCard
          icon="📢"
          title="Mass Messaging"
          description="Safely reach thousands without the risk of bans."
          accentColorClass="bg-accent"
        />
        <FeatureCard
          icon="🗂️"
          title="User-Friendly Interface"
          description="Upload, organize, tag, and filter contacts easily."
          accentColorClass="bg-primary"
        />
        <FeatureCard
          icon="📊"
          title="Comprehensive Analytics"
          description="Track performance to optimize future campaigns."
          accentColorClass="bg-accent"
        />
      </div>

      <div className="text-center mt-12">
        <p className="text-lg font-semibold text-muted-foreground">
          98% open rate on WhatsApp. Ensure your audience receives your updates promptly.
        </p>
      </div>
    </div>
  </section>
);

const WhatsAppChatbotSection: FC = () => (
  <section id="chatbot" className="py-20 md:py-28 bg-background-secondary">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader
        id="chatbot-header"
        title="Revolutionize Your Business with our WhatsApp Chatbot"
        subtitle="Sophisticated AI algorithms for seamless customer queries."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <FeatureCard
          icon="⏰"
          title="24/7 Availability"
          description="Prompt responses anytime, not limited by business hours, ensuring constant customer support."
          accentColorClass="bg-accent"
        />
        <FeatureCard
          icon="🎯"
          title="High Accuracy"
          description="Reduces errors common in human interactions, delivering consistent and correct information."
          accentColorClass="bg-primary"
        />
        <FeatureCard
          icon="📈"
          title="Scalability"
          description="Handles multiple queries simultaneously, easily scaling with your business growth."
          accentColorClass="bg-accent"
        />
      </div>

      <SectionHeader
        id="chatbot-benefits-header"
        title="Benefits of WhatsApp Chatbot"
        subtitle="Explore the features that we provide with fun and have their own functions each feature."
      />

      <div className="grid lg:grid-cols-3 gap-8">
        <FeatureCard
          icon="⏱️"
          title="Time-Saving"
          description="No more repetitive responses. Focus valuable time on core business activities while the bot handles inquiries."
          accentColorClass="bg-primary"
        />
        <FeatureCard
          icon="⭐"
          title="Enhanced Customer Experience"
          description="Provide instant, accurate, and consistent responses, significantly improving overall customer satisfaction."
          accentColorClass="bg-accent"
        />
        <FeatureCard
          icon="💰"
          title="Cost-Efficient"
          description="Reduce the need for extensive customer support staff, effectively lowering operational costs."
          accentColorClass="bg-primary"
        />
      </div>
    </div>
  </section>
);

const HowItWorksStep: FC<StepProps> = ({ stepNumber, title, description }) => (
  <div className="relative flex flex-col items-start p-6 rounded-xl shadow-sm border border-gray-200 bg-card">
    <div className="absolute -top-4 -left-4 w-10 h-10 flex items-center justify-center rounded-full text-xl font-bold z-10 bg-accent text-accent-foreground border-4 border-background-secondary">
      {stepNumber}
    </div>
    <h3 className="text-xl font-bold mt-2 mb-3 text-foreground">
      {title}
    </h3>
    <p className="text-muted-foreground">
      {description}
    </p>
  </div>
);

const HowItWorksSection: FC = () => {
  const steps = [
    {
      title: "Tell Us About Your Business",
      description: "Provide comprehensive details, including offerings, prices, location, products, and packages. This tailors the chatbot to your needs.",
    },
    {
      title: "Integration",
      description: "Integrate the chatbot with your WhatsApp Business account using a fresh new phone number for a smooth, hassle-free process.",
    },
    {
      title: "Training",
      description: "We handle the training using your business data. This equips the chatbot to provide accurate and relevant responses.",
    },
    {
      title: "Deployment",
      description: "Once training is complete, we quickly and efficiently deploy the chatbot, making it live and ready to engage customers almost immediately.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="how-it-works"
          title="How It Works ?"
          subtitle="Our straightforward process ensures a smooth and hassle-free integration."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mt-12">
          {steps.map((step, index) => (
            <HowItWorksStep
              key={index}
              stepNumber={index + 1}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUsSection: FC = () => {
  const choices = [
    { icon: "🤖", title: "Automated Responses", description: "Streamline customer interactions by automating responses to repetitive inquiries." },
    { icon: "🌍", title: "24/7 Availability", description: "Keep your business accessible around the clock. Customers receive support whenever they need it." },
    { icon: "✅", title: "Consistent Quality", description: "Deliver uniform and high-quality interactions every time, ensuring customer trust and loyalty." },
    { icon: "🚀", title: "Easy to Implement", description: "Enjoy a hassle-free setup with our expert assistance. We guide you through the integration process." },
  ];

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="why-choose"
          title="Why Choose Our Chatbot?"
          subtitle="Gain a competitive edge with features designed for modern business needs."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {choices.map((choice, index) => (
            <div
              key={index}
              className="p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col justify-between transition-shadow hover:shadow-md bg-card"
            >
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-3">{choice.icon}</span>
                <h3 className="text-xl font-bold text-foreground">{choice.title}</h3>
              </div>
              <p className="mb-4 text-muted-foreground">{choice.description}</p>
              <div className="flex items-center text-sm font-semibold text-accent">
                Get Started
                <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DifferentiatorsSection: FC = () => {
  const differentiators = [
    { icon: "💻", title: "User-Friendly Interface", description: "Simple interface, aiming for extreme user friendly usability." },
    { icon: "🆓", title: "Free Trial", description: "Try freely before you pay a single paisa and experience the full potential." },
    { icon: "📞", title: "WhatsApp Support", description: "Experience quality phone and WhatsApp support services." },
    { icon: "🤝", title: "Relationship Manager", description: "Dedicated manager who will help you setup till your satisfaction." },
    { icon: "⭐️", title: "Feedback Driven", description: "100% satisfaction and feedback driven product enhancement." },
    { icon: "♿", title: "Accessibility Options", description: "Accessibility features designed for all users." },
  ];

  return (
    <section id="difference" className="py-20 md:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="differentiators-header"
          title="What makes us different"
          subtitle="Here are our unique features that set us apart in the market."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentiators.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-xl shadow-sm border border-gray-200 transition-shadow hover:shadow-md flex items-start space-x-4 bg-background-secondary"
            >
              <span className="text-2xl pt-1">{item.icon}</span>
              <div>
                <h3 className="text-xl font-bold mb-1 text-accent">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Main App Component (for export) ---
const HomePage: FC = () => {
  return (
    <main>
      <HeroSection />
      <WhatsAppMarketingSection />
      <WhatsAppChatbotSection />
      <HowItWorksSection />
      <WhyChooseUsSection />
      <DifferentiatorsSection />
    </main>
  );
};

export default HomePage;
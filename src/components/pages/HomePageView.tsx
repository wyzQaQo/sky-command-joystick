import Hero from "@/components/sections/Hero";
import BlueOceanSpotlight from "@/components/sections/BlueOceanSpotlight";
import ProductCategories from "@/components/sections/ProductCategories";
import Industries from "@/components/sections/Industries";
import TechnicalSpecs from "@/components/sections/TechnicalSpecs";
import EngineeringFaq from "@/components/sections/EngineeringFaq";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import RFQ from "@/components/sections/RFQ";
import Footer from "@/components/sections/Footer";
import { getMessages } from "@/lib/messages";
import {
  CONTACT_EMAIL,
  OG_IMAGE_PATH,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_DISPLAY,
  getAbsoluteUrl,
  type Locale,
} from "@/lib/site";

interface HomePageViewProps {
  locale: Locale;
}

export default function HomePageView({ locale }: HomePageViewProps) {
  const messages = getMessages(locale);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    image: `${SITE_URL}${OG_IMAGE_PATH}`,
    email: CONTACT_EMAIL,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        telephone: WHATSAPP_DISPLAY,
        availableLanguage: ["English", "German", "Japanese", "French"],
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: messages.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: getAbsoluteUrl(locale, ""),
    inLanguage: locale,
  };

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
      >
        {JSON.stringify([orgJsonLd, websiteJsonLd, faqJsonLd])}
      </script>
      <main className="flex flex-col">
        <Hero locale={locale} messages={messages} />
        <BlueOceanSpotlight locale={locale} messages={messages} />
        <ProductCategories locale={locale} messages={messages} />
        <Industries messages={messages} />
        <TechnicalSpecs messages={messages} />
        <EngineeringFaq messages={messages} />
        <WhyChooseUs messages={messages} />
        <RFQ messages={messages} />
        <Footer locale={locale} messages={messages} />
      </main>
    </>
  );
}

import { Cta } from "@/components/sections/cta/cta";
import { Faq } from "@/components/sections/faq/faq";
import { Features } from "@/components/sections/features/features";
import { Footer } from "@/components/sections/footer/footer";
import { Hero } from "@/components/sections/hero/hero";
import { Integrations } from "@/components/sections/integrations/integrations";
import { Navbar } from "@/components/sections/navbar/navbar";
import { Pricing } from "@/components/sections/pricing/pricing";
import { SignalToAction } from "@/components/sections/signal-to-action/signal-to-action";
import { Testimonials } from "@/components/sections/testimonials/testimonials";
import { UseCases } from "@/components/sections/use-cases/use-cases";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SignalToAction />
        <Features />
        <UseCases />
        <Testimonials />
        <Integrations />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServiceArea from "@/components/ServiceArea";
import FAQ from "@/components/FAQ";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyChooseUs />
        <ServiceArea />
        <FAQ />

        <section id="estimate" className="bg-mist py-20">
          <div className="mx-auto max-w-2xl px-5 text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-water">
              Free, no-obligation
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold text-ink md:text-5xl">
              Get Your Free Estimate
            </h2>
            <p className="mt-4 text-concrete">
              Tell us about your property and what you&apos;d like cleaned.
              We&apos;ll follow up with a straightforward price — usually
              within a day.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-2xl px-5">
            <QuoteForm />
          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}

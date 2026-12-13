import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  CategoryShowcase,
  NewArrivalsSection,
  BestSellersSection,
  NewsletterSection,
} from "@/components/HomeSections";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      {/* SECTION 1: HERO BANNER */}
      <section className="relative min-h-[82vh] lg:min-h-[88vh] flex items-end overflow-hidden bg-ivory">
        <img
          src="/images/hero-campaign.jpg"
          alt="IZEL Autumn Campaign — Woman wearing ivory tailored blazer and obsidian wide-leg trousers"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-obsidian/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/65 via-transparent to-transparent" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pb-14 sm:pb-20 lg:pb-24">
          <div className="max-w-xl text-ivory">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-beige-sand mb-4">
              IZEL Atelier · New Season Campaign
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.02] mb-5">
              STYLE THAT SPEAKS.
            </h1>
            <p className="text-sm sm:text-base text-ivory/85 font-light tracking-wide mb-9">
              Discover the new IZEL collection.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop/women"
                className="px-8 py-4 bg-ivory text-obsidian text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-beige transition-colors inline-flex items-center gap-2.5"
              >
                SHOP WOMEN <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
              <Link
                href="/shop/kids"
                className="px-8 py-4 border border-ivory/80 text-ivory text-[11px] uppercase tracking-[0.24em] hover:bg-ivory hover:text-obsidian transition-colors inline-flex items-center gap-2.5"
              >
                SHOP KIDS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SHOP BY CATEGORY */}
      <CategoryShowcase />

      {/* SECTION 3: NEW ARRIVALS */}
      <NewArrivalsSection />

      {/* SECTION 4: BEST SELLERS */}
      <BestSellersSection />

      {/* SECTION 5: EDITORIAL CAMPAIGN */}
      <section className="py-20 lg:py-28 bg-stone-soft border-y border-obsidian/8">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/4.4] overflow-hidden bg-ivory">
                  <img
                    src="/images/editorial-everyday.jpg"
                    alt="Woman walking through travertine arches in warm-beige trench and ivory knit"
                    className="h-full w-full object-cover object-center transition-transform duration-1000 ease-luxury hover:scale-[1.02]"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 lg:pl-4">
              <Reveal delayMs={120}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-8 w-8 overflow-hidden bg-ivory border border-obsidian/10">
                    <img
                      src="/images/izel-logo.jpeg"
                      alt="IZEL mark"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-beige-dark">
                    Editorial · Volume 04
                  </span>
                </div>

                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-obsidian leading-[1.06] mb-6">
                  THE ART OF EVERYDAY STYLE.
                </h2>

                <p className="text-sm text-stone leading-relaxed mb-6">
                  Designed around tactile natural fibers—European linen, combed organic
                  cotton, and lofty merino knits—each IZEL piece brings architectural calm
                  to daily dressing. Quiet silhouettes built to move effortlessly between
                  seasons.
                </p>

                <div className="grid grid-cols-2 gap-6 py-6 border-y border-obsidian/10 mb-8">
                  <div>
                    <p className="font-serif text-2xl text-obsidian">Natural Fibers</p>
                    <p className="text-xs text-stone mt-1">
                      Breathable organic cottons &amp; washed linens
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl text-obsidian">Tailored Value</p>
                    <p className="text-xs text-stone mt-1">
                      Accessible luxury crafted for daily wear
                    </p>
                  </div>
                </div>

                <Link
                  href="/collections"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] hover:bg-charcoal transition-colors"
                >
                  Explore Editorial Capsule{" "}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: SHOP WOMEN / SHOP KIDS SPLIT BANNERS */}
      <section className="py-20 lg:py-24 bg-offwhite">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Reveal>
              <Link
                href="/shop/women"
                className="group relative block aspect-[3/4] sm:aspect-[4/4.6] overflow-hidden bg-ivory"
              >
                <img
                  src="/images/banner-women.jpg"
                  alt="IZEL Women Collection"
                  className="h-full w-full object-cover object-top transition-transform duration-1000 ease-luxury group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-obsidian/15 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between text-ivory">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.26em] text-beige-sand mb-2">
                      Sizes XS – XXL
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl font-normal">
                      Shop Women
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] border-b border-ivory pb-1 group-hover:text-beige-sand group-hover:border-beige-sand transition-colors">
                    Discover <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            </Reveal>

            <Reveal delayMs={100}>
              <Link
                href="/shop/kids"
                className="group relative block aspect-[3/4] sm:aspect-[4/4.6] overflow-hidden bg-ivory"
              >
                <img
                  src="/images/banner-kids.jpg"
                  alt="IZEL Kids Collection"
                  className="h-full w-full object-cover object-center transition-transform duration-1000 ease-luxury group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-obsidian/15 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between text-ivory">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.26em] text-beige-sand mb-2">
                      Ages 2–12 Years
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl font-normal">
                      Shop Kids
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] border-b border-ivory pb-1 group-hover:text-beige-sand group-hover:border-beige-sand transition-colors">
                    Discover <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 7: NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
}

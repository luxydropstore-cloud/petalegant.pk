import { Link } from "@tanstack/react-router";
import { ArrowRight, Flower2, CakeSlice, Gift, MessageCircle, Truck, Search, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/config/site";
import { customOrderMessage, whatsappUrl } from "@/lib/whatsapp";
import { SectionHeading } from "./SectionHeading";
import { Leaf } from "./Leaf";
import { InstagramIcon, WhatsAppIcon } from "./WhatsAppIcon";
import { TiltCard } from "./TiltCard";

import homeBackground from "@/assets/petalegant-homepage-background.png.asset.json";
import comboRedRoses from "@/assets/combos/combo-red-roses-chocolate.webp.asset.json";
import comboSingleRose from "@/assets/combos/combo-single-rose-chocolate.webp.asset.json";
import comboSunflower from "@/assets/combos/combo-sunflower-floral-cake.webp.asset.json";
import g1 from "@/assets/gallery/petalegant-1.webp.asset.json";
import g2 from "@/assets/gallery/petalegant-2.webp.asset.json";
import g3 from "@/assets/gallery/petalegant-3.webp.asset.json";
import g4 from "@/assets/gallery/petalegant-4.webp.asset.json";
import g5 from "@/assets/gallery/petalegant-5.webp.asset.json";
import g6 from "@/assets/gallery/petalegant-6.webp.asset.json";
import g7 from "@/assets/gallery/petalegant-7.webp.asset.json";

const SERVICE_HIGHLIGHTS = [
  {
    icon: Truck,
    title: `${SITE.city} delivery`,
    text: `Fresh flowers and cakes, delivered across ${SITE.city}.`,
  },
  {
    icon: Sparkles,
    title: "Made for your moment",
    text: "Customised cakes and bouquets are available on request.",
  },
  {
    icon: MessageCircle,
    title: "Simple WhatsApp ordering",
    text: "Choose a design and confirm the details with us directly.",
  },
] as const;

function ServiceHighlights() {
  return (
    <section aria-label="Our services" className="border-y border-border bg-background">
      <div className="container-page grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {SERVICE_HIGHLIGHTS.map((item) => (
          <div key={item.title} className="flex items-start gap-4 py-6 md:px-7 md:py-7 first:md:pl-0 last:md:pr-0">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary-soft/50 text-primary">
              <item.icon className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <h2 className="font-sans text-sm font-medium tracking-wide text-primary-deep">{item.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <>
      <section className="relative isolate min-h-[42rem] overflow-hidden bg-background sm:min-h-[44rem] lg:h-[50vw] lg:max-h-[46rem] lg:min-h-[36rem]">
        <div className="tilt-scene absolute inset-0 z-0 hidden lg:block" aria-hidden>
          <div className="hero-scene h-full">
            <img
              src={homeBackground.url}
              alt=""
              width={1600}
              height={800}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <img
          src={homeBackground.url}
          alt=""
          aria-hidden
          width={1600}
          height={800}
          fetchPriority="high"
          className="absolute inset-0 z-0 h-full w-full scale-[1.55] object-contain object-center sm:scale-[1.35] md:scale-110 lg:hidden"
        />
        <div className="absolute inset-0 z-[1] bg-background/60 lg:hidden" aria-hidden />

        <div className="container-page relative z-10 flex h-full items-center justify-center text-center">
          <div className="mx-auto max-w-xl py-12 sm:py-16 lg:max-w-[29rem] lg:py-16 xl:max-w-xl">
            <p className="eyebrow animate-fade-up flex items-center justify-center gap-2">
              <Leaf className="h-3.5 w-3.5" /> Flowers & cakes · {SITE.city}
            </p>
            <h1 className="animate-fade-up mt-5 text-[2.85rem] leading-[0.98] text-primary-deep [animation-delay:120ms] sm:text-[3.5rem] lg:text-[3.7rem] xl:text-[4.5rem]">
              Make Every Moment a Little More <span className="font-medium italic">Beautiful</span>
            </h1>
            <p className="animate-fade-up mx-auto mt-5 max-w-md text-base leading-relaxed text-muted-foreground [animation-delay:240ms] md:text-lg">
              Thoughtful flowers and delicious cakes, beautifully paired for every celebration.
            </p>
            <div className="animate-fade-up mt-8 flex flex-col justify-center gap-3 [animation-delay:360ms] sm:flex-row">
              <Button variant="hero" size="xl" asChild>
                <Link to="/combos">
                  Shop Combos <ArrowRight />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" className="bg-background/80 backdrop-blur-sm" asChild>
                <Link to="/flower-bouquets">Explore Bouquets</Link>
              </Button>
            </div>
            <Link
              to="/gift-finder"
              className="animate-fade-up mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 [animation-delay:420ms] hover:underline"
            >
              <Sparkles className="h-4 w-4" strokeWidth={1.6} /> Not sure what to choose? Try our gift finder
            </Link>
            <p className="animate-fade-up mt-6 text-sm text-foreground/70 [animation-delay:480ms]">
              Customised cakes & bouquets available
            </p>
          </div>
        </div>
      </section>
      <ServiceHighlights />
    </>
  );
}

const CATEGORIES = [
  {
    to: "/combos",
    label: "Flower + Cake Combos",
    img: comboSingleRose.url,
    w: 1215,
    h: 1295,
    className: "col-span-2 aspect-[4/3] md:col-span-5 md:row-span-2 md:aspect-auto",
  },
  {
    to: "/flower-bouquets",
    label: "Flower Bouquets",
    img: g1.url,
    w: 900,
    h: 900,
    className: "aspect-[4/5] md:col-span-3",
  },
  {
    to: "/cakes",
    label: "Cakes",
    img: g4.url,
    w: 900,
    h: 900,
    className: "aspect-[4/5] md:col-span-4",
  },
  {
    to: "/birthday-specials",
    label: "Birthday Specials",
    img: comboSunflower.url,
    w: 1312,
    h: 1199,
    className: "aspect-[4/5] md:col-span-4 md:aspect-auto",
  },
  {
    to: "/anniversary-specials",
    label: "Anniversary Specials",
    img: g6.url,
    w: 900,
    h: 900,
    className: "aspect-[4/5] md:col-span-3 md:aspect-auto",
  },
] as const;

export function ShopByCategory() {
  return (
    <section className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="Shop by category"
        title="Something lovely for everyone"
        intro="Browse bouquets, cakes and our signature flower + cake combos, or find the perfect gift for a birthday or anniversary."
      />
      <div className="mt-14 grid grid-cols-2 gap-4 md:auto-rows-[250px] md:grid-cols-12 md:gap-5 lg:auto-rows-[290px]">
        {CATEGORIES.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            className={`card-3d-hover group relative overflow-hidden rounded-xl bg-secondary ${c.className}`}
          >
            <img
              src={c.img}
              alt={c.label}
              loading="lazy"
              width={c.w}
              height={c.h}
              className="img-zoom absolute inset-0 h-full w-full object-cover group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-deep/85 via-primary-deep/30 to-transparent p-4 pt-16 md:p-6 md:pt-20">
              <h3 className="font-display text-xl text-primary-foreground md:text-2xl">{c.label}</h3>
              <span className="mt-1 inline-flex items-center gap-1 text-xs tracking-[0.18em] text-primary-foreground/85 uppercase">
                Shop now <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

const REASONS = [
  { icon: Flower2, title: "Beautifully arranged bouquets", text: "Fresh blooms hand-wrapped with care and an eye for detail." },
  { icon: CakeSlice, title: "Delicious cakes for special moments", text: "Celebration cakes designed to look as good as they taste." },
  { icon: Gift, title: "Affordable combo deals", text: "Flowers and cake together in one thoughtful gift." },
  { icon: MessageCircle, title: "Convenient ordering", text: "Choose your favourite and order in minutes on WhatsApp." },
  { icon: Truck, title: `${SITE.city}-only delivery`, text: `We focus on ${SITE.city} so every order arrives fresh.` },
] as const;

export function WhyChoose() {
  return (
    <section className="bg-secondary py-20 md:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="Why Petalegant" title="Why choose Petalegant?" />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {REASONS.map((r) => (
            <div key={r.title} className="card-3d-hover rounded-xl border border-border bg-background p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
                <r.icon className="h-6 w-6" strokeWidth={1.4} />
              </span>
              <h3 className="mt-5 text-xl text-primary-deep">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const MOMENTS = [
  { title: "Birthdays", text: "Make their day with blooms and a cake made for candles.", img: g4.url, to: "/birthday-specials" },
  { title: "Anniversaries", text: "Red roses and something sweet to celebrate your story.", img: g6.url, to: "/anniversary-specials" },
  { title: "Surprises", text: "A doorstep surprise that says you were thinking of them.", img: comboRedRoses.url, to: "/combos" },
  { title: "Everyday celebrations", text: "Because a Tuesday can be beautiful too.", img: g2.url, to: "/shop" },
] as const;

export function SpecialMoments() {
  return (
    <section className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="Special moments"
        title="For every reason to celebrate"
        intro="From milestone birthdays to quiet thank-yous, we help you mark the moments that matter."
      />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {MOMENTS.map((m) => (
          <Link key={m.title} to={m.to} className="group block">
            <div className="aspect-[3/4] overflow-hidden rounded-xl bg-secondary shadow-soft">
              <img
                src={m.img}
                alt={`${m.title} flowers and cake by Petalegant`}
                loading="lazy"
                width={896}
                height={1152}
                className="img-zoom h-full w-full object-cover group-hover:scale-105"
              />
            </div>
            <h3 className="mt-5 text-2xl text-primary-deep transition-colors group-hover:text-primary">{m.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

const STEPS = [
  { icon: Search, title: "Explore our collection", text: "Browse bouquets, cakes and combos." },
  { icon: Heart, title: "Choose your favourite", text: "Pick a design or ask us to customise one." },
  { icon: MessageCircle, title: "Order on WhatsApp", text: "Tap Order Now — your choice is pre-filled for you." },
  { icon: Truck, title: `Delivered in ${SITE.city}`, text: "We deliver your order fresh to the door." },
] as const;

export function HowToOrder() {
  return (
    <section id="how-to-order" className="scroll-mt-32 bg-primary-deep py-20 text-primary-foreground md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-primary-foreground/70">How to order</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Ordering is simple</h2>
        </div>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-primary-foreground/30">
                <s.icon className="h-6 w-6" strokeWidth={1.4} />
              </span>
              <p className="mt-5 font-display text-sm tracking-[0.3em] text-primary-foreground/60">0{i + 1}</p>
              <h3 className="mt-1 text-2xl">{s.title}</h3>
              <p className="mt-2 text-sm text-primary-foreground/75">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 text-center">
          <Button
            asChild
            size="xl"
            className="rounded-full bg-primary-foreground text-primary-deep hover:bg-primary-soft"
          >
            <a href={whatsappUrl(`Hello ${SITE.name}! I'd like to place an order.`)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-5 w-5" /> Start your order
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

const GALLERY = [comboRedRoses, g1, g4, comboSunflower, g3, g6, comboSingleRose, g2];

export function InstagramSection() {
  return (
    <section className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow={`@${SITE.instagramHandle}`}
        title="Follow us on Instagram"
        intro="Fresh designs, new combos and behind-the-scenes from our studio."
      />
      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {GALLERY.map((g, i) => (
          <a
            key={g.asset_id}
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View on Instagram"
            className={`group relative overflow-hidden rounded-xl bg-secondary ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
          >
            <img
              src={g.url}
              alt="Petalegant bouquet and cake designs"
              loading="lazy"
              width={900}
              height={900}
              className="img-zoom aspect-square h-full w-full object-cover group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-primary-deep/0 text-primary-foreground opacity-0 transition-all duration-300 group-hover:bg-primary-deep/40 group-hover:opacity-100">
              <InstagramIcon className="h-7 w-7" />
            </span>
          </a>
        ))}
        <a
          href={SITE.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-2 flex aspect-[2/1] flex-col items-center justify-center gap-3 rounded-xl bg-primary text-center text-primary-foreground transition-colors hover:bg-primary-deep md:col-span-1 md:aspect-square"
        >
          <InstagramIcon className="h-8 w-8" />
          <span className="font-display text-2xl">Follow us</span>
          <span className="text-xs tracking-[0.2em] uppercase opacity-80">@{SITE.instagramHandle}</span>
        </a>
      </div>
    </section>
  );
}

export function CustomOrderBanner() {
  return (
    <section className="overflow-hidden bg-secondary">
      <div className="container-page grid items-center gap-12 py-20 md:grid-cols-2 md:py-24">
        <TiltCard className="mx-auto w-full max-w-lg px-3 py-4" intensity={5}>
          <div className="relative aspect-square [transform-style:preserve-3d]">
            <div className="absolute top-0 left-0 w-[72%] overflow-hidden rounded-xl border border-background/70 shadow-elegant [transform:translateZ(35px)]">
              <img
                src={g5.url}
                alt="Custom bride to be cake by Petalegant"
                loading="lazy"
                width={900}
                height={900}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute right-0 bottom-0 w-[56%] overflow-hidden rounded-xl border-4 border-background shadow-elegant [transform:translateZ(80px)]">
              <img
                src={g3.url}
                alt="Custom pink rose bouquet by Petalegant"
                loading="lazy"
                width={900}
                height={900}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <p className="absolute bottom-[7%] left-[2%] rounded-full border border-primary/15 bg-background px-4 py-2 text-xs font-medium tracking-[0.12em] text-primary uppercase shadow-soft [transform:translateZ(100px)]">
              Made to order
            </p>
          </div>
        </TiltCard>
        <div>
          <p className="eyebrow">Made just for you</p>
          <h2 className="mt-3 text-4xl text-primary-deep md:text-5xl">Customised cakes & bouquets</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Have a theme, colour, message or design in mind? Share your idea and we'll create a cake or
            bouquet that's entirely yours  for birthdays, bridal showers, nikkah, anniversaries and more.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="whatsapp" size="xl" asChild>
              <a href={whatsappUrl(customOrderMessage)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-5 w-5" /> DM for a custom order
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <Link to="/custom-orders">Learn more</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

/* ------------------------------------------------------------------ */
/*  Cafe details                                                       */
/* ------------------------------------------------------------------ */
const CAFE = {
  name: "The EBR Café",
  phoneDisplay: "+91 78378 31077",
  phoneRaw: "917837831077",
  altPhoneDisplay: "+91 94187 62077",
  altPhoneRaw: "919418762077",
  email: "theebrcafe@gmail.com",
  instagram: "theebrcafe",
  facebook: "theebrcafe",
  address: "Sidh Niwas, near Govt. Senior Secondary School Ground, Bhattakuffar, Sanjauli, Shimla, Himachal Pradesh 171006",
  hours: "10:30 AM – 8:30 PM",
};

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "The EBR Cafe Sanjauli Shimla"
)}`;
const WHATSAPP_URL = `https://wa.me/${CAFE.phoneRaw}?text=${encodeURIComponent(
  "Hi The EBR Café, I'd like to book a table."
)}`;

/* ------------------------------------------------------------------ */
/*  Photos: sab files public/images/ folder mein rakhni hain           */
/* ------------------------------------------------------------------ */
const IMG = {
  beakers: "/images/coffee-beakers.webp",
  mural: "/images/mural-seating.webp",
  window: "/images/airhockey-window.webp",
  wide: "/images/cafe-wide.webp",
  pizza: "/images/pizza.webp",
  noodles: "/images/noodles.webp",
};

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */
const NAV = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
];

const PICKS = [
  {
    name: "Pizzas",
    tag: "Italian",
    text: "Cheesy, loaded and made to share across the table.",
    img: IMG.pizza,
    pos: "object-center",
  },
  {
    name: "Noodles",
    tag: "Chinese",
    text: "Wok-tossed and glossy, with crunchy vegetables in every bite.",
    img: IMG.noodles,
    pos: "object-center",
  },
  {
    name: "Cold Coffee and Chai",
    tag: "Sips",
    text: "Cold coffee, shakes, masala chai and kulhad chai, served in our beakers.",
    img: IMG.beakers,
    pos: "object-[50%_55%]",
  },
];

const MENU = [
  {
    title: "Momos and Chinese",
    items: ["Malai momos", "Noodles", "Honey chilli potato"],
  },
  {
    title: "Italian",
    items: ["Pasta", "Pizzas", "Garlic and cheese sides"],
  },
  {
    title: "Fast food and North Indian",
    items: ["Burgers", "Paranthas", "Café snacks"],
  },
  {
    title: "Healthy table",
    items: ["Fresh salads", "Lighter fare", "Vegetarian and vegan options"],
  },
  {
    title: "Sips",
    items: ["Cold coffee", "Shakes", "Masala chai", "Kulhad chai"],
  },
];

const EXPERIENCES = [
  { title: "Live music", text: "Sit back while local voices and guitars take over the evening.", icon: "note" },
  { title: "Karaoke", text: "Grab the mic. Nobody is judging, and everyone is singing along.", icon: "mic" },
  { title: "Board games", text: "A stack of games on the shelf for slow afternoons with friends.", icon: "dice" },
  { title: "Air hockey", text: "A full-size table by the window. Loser pays for the next round of chai.", icon: "puck" },
] as const;

const AMENITIES = [
  "Free Wi-Fi",
  "Workspace seating",
  "High chairs for kids",
  "Wheelchair-accessible entrance",
  "Paid parking out front",
  "Vegetarian and vegan options",
];

const SERVICES = [
  ["Dine-in", "Table service"],
  ["Takeaway", "Pack it and go"],
  ["Drive-through", "Stay in the car"],
  ["Home delivery", "Hot to your door"],
];

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */
function Photo({
  src,
  alt,
  sizes,
  className = "",
  pos = "object-center",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  pos?: string;
  priority?: boolean;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : undefined}
        className={`object-cover ${pos} transition duration-700 group-hover:scale-105`}
      />
    </div>
  );
}

function Icon({ name, className = "" }: { name: "note" | "mic" | "dice" | "puck"; className?: string }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  if (name === "note")
    return (
      <svg {...common}>
        <path d="M18 34V10l20-4v24" />
        <circle cx="13" cy="35" r="5" />
        <circle cx="33" cy="31" r="5" />
      </svg>
    );
  if (name === "mic")
    return (
      <svg {...common}>
        <rect x="17" y="5" width="14" height="24" rx="7" />
        <path d="M10 22a14 14 0 0 0 28 0M24 36v7M16 43h16" />
      </svg>
    );
  if (name === "dice")
    return (
      <svg {...common}>
        <rect x="6" y="6" width="36" height="36" rx="8" />
        <circle cx="16" cy="16" r="1.8" fill="currentColor" />
        <circle cx="32" cy="16" r="1.8" fill="currentColor" />
        <circle cx="24" cy="24" r="1.8" fill="currentColor" />
        <circle cx="16" cy="32" r="1.8" fill="currentColor" />
        <circle cx="32" cy="32" r="1.8" fill="currentColor" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="24" cy="24" r="18" />
      <circle cx="24" cy="24" r="8" />
      <circle cx="24" cy="24" r="1.8" fill="currentColor" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function Home() {
  const display = "font-[family-name:var(--font-display)]";

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0F1D20] text-[#F7EFE0] selection:bg-[#F5B82E]/40">
      <style>{`
        @keyframes rise { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: translateY(0) } }
        .rise { animation: rise .9s cubic-bezier(.2,.7,.2,1) both; }
        details > summary { list-style: none; }
        details > summary::-webkit-details-marker { display: none; }
        @media (prefers-reduced-motion: reduce) { .rise { animation: none; } }
      `}</style>

      {/* ------------------------------ HEADER ------------------------------ */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0F1D20]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F5B82E] text-sm font-bold tracking-tight text-[#0F1D20]">
              EBR
            </span>
            <span className={`${display} text-xl font-semibold tracking-tight`}>The EBR Café</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-[#F7EFE0]/75 transition hover:text-[#F5B82E]">
                {n.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#F5B82E] px-6 py-2.5 text-sm font-semibold text-[#0F1D20] transition hover:bg-[#FFD36B]"
            >
              Book a table
            </a>
          </nav>

          <details className="relative lg:hidden">
            <summary
              aria-label="Open menu"
              className="flex h-10 cursor-pointer items-center rounded-full border border-white/25 px-4 text-sm"
            >
              Menu
            </summary>
            <div className="absolute right-0 mt-3 w-60 rounded-2xl border border-white/10 bg-[#13272B] p-3 shadow-2xl">
              {NAV.map((n) => (
                <a key={n.href} href={n.href} className="block rounded-lg px-3 py-2.5 text-sm hover:bg-white/5">
                  {n.label}
                </a>
              ))}
              <a
                href={WHATSAPP_URL}
                className="mt-2 block rounded-full bg-[#F5B82E] px-3 py-2.5 text-center text-sm font-semibold text-[#0F1D20]"
              >
                Book a table
              </a>
            </div>
          </details>
        </div>
      </header>

      {/* ------------------------------- HERO ------------------------------- */}
      <section id="top" className="relative mx-auto max-w-7xl px-6 pb-24 pt-12 sm:pt-16 lg:pb-32">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#2AA7A8]/20 blur-[120px]" />
        <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-[#F5B82E]/10 blur-[120px]" />

        <div className="relative grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="rise mb-6 text-xs uppercase tracking-[0.35em] text-[#F5B82E]">
              Café and kitchen · Sanjauli, Shimla
            </p>
            <h1
              className={`${display} rise text-[3.2rem] font-semibold leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.6rem]`}
              style={{ animationDelay: "80ms" }}
            >
              A <span className="italic text-[#F5B82E]">quieter</span> corner of Shimla.
            </h1>
            <p
              className="rise mt-8 max-w-xl text-lg leading-relaxed text-[#F7EFE0]/75"
              style={{ animationDelay: "160ms" }}
            >
              Step away from the Mall Road crowds. Warm lights, hand-painted walls and a kitchen that does
              momos, pizzas, pasta and proper kulhad chai, with live music when the evening calls for it.
            </p>

            <div className="rise mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: "240ms" }}>
              <a
                href="#menu"
                className="rounded-full bg-[#F5B82E] px-8 py-4 text-center text-sm font-semibold text-[#0F1D20] transition hover:bg-[#FFD36B]"
              >
                Explore the menu
              </a>
              <a
                href="#visit"
                className="rounded-full border border-white/25 px-8 py-4 text-center text-sm font-semibold transition hover:border-white/60 hover:bg-white/5"
              >
                Find us
              </a>
            </div>

            <dl className="rise mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-8 sm:gap-6" style={{ animationDelay: "320ms" }}>
              {[
                ["Since", "2018"],
                ["Open daily", "10:30–8:30"],
                ["Per person", "₹200–₹400"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-[#F7EFE0]/50 sm:tracking-[0.25em]">{k}</dt>
                  <dd className={`${display} mt-1 whitespace-nowrap text-lg font-semibold sm:text-2xl`}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative lg:col-span-5">
            <div
              className="rise group relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2.5rem] border border-white/10 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]"
              style={{ animationDelay: "200ms" }}
            >
              <Photo
                src={IMG.beakers}
                alt="Two glass beakers of cold coffee with the EBR Café logo, held up against glowing fairy lights"
                sizes="(max-width:1024px) 90vw, 40vw"
                className="absolute inset-0"
                pos="object-[50%_60%]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D20]/70 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
                <div>
                  <div className={`${display} text-2xl font-semibold`}>Cold coffee, in a beaker.</div>
                  <div className="mt-1 text-sm text-[#F7EFE0]/75">Our signature way to sip.</div>
                </div>
              </div>
            </div>

            <div className="absolute -left-4 top-10 hidden rotate-[-6deg] rounded-2xl bg-[#2AA7A8] px-5 py-4 text-[#0F1D20] shadow-xl sm:block">
              <div className="text-[10px] font-semibold uppercase tracking-[0.25em]">Live sessions</div>
              <div className={`${display} text-xl font-semibold leading-tight`}>Music and karaoke</div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------- ABOUT ------------------------------ */}
      <section id="about" className="scroll-mt-20 bg-[#F1E6D2] py-24 text-[#1B2A2C] sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="group relative mt-14 aspect-[3/4] overflow-hidden rounded-[2rem] shadow-xl">
              <Photo
                src={IMG.mural}
                alt="Wooden tables in front of a hand-painted mural of two men reading and sipping coffee"
                sizes="(max-width:1024px) 45vw, 25vw"
                className="absolute inset-0"
                pos="object-[30%_60%]"
              />
            </div>
            <div className="group relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-xl">
              <Photo
                src={IMG.window}
                alt="Air hockey table by a sunny window with hanging plants"
                sizes="(max-width:1024px) 45vw, 25vw"
                className="absolute inset-0"
                pos="object-[50%_70%]"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#9A4F12]">Our story</p>
            <h2 className={`${display} text-4xl font-semibold leading-tight tracking-tight sm:text-5xl`}>
              Away from the rush, <span className="italic text-[#9A4F12]">close to everything.</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#1B2A2C]/80">
              Since 2018, The EBR Café has been the easy, unhurried place in Sanjauli. Wooden tables, warm lamps and
              a wall painted by hand make it comfortable for families, groups of friends and anyone eating alone
              with a book or a laptop.
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#1B2A2C]/80">
              The kitchen mixes North Indian, Italian, Chinese and café favourites, and there is a dedicated healthy
              menu for days you want something lighter.
            </p>

            <ul className="mt-10 flex flex-wrap gap-3">
              {AMENITIES.map((a) => (
                <li
                  key={a}
                  className="rounded-full border border-[#1B2A2C]/20 bg-white/50 px-4 py-2 text-sm font-medium"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------- MENU ------------------------------- */}
      <section id="menu" className="scroll-mt-20 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#F5B82E]">The menu</p>
              <h2 className={`${display} text-4xl font-semibold leading-tight tracking-tight sm:text-6xl`}>
                Comfort food, <span className="italic text-[#F5B82E]">done properly.</span>
              </h2>
            </div>
            <p className="max-w-sm text-[#F7EFE0]/70">
              Most meals come to around ₹200 to ₹400 per person, or about ₹550 for two. Ask us for the full menu at
              the table.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PICKS.map((p) => (
              <article
                key={p.name}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition hover:border-[#F5B82E]/50"
              >
                <Photo
                  src={p.img}
                  alt={p.name}
                  sizes="(max-width:768px) 90vw, 33vw"
                  className="relative aspect-[4/3]"
                  pos={p.pos}
                />
                <div className="p-7">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#2AA7A8]">{p.tag}</div>
                  <h3 className={`${display} mt-2 text-2xl font-semibold`}>{p.name}</h3>
                  <p className="mt-2 text-[#F7EFE0]/70">{p.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
            {MENU.map((g) => (
              <div key={g.title}>
                <h3 className={`${display} border-b border-[#F5B82E]/40 pb-3 text-xl font-semibold text-[#F5B82E]`}>
                  {g.title}
                </h3>
                <ul className="mt-5 space-y-3 text-[#F7EFE0]/80">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------- EXPERIENCE --------------------------- */}
      <section id="experience" className="scroll-mt-20 bg-[#F5B82E] py-24 text-[#0F1D20] sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em]">More than a menu</p>
            <h2 className={`${display} text-4xl font-semibold leading-tight tracking-tight sm:text-6xl`}>
              Come hungry. <span className="italic">Stay to play.</span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERIENCES.map((e) => (
              <div
                key={e.title}
                className="rounded-3xl bg-[#0F1D20] p-8 text-[#F7EFE0] transition hover:-translate-y-1"
              >
                <Icon name={e.icon} className="h-11 w-11 text-[#F5B82E]" />
                <h3 className={`${display} mt-8 text-2xl font-semibold`}>{e.title}</h3>
                <p className="mt-3 text-[#F7EFE0]/70">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ GALLERY ----------------------------- */}
      <section id="gallery" className="scroll-mt-20 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#F5B82E]">Gallery</p>
            <h2 className={`${display} text-4xl font-semibold leading-tight tracking-tight sm:text-6xl`}>
              Take a <span className="italic text-[#F5B82E]">look inside.</span>
            </h2>
          </div>

          <div className="grid auto-rows-[190px] grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-4 md:gap-4">
            <div className="group relative col-span-2 row-span-2 overflow-hidden rounded-3xl">
              <Photo
                src={IMG.mural}
                alt="Dining area with a colourful mural and wooden tables"
                sizes="(max-width:768px) 100vw, 50vw"
                className="absolute inset-0"
                pos="object-[30%_60%]"
              />
            </div>
            <div className="group relative row-span-2 overflow-hidden rounded-3xl">
              <Photo
                src={IMG.beakers}
                alt="Cold coffee in EBR beakers"
                sizes="(max-width:768px) 50vw, 25vw"
                className="absolute inset-0"
                pos="object-[50%_60%]"
              />
            </div>
            <div className="group relative row-span-2 overflow-hidden rounded-3xl">
              <Photo
                src={IMG.window}
                alt="Air hockey table by the window"
                sizes="(max-width:768px) 50vw, 25vw"
                className="absolute inset-0"
                pos="object-[50%_70%]"
              />
            </div>
            <div className="group relative overflow-hidden rounded-3xl">
              <Photo src={IMG.pizza} alt="Pizza topped with basil and tomato" sizes="(max-width:768px) 50vw, 25vw" className="absolute inset-0" />
            </div>
            <div className="group relative overflow-hidden rounded-3xl">
              <Photo src={IMG.noodles} alt="Plate of wok-tossed noodles" sizes="(max-width:768px) 50vw, 25vw" className="absolute inset-0" />
            </div>
            <div className="group relative col-span-2 overflow-hidden rounded-3xl">
              <Photo
                src={IMG.wide}
                alt="Café seating with a mural, green wall and air hockey table"
                sizes="(max-width:768px) 100vw, 50vw"
                className="absolute inset-0"
                pos="object-[50%_62%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------- VISIT ------------------------------ */}
      <section id="visit" className="scroll-mt-20 bg-[#F1E6D2] py-24 text-[#1B2A2C] sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#9A4F12]">Visit us</p>
            <h2 className={`${display} text-4xl font-semibold leading-tight tracking-tight sm:text-5xl`}>
              Walk in, or <span className="italic text-[#9A4F12]">book ahead.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-[#1B2A2C]/75">
              Message us on WhatsApp to hold a table, or book through EazyDiner and Swiggy Dineout for walk-in
              dining offers.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#0F1D20] px-8 py-4 text-center text-sm font-semibold text-[#F7EFE0] transition hover:bg-[#9A4F12]"
              >
                Book on WhatsApp
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#1B2A2C]/30 px-8 py-4 text-center text-sm font-semibold transition hover:border-[#1B2A2C] hover:bg-white/50"
              >
                Get directions
              </a>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-2">
              {SERVICES.map(([t, d]) => (
                <div key={t} className="rounded-2xl border border-[#1B2A2C]/15 bg-white/50 p-5">
                  <div className={`${display} text-xl font-semibold`}>{t}</div>
                  <div className="mt-1 text-sm text-[#1B2A2C]/70">{d}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <dl className="space-y-7">
              <div className="border-b border-[#1B2A2C]/15 pb-6">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9A4F12]">Address</dt>
                <dd className={`${display} mt-2 text-xl font-semibold leading-snug sm:text-2xl`}>{CAFE.address}</dd>
              </div>
              <div className="border-b border-[#1B2A2C]/15 pb-6">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9A4F12]">Open daily</dt>
                <dd className={`${display} mt-2 text-2xl font-semibold`}>{CAFE.hours}</dd>
                <dd className="mt-1 text-sm text-[#1B2A2C]/65">Some listings show a 9:00 PM close. Call to confirm.</dd>
              </div>
              <div className="border-b border-[#1B2A2C]/15 pb-6">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9A4F12]">Call or WhatsApp</dt>
                <dd className={`${display} mt-2 text-2xl font-semibold`}>
                  <a href={`tel:+${CAFE.phoneRaw}`} className="transition hover:text-[#9A4F12]">
                    {CAFE.phoneDisplay}
                  </a>
                </dd>
                <dd className="mt-1 text-sm text-[#1B2A2C]/65">
                  Alternate:{" "}
                  <a href={`tel:+${CAFE.altPhoneRaw}`} className="underline underline-offset-4">
                    {CAFE.altPhoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="border-b border-[#1B2A2C]/15 pb-6">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9A4F12]">Email</dt>
                <dd className={`${display} mt-2 text-2xl font-semibold`}>
                  <a href={`mailto:${CAFE.email}`} className="break-all transition hover:text-[#9A4F12]">
                    {CAFE.email}
                  </a>
                </dd>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9A4F12]">Follow us</dt>
                  <dd className="mt-2 flex gap-5 text-lg font-medium">
                    <a
                      href={`https://instagram.com/${CAFE.instagram}`}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4 transition hover:text-[#9A4F12]"
                    >
                      Instagram
                    </a>
                    <a
                      href={`https://facebook.com/${CAFE.facebook}`}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4 transition hover:text-[#9A4F12]"
                    >
                      Facebook
                    </a>
                  </dd>
                  <dd className="mt-1 text-sm text-[#1B2A2C]/65">@{CAFE.instagram}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9A4F12]">We accept</dt>
                  <dd className="mt-2 text-[#1B2A2C]/80">Cash, cards, Google Pay and NFC mobile payments.</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ------------------------------ FOOTER ------------------------------ */}
      <footer className="border-t border-white/10 bg-[#0A1517] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center text-sm text-[#F7EFE0]/60 sm:flex-row sm:text-left">
          <div className={`${display} text-xl font-semibold text-[#F7EFE0]`}>The EBR Café</div>
          <div className="flex flex-wrap justify-center gap-6">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="transition hover:text-[#F5B82E]">
                {n.label}
              </a>
            ))}
          </div>
          <div>&copy; 2026 The EBR Café, Shimla</div>
        </div>
      </footer>

      {/* ------------------------- FLOATING WHATSAPP ------------------------ */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with The EBR Café on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2 rounded-full bg-[#F5B82E] px-5 text-sm font-semibold text-[#0F1D20] shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition hover:bg-[#FFD36B]"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.4-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4Z" />
        </svg>
        <span className="hidden sm:inline">Book a table</span>
      </a>
    </main>
  );
}
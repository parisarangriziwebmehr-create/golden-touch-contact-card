import { createFileRoute } from "@tanstack/react-router";
import necklaceAsset from "@/assets/necklace_gold.jpg.asset.json";
import ringAsset from "@/assets/ring_photo.jpg.asset.json";

// Replace with the workshop's real details.
const BRAND = "گالری طلای آریا";
const PHONE = "+989120000000";
const WHATSAPP = "989120000000";
const INSTAGRAM = "aria.gold";
const ADDRESS = "تهران، بازار بزرگ، پاساژ طلا، طبقه دوم";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${BRAND} | کارت ویزیت دیجیتال` },
      { name: "description", content: "ساخت و فروش عمده و تکی طلا — راه‌های ارتباطی" },
      { property: "og:title", content: BRAND },
      { property: "og:description", content: "ساخت و فروش عمده و تکی طلا" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const icons = {
  whatsapp: (
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z" fill="currentColor" />
  ),
  phone: (
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" fill="currentColor" />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></g>
  ),
  pin: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="9" r="2.5" /></g>
  ),
};

function Icon({ name }: { name: keyof typeof icons }) {
  return <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">{icons[name]}</svg>;
}

const actions = [
  { label: "گفتگو در واتس‌اپ", sub: "پاسخ سریع", href: `https://wa.me/${WHATSAPP}`, icon: "whatsapp" as const, primary: true },
  { label: "تماس مستقیم", sub: PHONE.replace("+98", "0"), href: `tel:${PHONE}`, icon: "phone" as const },
  { label: "اینستاگرام", sub: `@${INSTAGRAM}`, href: `https://instagram.com/${INSTAGRAM}`, icon: "instagram" as const },
];

function Index() {
  return (
    <main dir="rtl" className="gold-bg relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-10 font-body">
      <div
        aria-hidden="true"
        style={{ backgroundImage: `url(${necklaceAsset.url})` }}
        className="necklace-top pointer-events-none absolute inset-x-0 -top-[14vh] z-0 mx-auto h-[68vh] max-h-[640px] min-h-[300px] w-full max-w-md"
      />
      <div className="gold-frame relative z-10 w-full max-w-md p-2">
        <div className="relative border border-gold/30 px-6 py-10 text-center sm:px-10">
          {["top-0 right-0","top-0 left-0","bottom-0 right-0","bottom-0 left-0"].map((p) => (
            <span key={p} className={`absolute ${p} m-1.5 size-3 rotate-45 border border-gold`} />
          ))}
          <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full border border-gold/60">
            <span className="font-display text-4xl text-gold-gradient">آ</span>
          </div>
          <p className="text-[0.7rem] tracking-[0.4em] text-gold/80">GOLD ATELIER</p>
          <h1 className="mt-3 font-display text-3xl text-gold-gradient sm:text-4xl">{BRAND}</h1>

          <div className="relative mt-5">
            <div aria-hidden="true" className="gem-halo pointer-events-none absolute inset-5" />
            <div
              aria-hidden="true"
              style={{ backgroundImage: `url(${ringAsset.url})` }}
              className="hero-gem relative aspect-[16/9] w-full"
            />
          </div>
          <div className="mx-auto my-5 flex items-center justify-center gap-3 text-gold">
            <span className="h-px w-12 bg-linear-to-l from-gold to-transparent" />
            <span className="size-1.5 rotate-45 bg-gold" />
            <span className="h-px w-12 bg-linear-to-r from-gold to-transparent" />
          </div>
          <p className="text-sm leading-7 text-muted-foreground">کارگاه ساخت طلا و جواهر<br />فروش عمده و تکی</p>

          <nav className="mt-9 flex flex-col gap-3">
            {actions.map((a) => (
              <a
                key={a.label}
                href={a.href}
                target={a.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-sm border px-5 py-4 text-right transition-all duration-300 active:scale-[0.98] ${
                  a.primary
                    ? "border-transparent bg-gold-gradient text-primary-foreground shadow-gold"
                    : "border-gold/40 text-foreground hover:border-gold hover:bg-gold/10"
                }`}
              >
                <Icon name={a.icon} />
                <span className="min-w-0">
                  <span className="block font-medium">{a.label}</span>
                  <span dir="ltr" className={`block truncate text-right text-xs ${a.primary ? "opacity-80" : "text-muted-foreground"}`}>{a.sub}</span>
                </span>
                <span className="transition-transform group-hover:-translate-x-1">‹</span>
              </a>
            ))}
          </nav>

          <div className="mt-8 flex items-start justify-center gap-2 text-xs leading-6 text-muted-foreground">
            <span className="mt-0.5 text-gold"><Icon name="pin" /></span>
            <span>{ADDRESS}</span>
          </div>
        </div>
      </div>
    </main>
  );
}

import Image from 'next/image';
import Link from 'next/link';

const title = 'Loki’s Hands | Prebuilt controller';
const description = 'Explore the assembled Loki’s Hands USB controller or build your own with free, MIT-licensed software and firmware.';
const repo = 'https://github.com/jackcanon/lokis-hands';
export const metadata = {
  title, description, alternates: { canonical: '/hands/shop' },
  openGraph: { title, description, url: '/hands/shop', images: ['/hands-controller.webp'] },
};

function offer() {
  const env = process.env;
  if (env.HANDS_SALES !== 'open') return null;
  const url = env.HANDS_CHECKOUT_URL || '';
  const cents = Number(env.HANDS_USD_CENTS);
  const contents = env.HANDS_CONTENTS?.trim();
  const shipping = env.HANDS_SHIPPING?.trim();
  const returns = env.HANDS_RETURNS?.trim();
  const live = /^https:\/\/buy\.stripe\.com\/[a-zA-Z0-9]+$/.test(url);
  const test = /^https:\/\/buy\.stripe\.com\/test_[a-zA-Z0-9]+$/.test(url);
  const production = env.VERCEL_ENV === 'production';
  if (!(production ? live : test)
      || !Number.isSafeInteger(cents) || cents <= 0 || !contents || !shipping || !returns) return null;
  return { url, contents, shipping, returns, price: (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' }) };
}

export default function Store() {
  const item = offer();
  return (
    <main className="mx-auto max-w-6xl px-6 py-10 text-[#17201f] md:py-14">
      <Link href="/hands" className="font-semibold text-[#184b39] underline underline-offset-4">← Loki’s Hands</Link>
      <section className="mt-8 grid gap-9 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <figure>
          <Image priority src="/hands-controller.webp" width={1448} height={1086} sizes="(min-width: 1024px) 560px, 95vw" alt="Concept of the pine-green controller with a copper button and Vitruvian Hand emblem" className="w-full rounded-lg" />
          <figcaption className="mt-3 text-sm">Concept rendering. The final enclosure and ports may change.</figcaption>
        </figure>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#963e21]">Loki’s Lab / Hardware</p>
          <h1 className="my-4 font-serif text-5xl font-bold tracking-tight">Loki’s Hands</h1>
          <h2 className="text-xl font-semibold">Prebuilt USB controller</h2>
          <p className="my-5 leading-relaxed">Skip the wiring and firmware setup. Use one computer to send keyboard and mouse input to another while you hold the physical switch.</p>
          {item ? (
            <>
              <p className="text-3xl font-bold">{item.price} USD</p>
              <dl className="my-5 space-y-3">{[['In the box', item.contents], ['Shipping', item.shipping], ['Returns', item.returns]].map(([label, value]) => (
                <div key={label}><dt className="font-bold">{label}</dt><dd>{value}</dd></div>
              ))}</dl>
              <a className="block rounded bg-[#184b39] p-4 text-center font-semibold text-white" href={item.url}>Continue to Stripe Checkout ↗</a>
            </>
          ) : (
            <div className="border-y border-[#184b39]/30 py-5">
              <p className="font-bold text-[#184b39]">In development · Orders closed</p>
              <p className="mt-2">We’ll post the price, box contents and shipping dates here before the first batch goes on sale.</p>
            </div>
          )}
          <p className="mt-5 text-sm">The software and firmware are free under the <a href={repo + '/blob/main/LICENSE'} className="underline">MIT License</a>. No subscription required.</p>
        </div>
      </section>
      <section className="mt-12 rounded-lg bg-[#12392d] p-8 text-[#ece5d8] md:p-10">
        <h2 className="font-serif text-3xl font-bold">Prefer to build your own?</h2>
        <p className="my-4 max-w-2xl leading-relaxed">Start with the open-source simulator on your Mac. When you’re ready for hardware, the build guide covers the Pico firmware, switch wiring and camera setup.</p>
        <div className="flex flex-wrap gap-6 font-semibold underline underline-offset-4">
          <a href={repo + '/tree/main/simulator'}>Try the simulator ↗</a>
          <a href={repo + '/tree/main/controller'}>Build guide ↗</a>
          <a href={repo + '/blob/main/controller/Amazon.md'}>Parts list ↗</a>
        </div>
      </section>
    </main>
  );
}

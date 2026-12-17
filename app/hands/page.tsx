import Image from 'next/image';
import Link from 'next/link';

const description = 'Loki’s Hands is an open-source prototype controller that lets an AI agent test another computer using keyboard and mouse input.';
export const metadata = {
  title: 'Loki’s Hands | Loki’s Lab', description,
  alternates: { canonical: '/hands' },
  openGraph: { title: 'Loki’s Hands', description, url: '/hands', images: ['/hands.webp'] },
};

export default function Hands() {
  return (
    <main>
      <section className="bg-[#102b21] text-[#ece5d8]">
        <div className="mx-auto grid max-w-7xl items-center md:grid-cols-2">
          <div className="px-6 py-12 lg:px-12">
            <p className="font-mono text-xs uppercase tracking-widest text-[#ffa47c]">Loki’s Hands · Open source · MIT</p>
            <h1 className="my-6 font-serif text-5xl font-bold leading-none tracking-tight lg:text-7xl">Give your AI<br />agents hands.</h1>
            <p className="max-w-md text-lg leading-relaxed">Test software on a second computer with a supervised USB controller. The software and firmware are open source under the MIT License. Try the simulator for free or build your own controller.</p>
            <Link className="mt-8 inline-block rounded bg-[#ece5d8] px-5 py-3 font-semibold text-[#184b39] hover:bg-white" href="/hands/shop">Shop the controller →</Link>
            <a className="ml-4 inline-block py-3 font-semibold underline underline-offset-4" href="https://github.com/jackcanon/lokis-hands">View on GitHub ↗</a>
          </div>
          <Image priority src="/hands.webp" width={1080} height={1080} sizes="(min-width: 768px) 50vw, 100vw" alt="Concept rendering of the pine-green controller beside a robotic hand pressing a key" />
        </div>
      </section>
      <section id="how" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-widest text-[#b74627]">On the test bench</p>
        <h2 className="my-5 font-serif text-4xl font-bold">Did the shortcut actually work?</h2>
        <div className="grid gap-6 text-lg leading-relaxed md:grid-cols-2">
          <p>Imagine testing a live production mixer. The agent sends the mute shortcut through Loki’s Hands. The controller delivers the keystroke over USB, just as a physical keyboard would.</p>
          <p>A camera gives the agent a view of the mixer’s screen. It can check whether the mute indicator changed, then repeat the test after a software update.</p>
        </div>
        <p className="mt-8 border-t border-[#184b39]/30 pt-5 text-sm">The controller is in development. The robotic hand illustrates the idea. The device itself sends electronic input.</p>
        <div className="mt-12 grid gap-8 border-t border-[#184b39]/30 pt-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-bold">Build your own</h2>
            <p className="my-4 leading-relaxed">Start with the local simulator or assemble a controller with a Raspberry Pi, Pico H, Debug Probe, webcam and momentary switch. Hold the switch to enable keyboard and mouse input.</p>
            <div className="flex flex-wrap gap-5 font-semibold text-[#184b39] underline underline-offset-4">
              <a href="https://github.com/jackcanon/lokis-hands/tree/main/controller">Build guide ↗</a>
              <a href="https://github.com/jackcanon/lokis-hands/tree/main/simulator">Try the simulator ↗</a>
            </div>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold">Prefer a prebuilt box?</h2>
            <p className="my-4 leading-relaxed">Skip the wiring and firmware setup with an assembled controller. See the shop for availability. The software is free either way.</p><Link href="/hands/shop" className="font-semibold text-[#184b39] underline underline-offset-4">See the prebuilt controller →</Link>
          </div>
        </div>
        <p className="mt-10 border-t border-[#184b39]/30 pt-5 text-sm leading-relaxed">The software, firmware and build instructions are available under the <a className="underline" href="https://github.com/jackcanon/lokis-hands/blob/main/LICENSE">MIT License</a>. The names, logos and artwork are covered separately by our <a className="underline" href="https://github.com/jackcanon/lokis-hands/blob/main/BRAND.md">brand policy</a>.</p>
        <Link className="mt-6 inline-block font-bold text-[#184b39] underline underline-offset-4" href="/test/results">Explore the agent leaderboard →</Link>
      </section>
    </main>
  );
}

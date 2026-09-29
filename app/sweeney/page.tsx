import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Sweeney",
  description: "A letter.",
  robots: { index: false, follow: false },
};

/* ---------- Letter content ---------- */

const body = [
  "“Gone too soon” — that’s how I described it, kasi parang recently lang we were talking about paano natin ihahandle yung pagalis ng iba. I thought that we would face it together, pero bigla naman naiba yung ihip ng hangin. Ang plano pala ng universe is for us to face it all alone, together.",
  "If there’s anything that can be proven by what happened, it’s that our relationship is being put into the next chapter. Baka sinadya talaga na maghiwa-hiwalay tayo so that yung “kawork” lang will later evolve into “friends.” And di ko man maamin, but how I wish it would last forever. Lagi kong sinasabi sayo na wala akong mapapangako, maybe because that is a protection layer for me not to get hurt pag iniwan nyo na ako. But I think I would gladly sign up for that pain, for I know that it will be worth it in exchange for all the happy memories we will be creating.",
  "Thank you for always having my back. Thank you for that little push that makes me go forward, mapawork man or in life. Ikaw ang una kong “official” lead, and ramdam ko na you always try to protect me as much as you can. Pansin ko yon in every retro, post-mortem, or even sa everyday work lang.",
  "Ngayon ko lang ito sasabihin, pero in my 4 years here, I have always been after the validation of QA. Matuwa lang kayo sa work ko, feeling ko I’ve already done something good. So thank you for considering me as one of your favorite devs. I promise to always be a QA-friendly dev kasi gusto ko na something of you lives in me. Sana hindi iyon mawala sa akin.",
  "Thank you din, Madam, for showing me how to be an empathetic leader. No one told you how to do that, pero nakikita ko kasi kung paano ’yon natural na lumalabas sa’yo. So don’t overthink na hindi ka effective na leader. Kanya-kanya lang talaga ng style, and with that style of yours, napapalabas mo rin yung best in your team.",
  "Ang natutunan ko sa’yo is that we should never disintegrate with our emotions, kasi yung emotions yung nagiging reason kung bakit tayo nagiging human. Thank you, Madam, for making me see all of that.",
  "You know what, sobrang mamimiss kita. I will always remember the time na I was crashing out at 4 AM, and you were the first person I talked to. Salamat dahil gising ka pa noon. Mamimiss ko sobra yung mga free-flowing conversations lang na nangyayari every time na magooffice tayo, pero sana matuloy-tuloy natin yon kahit nasa malayo na ako.",
  "If there is a favor I want to ask, sana i-chat mo lang ako anytime na may maisip ka. When you are in doubt, when you are happy, or when you are sad, chat ka lang, and I’ll do my best to reply as soon as I’m available.",
  "Tutuparin ko yung promise ko sayo to live my life the way we both wanted. I hope to see you on the other side. Just take your time, and know that I am always rooting for you.",
  "Maraming salamat, Madam. I know this letter wouldn’t be enough to express everything that is in my heart.",
];

/* ---------- Small building blocks ---------- */

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[17.5px] leading-[1.75] text-body-text m-0 mb-[16px]">
      {children}
    </p>
  );
}

/* ---------- Page ---------- */

export default function SweeneyPage() {
  return (
    <main className="max-w-[1100px] mx-auto px-[24px] md:px-[40px] pt-[56px] md:pt-[80px] pb-[96px]">
      {/* Home */}
      <Link
        href="/"
        className="inline-block font-mono text-[13px] font-medium text-accent hover:text-ink transition-colors mb-[32px] md:mb-[40px]"
      >
        ← home
      </Link>

      {/* Masthead */}
      <header className="mb-[64px] md:mb-[96px]">
        <div className="font-mono text-[12px] uppercase tracking-[0.22em] text-accent mb-[16px]">
          A letter · sa ate kong No Wings
        </div>
        <h1 className="text-[clamp(36px,7vw,68px)] leading-[1.06] font-bold tracking-[-0.03em] m-0">
          Sa ate kong No Wings, Sweeney
        </h1>
        <div className="mt-[32px] h-px bg-line" />
      </header>

      {/* The letter — photo on top, message below */}
      <section className="mb-[24px] md:mb-[32px]">
        <figure className="m-0 mb-[40px] md:mb-[56px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/sweeney/photo-1.JPG"
            alt="Sweeney and me"
            className="w-full h-auto md:max-h-[600px] md:w-auto mx-auto rounded-[16px] border-[1.5px] border-line block"
          />
        </figure>
        <div className="max-w-[680px] mx-auto">
          {body.map((t, i) => (
            <P key={i}>{t}</P>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="max-w-[680px] mx-auto">
        <p className="text-[17.5px] leading-[1.75] text-ink font-medium m-0">
          All I wanted is for you to be happy.{" "}
          <span className="text-accent">Love you!</span>
        </p>
      </section>
    </main>
  );
}

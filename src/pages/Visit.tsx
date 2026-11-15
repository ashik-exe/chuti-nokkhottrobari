import React from 'react';
import { ArrowUpRight, Car, Clock, Mail, MapPin, Phone, Plane } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { LocationPanel } from '../components/sections/LocationPanel.tsx';
import { SectionHead } from '../components/ui/SectionHead.tsx';
import { Reveal } from '../components/ui/Reveal.tsx';
import { Accordion } from '../components/ui/Accordion.tsx';
import { MagneticButton } from '../components/ui/MagneticButton.tsx';
import { Picture } from '../components/ui/Picture.tsx';

type Props = { onOpenEnquiry: (roomId?: string) => void };

const ICONS = [Plane, Car, MapPin];

export const Visit: React.FC<Props> = ({ onOpenEnquiry }) => {
  const { t, pick } = useLanguage();

  return (
    <div>
      {/* Head */}
      <section className="border-b border-line bg-paper-2/40 pb-12 pt-32 md:pb-16 md:pt-40">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-8">
          <SectionHead
            eyebrow={t.location.eyebrow}
            as="h1"
            title={
              <>
                {t.location.title}
                <span className="italic text-ember">.</span>
              </>
            }
            lede={t.location.lede}
          />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton onClick={() => onOpenEnquiry()} icon={<ArrowUpRight className="h-4 w-4" />}>
              {t.hero.ctaPrimary}
            </MagneticButton>
            <a
              href="tel:+8801772224281"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[0.85rem] font-semibold text-ink transition-colors hover:border-ember/50 hover:text-ember"
            >
              <Phone className="h-4 w-4 text-ember" />
              01772-224281
            </a>
          </div>
        </div>
      </section>

      {/* Map + facts */}
      <section className="mx-auto w-full max-w-[1400px] px-5 py-12 md:px-8 md:py-16">
        <LocationPanel />
      </section>

      {/* Arrival strip */}
      <section className="border-y border-line bg-paper-2/40">
        <div className="mx-auto grid w-full max-w-[1400px] gap-4 px-5 py-14 md:grid-cols-3 md:px-8 md:py-16">
          {[
            {
              icon: ICONS[0],
              title: pick('From the airport', 'বিমানবন্দর থেকে'),
              body: pick(
                '≈ 41 km north on the Dhaka–Mymensingh highway. A car takes about 75–90 minutes outside rush hour.',
                'ঢাকা–ময়মনসিংহ মহাসড়কে উত্তরে প্রায় ৪১ কিমি। যানজট ছাড়া গাড়িতে ৭৫–৯০ মিনিট।',
              ),
            },
            {
              icon: ICONS[1],
              title: pick('From Bhawal', 'ভাবাল থেকে'),
              body: pick(
                'Bhawal National Park is ≈ 10 km away — a 26-minute drive if you are adding a forest stop.',
                'ভাবাল জাতীয় উদ্যান প্রায় ১০ কিমি দূরে — বনের ভ্রমণ যোগ করলে ২৬ মিনিটের পথ।',
              ),
            },
            {
              icon: ICONS[2],
              title: pick('The last turn', 'শেষ মোড়'),
              body: pick(
                'At Rajabari Bazar, turn into the village lane toward Chinashukhania. The gate is about a kilometre in.',
                'রাজাবাড়ী বাজারে চিনাখাসুনিয়ার গ্রামের পথে ঢুকুন। গেট প্রায় এক কিলোমিটার ভেতরে।',
              ),
            },
          ].map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.06}
              className="rounded-2xl border border-line bg-paper p-5"
            >
              <item.icon className="h-4 w-4 text-ember" />
              <h3 className="mt-3 font-display text-[1.05rem] text-ink">{item.title}</h3>
              <p className="mt-1.5 text-[0.82rem] leading-relaxed text-ink-soft">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Address block + hours */}
      <section className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHead
            eyebrow={t.location.addressLabel}
            title={pick('Two addresses, one desk', 'দুটি ঠিকানা, এক ডেস্ক')}
            lede={t.location.address}
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { icon: MapPin, label: t.location.addressLabel, value: t.location.address },
              { icon: MapPin, label: t.location.officeLabel, value: t.location.office },
              { icon: Phone, label: t.location.hotlinesLabel, value: t.location.hotlines },
              { icon: Mail, label: t.location.emailLabel, value: t.location.email },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-line bg-paper-2/50 p-4">
                <p className="flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ink-faint">
                  <item.icon className="h-3 w-3 text-ember" />
                  {item.label}
                </p>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink">{item.value}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-2 text-[0.74rem] text-ink-faint">
            <Clock className="h-3.5 w-3.5 text-ember" />
            {t.footer.hours}
          </p>
        </div>

        <Reveal className="relative overflow-hidden rounded-[1.5rem] border border-line">
          <Picture
            src="/images/resort/serene-resort-pathway.jpg"
            alt={t.location.title}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-full min-h-[320px] w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070a14]/80 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="font-display text-[1.15rem] text-white">{pick('25 bighas of grounds', '২৫ বিঘার প্রাঙ্গণ')}</p>
            <p className="mt-1 text-[0.74rem] leading-relaxed text-white/70">
              {pick(
                'Lakeside gardens and sal forest, kept as they were found.',
                'লেকের ধারে বাগান আর শালবন, যেমন ছিল তেমনই রাখা।',
              )}
            </p>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-paper-2/40">
        <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <SectionHead eyebrow={t.faq.eyebrow} title={t.faq.title} />
          <Accordion items={t.faq.items} />
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-[1400px] px-5 py-16 md:px-8 md:py-20">
        <div className="flex flex-col items-center gap-4 rounded-[1.75rem] border border-line bg-paper-2/50 px-6 py-12 text-center">
          <p className="eyebrow">{t.booking.title}</p>
          <h2 className="display max-w-lg text-[clamp(1.5rem,3.4vw,2.3rem)] text-ink">
            {t.booking.subtitle}
          </h2>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <MagneticButton size="lg" onClick={() => onOpenEnquiry()} icon={<ArrowUpRight className="h-4 w-4" />}>
              {t.booking.submit}
            </MagneticButton>
            <a
              href="tel:+8801772224281"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[0.85rem] font-semibold text-ink transition-colors hover:border-ember/50 hover:text-ember"
            >
              <Phone className="h-4 w-4 text-ember" />
              {t.booking.callNow}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

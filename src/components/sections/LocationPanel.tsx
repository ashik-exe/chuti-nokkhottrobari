import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';

const MAP_QUERY = 'Chuti Nokkhottobari Resort, Rajabari Bazar, Sreepur, Gazipur, Bangladesh';
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=13&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

export const LocationPanel: React.FC<{ showRoute?: boolean }> = ({ showRoute = true }) => {
  const { t } = useLanguage();

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
      {/* Map */}
      <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-paper-2">
        <iframe
          title={t.location.mapTitle}
          src={MAP_EMBED}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[320px] w-full border-0 md:h-[420px] lg:h-full lg:min-h-[440px]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#0a0e1c]/70 to-transparent p-3">
          <span className="pointer-events-auto rounded-full bg-[color:color-mix(in_srgb,var(--paper)_92%,transparent)] px-3 py-1.5 text-[0.62rem] font-semibold text-ink backdrop-blur-md">
            {t.location.mapNote}
          </span>
          <a
            href={MAP_LINK}
            target="_blank"
            rel="noreferrer noopener"
            className="pointer-events-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[0.62rem] font-semibold text-paper transition-colors hover:bg-ember"
          >
            {t.location.directions}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col">
        <div className="grid gap-3 sm:grid-cols-3">
          {t.location.distances.map((d) => (
            <div key={d.label} className="rounded-2xl border border-line bg-paper-2/60 p-3.5">
              <p className="font-display text-[1.1rem] leading-none text-ember">{d.value}</p>
              <p className="mt-1.5 text-[0.68rem] font-semibold leading-snug text-ink">{d.label}</p>
              <p className="mt-0.5 text-[0.62rem] text-ink-faint">{d.note}</p>
            </div>
          ))}
        </div>

        <dl className="mt-5 space-y-3.5 text-[0.8rem]">
          <div>
            <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink-faint">
              {t.location.addressLabel}
            </dt>
            <dd className="mt-1 leading-relaxed text-ink">{t.location.address}</dd>
          </div>
          <div>
            <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink-faint">
              {t.location.officeLabel}
            </dt>
            <dd className="mt-1 leading-relaxed text-ink">{t.location.office}</dd>
          </div>
          <div>
            <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink-faint">
              {t.location.hotlinesLabel}
            </dt>
            <dd className="mt-1 leading-relaxed text-ink">
              {t.location.hotlines}
              <span className="mt-1 block text-[0.74rem] text-ink-soft">{t.location.landline}</span>
              <a
                href={`mailto:${t.location.email}`}
                className="mt-1 block text-[0.78rem] font-semibold text-ember underline decoration-ember/30 underline-offset-4"
              >
                {t.location.email}
              </a>
            </dd>
          </div>
        </dl>

        {showRoute && (
          <div className="mt-6 rounded-2xl border border-dashed border-line p-4">
            <p className="eyebrow mb-3">{t.location.routeTitle}</p>
            <ol className="space-y-2.5">
              {t.location.route.map((step, i) => (
                <li key={step} className="flex gap-3 text-[0.78rem] leading-relaxed text-ink-soft">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line font-mono text-[0.58rem] font-bold text-ember">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
};

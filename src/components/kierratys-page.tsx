"use client";

import { Armchair, ArrowRight, BedDouble, Bike, ExternalLink, Refrigerator, Sofa, Trash2 } from "lucide-react";
import ServicePageLayout from "@/components/ServicePageLayout";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ServiceList } from "@/components/ServiceList";
import { KierratysQuoteForm } from "@/components/kierratys-quote-form";
import { services } from "@/lib/services";
import { recyclingFacilities, recyclingPriceList } from "@/lib/recycling-price-list";
import { useLanguage } from "@/lib/LanguageContext";

const service = services.kierratys;
const sectionClass = "rounded-2xl border border-slate-300 bg-white/30 p-5 shadow-sm sm:p-8";
const icons = { sofa: Sofa, armchair: Armchair, bed: BedDouble, appliance: Refrigerator, bicycle: Bike, waste: Trash2 };

export function KierratysPage() {
  const { t } = useLanguage();
  const steps = [1, 2, 3, 4, 5].map(step => ({
    title: t(`kierratys.step${step}.title`),
    description: t(`kierratys.step${step}.description`),
  }));

  return (
    <ServicePageLayout
      className="recycling-page"
      title={t("services.kierratys.title", service.title)}
      description={t("services.kierratys.description", service.description)}
    >
      <section className={sectionClass} aria-labelledby="recycling-prices-title">
        <h2 id="recycling-prices-title" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {t("services.kierratys.pricingTitle", service.pricingTitle)}
        </h2>
        <p className="mt-3 max-w-3xl text-[14px] leading-[1.75] text-slate-700 sm:text-base">
          {t("services.kierratys.pricingDescription", service.pricingDescription)}
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-testid="recycling-price-list">
          {recyclingPriceList.map(item => {
            const Icon = icons[item.icon];
            return (
              <article key={item.id} className="recycling-price-card flex flex-col gap-3 rounded-2xl border border-slate-300 p-5" data-service={item.id}>
                <Icon aria-hidden="true" className="h-6 w-6 text-[var(--accent)]" />
                <h3 className="min-h-12 text-base font-bold leading-snug">{t(`kierratys.pricelist.${item.id}`)}</h3>
                <p className="mt-auto flex items-baseline gap-2 text-3xl font-bold text-[var(--foreground)]">
                  <span className="text-xs font-medium text-slate-600">{t("kierratys.pricelist.from")}</span>
                  <span data-testid={`recycling-price-${item.id}`}>{item.price} €</span>
                </p>
              </article>
            );
          })}
        </div>
        <p className="mt-4 text-sm font-semibold text-slate-700">{t("kierratys.pricelist.vat")}</p>
        <h3 className="mt-7 text-lg font-bold">{t("kierratys.pricelist.includes")}</h3>
        <div className="mt-3"><ServiceList items={[0, 1, 2, 3].map(i => t(`kierratys.pricelist.included.${i}`))} /></div>
        <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-700">{t("kierratys.pricelist.extras")}</p>
        <p className="mt-4 max-w-4xl text-sm font-semibold leading-7 text-slate-700">{t("kierratys.pricelist.confirmation")}</p>
        <div className="mt-7 border-t border-slate-300 pt-6">
          <h3 className="text-xl font-bold">{t("kierratys.pricelist.cta.title")}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-700">{t("kierratys.pricelist.cta.description")}</p>
          <a href="#quote" className="home-primary mt-4 gap-3" data-testid="recycling-quote-cta">
            {t("kierratys.pricelist.cta.button")}<ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
        <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-700">{t("kierratys.pricelist.area")}</p>
      </section>

      <section className={sectionClass} aria-labelledby="recycling-steps-title">
        <h2 id="recycling-steps-title" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{t("kierratys.how_it_works", "Miten palvelu toimii")}</h2>
        <div className="mt-6"><ProcessSteps steps={steps} /></div>
      </section>

      <section className={sectionClass}>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{t("kierratys.includes_title", "Mitä otamme mukaan")}</h2>
        <div className="mt-6"><ServiceList items={service.includes.map((item, i) => t(`services.kierratys.includes.${i}`, item))} /></div>
        <p className="mt-5 max-w-3xl text-[14px] leading-[1.75] text-slate-700 sm:text-base">
          {t("kierratys.excludes_note", "Ei sisällä vaarallista jätettä, esim. maaleja, kemikaaleja tai akkuja — kysy näistä erikseen.")}
        </p>
      </section>

      <KierratysQuoteForm />

      <section className={sectionClass} aria-labelledby="recycling-facilities-title">
        <h2 id="recycling-facilities-title" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{t("kierratys.receivers.title")}</h2>
        <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-700">{t("kierratys.receivers.intro")}</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {recyclingFacilities.map(facility => (
            <article key={facility.id} className="flex flex-col items-start rounded-2xl border border-slate-300 p-5">
              <h3 className="text-lg font-bold">{t(`kierratys.receivers.${facility.id}.title`)}</h3>
              <p className="mb-4 mt-3 text-sm leading-7 text-slate-700">{t(`kierratys.receivers.${facility.id}.description`)}</p>
              <a href={facility.href} target="_blank" rel="noopener noreferrer" className="recycling-facility-link mt-auto inline-flex min-h-11 items-center gap-2 py-2 text-sm font-bold underline underline-offset-4" data-testid={`recycling-facility-${facility.id}`}>
                {t(`kierratys.receivers.${facility.id}.button`)}<ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />
              </a>
            </article>
          ))}
        </div>
        <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-700">{t("kierratys.receivers.note")}</p>
      </section>
    </ServicePageLayout>
  );
}

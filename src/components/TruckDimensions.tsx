"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function TruckDimensions() {
  const { t } = useLanguage();

  const dimensions = [
    { label: t("truck.length", "Pituus"), value: "3,30 m", icon: "↔" },
    { label: t("truck.width", "Leveys"), value: "1,55 m", icon: "↕" },
    { label: t("truck.height", "Korkeus"), value: "1,90 m", icon: "↨" },
    { label: t("truck.volume", "Tilavuus"), value: "9,71 m³", icon: "□" },
  ];

  return (
    <div className="w-full py-4 px-2 sm:mt-36">
      <p className="text-center text-[11px] text-[#c5c5bd] uppercase tracking-widest mb-2">
        {t("truck.cargo_dimensions", "Tavaratilan mitat")}
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 max-w-md mx-auto">
        {dimensions.map((d) => (
          <div
            key={d.label}
            className="flex flex-col items-center justify-center bg-transparent border border-gray-200/60 rounded-lg py-2 px-1"
          >
            <span className="text-base text-[#f0ede8] mb-0.5">{d.icon}</span>
            <span className="text-sm font-bold text-[#f0ede8]">{d.value}</span>
            <span className="text-[10px] text-[#c5c5bd] mt-0.5">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import { companyInfo } from "@/data/navigation";
import { localizedPath, type Locale } from "@/lib/i18n";
import { TRANSLATIONS } from "@/data/translations";

interface QuickInquiryPopoverProps {
  locale: Locale;
}

/**
 * Native HTML popover="auto" floating quick-inquiry card (zero JS state library).
 * Supports light-dismiss, Escape key, and CSS @starting-style entry transition.
 */
export default function QuickInquiryPopover({ locale }: QuickInquiryPopoverProps) {
  const t = TRANSLATIONS[locale].popover;
  const popoverId = "aegis-quick-inquiry-card";

  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        popoverTargetAction="toggle"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-[#1C1F24] text-white border-2 border-[#F5A800] px-4 py-3 shadow-xl hover:bg-[#2A2F37] transition-colors cursor-pointer"
        aria-haspopup="dialog"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#22A45D] shrink-0" aria-hidden="true" />
        <span className="text-left">
          <span className="block font-mono text-[11px] font-bold tracking-[0.16em] text-[#F5A800] leading-none">
            {t.triggerLabel}
          </span>
          <span className="block font-mono text-[9px] text-[#C2C9D1] tracking-[0.1em] mt-1">
            {t.triggerSub}
          </span>
        </span>
      </button>

      <div id={popoverId} popover="auto" className="quick-inquiry-popover">
        <div className="hazard-stripes h-[4px] w-full" />
        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#B45309] font-bold">
                [ {t.badge} ]
              </div>
              <h2 className="text-base font-black tracking-[-0.02em] mt-1 text-[#1C1F24]">
                {t.title}
              </h2>
            </div>
            <button
              type="button"
              popoverTarget={popoverId}
              popoverTargetAction="hide"
              aria-label={t.closeAria}
              className="w-7 h-7 border border-[#D6DAE0] flex items-center justify-center font-mono text-sm text-[#4A515B] hover:border-[#1C1F24] hover:text-[#1C1F24] cursor-pointer shrink-0"
            >
              &times;
            </button>
          </div>

          <p className="font-mono text-xs text-[#4A515B] leading-relaxed mb-4">
            {t.subtitle}
          </p>

          <div className="space-y-2.5">
            <a
              href={companyInfo.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-between gap-2 bg-[#15803D] text-white px-4 py-3 font-mono text-xs font-bold tracking-[0.08em] hover:bg-[#166534] transition-colors"
            >
              <span>{t.whatsappBtn}</span>
              <span aria-hidden="true">&rarr;</span>
            </a>

            <a
              href={companyInfo.emailHref}
              className="w-full flex items-center justify-between gap-2 bg-[#F5A800] text-[#1C1F24] px-4 py-3 font-mono text-xs font-bold tracking-[0.08em] hover:bg-[#FFC400] transition-colors"
            >
              <span>{t.emailBtn}</span>
              <span aria-hidden="true">&rarr;</span>
            </a>

            <Link
              href={localizedPath(locale, "/contact")}
              className="w-full flex items-center justify-between gap-2 border border-[#1C1F24] bg-white text-[#1C1F24] px-4 py-2.5 font-mono text-xs font-bold tracking-[0.08em] hover:bg-[#F4F5F7] transition-colors"
            >
              <span>{t.rfqBtn}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <p className="font-mono text-[10px] text-[#5C6470] mt-3 pt-3 border-t border-[#D6DAE0]">
            {t.responseNote}
          </p>
        </div>
      </div>
    </>
  );
}

import emblem from "@/assets/logo-emblem-192.webp";

interface BrandLogoProps {
  tone?: "light" | "dark";
  size?: "sm" | "md";
  tagline?: boolean;
}

/** הלוגו של אתגר (שבב + יד רובוטית + עכבר) כמדליון, ושם המותג. tone="dark" = על רקע כהה. */
export const BrandLogo = ({ tone = "dark", size = "md", tagline = true }: BrandLogoProps) => {
  const markSize = size === "sm" ? "h-11 w-11" : "h-12 w-12 md:h-[52px] md:w-[52px]";
  const ink = tone === "dark" ? "text-white" : "text-foreground";
  const sub = tone === "dark" ? "text-white/55" : "text-foreground/50";
  return (
    <span className="flex items-center gap-3 shrink-0" dir="ltr">
      <img
        src={emblem}
        alt=""
        aria-hidden="true"
        width={52}
        height={52}
        className={`${markSize} drop-shadow-[0_4px_14px_rgba(90,140,255,0.35)]`}
      />
      <span className="flex flex-col leading-none text-left">
        <span className={`text-lg md:text-xl font-extrabold tracking-tight ${ink}`}>
          Tech <span className="text-gradient-accent">Therapy</span>
        </span>
        {tagline && (
          <span className={`mt-1 text-[11px] md:text-xs font-medium ${sub}`}>
            אתגר אהרוני · IT ו-AI
          </span>
        )}
      </span>
    </span>
  );
};

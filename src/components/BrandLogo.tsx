import emblem from "@/assets/logo-emblem-192.webp";
import { LogoMark } from "@/components/LogoMark";

interface BrandLogoProps {
  size?: "sm" | "md";
  tagline?: boolean;
  animated?: boolean;
}

/** הלוגו המקורי של אתגר (שבב + יד רובוטית + עכבר), בדיוק כפי שהוא, לצד שם המותג. */
export const BrandLogo = ({ size = "md", tagline = true, animated = false }: BrandLogoProps) => {
  const markSize = size === "sm" ? "h-11 w-11" : "h-12 w-12 md:h-[52px] md:w-[52px]";
  return (
    <span className="flex items-center gap-3 shrink-0" dir="ltr">
      {animated ? (
        <LogoMark className={markSize} />
      ) : (
        <img src={emblem} alt="" aria-hidden="true" width={52} height={52} className={markSize} />
      )}
      <span className="flex flex-col leading-none text-left">
        <span className="text-lg md:text-xl font-extrabold tracking-tight text-foreground">
          Tech <span className="text-accent-text">Therapy</span>
        </span>
        {tagline && (
          <span className="mt-1 text-[11px] md:text-xs font-medium text-muted-foreground">
            אתגר אהרוני · IT ו-AI
          </span>
        )}
      </span>
    </span>
  );
};

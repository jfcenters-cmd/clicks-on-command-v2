import type { Viewport } from "next";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-500.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-700.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "./offer.css";
import { PixelPageViews } from "@/components/start/PixelPageViews";

/** The offer funnel is a light design; the rest of the site is dark. */
export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function OfferLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="offer-root">
      {children}
      <PixelPageViews />
    </div>
  );
}

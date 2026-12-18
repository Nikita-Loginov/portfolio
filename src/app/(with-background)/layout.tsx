"use client";

import { usePathname } from "next/navigation";

import { Header, Footer, ImgsBg, LiquidConfigs, NewYearDecor } from "@/shared";
import { PageBackground } from "@/widgets/page-background";

export default function WithBackgroundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const liquidConfig =
    LiquidConfigs.find((liquidConfig) => liquidConfig.path === pathname) ||
    LiquidConfigs[0];
  const imageConfig =
    ImgsBg.find((imgBgConfig) => imgBgConfig.path === pathname) || ImgsBg[0];

  const pageName = pathname === "/" ? "home" : pathname?.replace("/", "");

  return (
    <div className={`wrapper ${pageName ? `wrapper--${pageName}` : ""}`}>
      <Header />

      <PageBackground config={liquidConfig} imageConfig={imageConfig} />

      <NewYearDecor />

      <main className="main">{children}</main>

      <Footer />
    </div>
  );
}

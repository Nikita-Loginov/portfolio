"use client";

import { Header, Footer, NewYearDecor } from "@/shared";

export default function ErrorsLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div className={`wrapper`}>
      <Header />

      <NewYearDecor />

      <main className="main">{children}</main>

      <Footer />
    </div>
  );
}

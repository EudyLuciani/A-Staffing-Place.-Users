import React from "react";
import Header from "./header";
import Footer from "./footer";

export default function ExternalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="h-28 justify-between px-5">
        <Header />
      </div>
      {children}
      <div className="h-80 justify-between px-5">
        <Footer />
      </div>
    </>
  );
}

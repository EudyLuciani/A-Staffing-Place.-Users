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
      <div className="h-42 justify-between px-5 shadow shadow-gray-700">
        <Header />
      </div>
      {children}
      <div className="h-96 justify-between px-5 footer">
        <Footer />
      </div>
    </>
  );
}

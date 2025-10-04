// src/app/layout.ts

"use client";

import Navbar from "@/../components/Navbar";
import "./globals.css";
import { Provider } from "react-redux";
import { store } from "./store";
import Toast from "../../components/Toast";
import Footer from "../../components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="bg-black">
        <Provider store={store}>
          <Navbar />
          <div className="">{children}</div>
          <Footer />
          <Toast />
        </Provider>
      </body>
    </html>
  );
}

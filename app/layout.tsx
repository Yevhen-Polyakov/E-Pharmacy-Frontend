import type { Metadata } from "next";
import {Inter} from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import TanstackProvider from "./components/TanstackProvider/TanstackProvider";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import css from './layout.module.css'
import AuthProvider from "./components/AuthProvider/AuthProvider";
import ModalManager from "./components/ModalManager/ModalManager";

const geInter = Inter({
  subsets: ["latin",],
  weight: ["400", "500", "600"],
  variable: "--font-family",
  display: "swap",
});

export const metadata: Metadata = {
  title: "E-Pharmacy",
  description: "E-Pharmacy — online pharmacy where you can find medicines, healthcare products, and order them conveniently online.",
  icons:{
    icon: "/favicon.png?v=2"
  }
};

type LayoutProps = {
  children: React.ReactNode;
}

export default function RootLayout({ children,}: LayoutProps) {
  return (
    <html lang="en" className={`${geInter.variable}`}>
      <body>
        <TanstackProvider>
          <AuthProvider>
            <Header/>
            <main className={css.main}>
              {children}
              <ModalManager/>
            </main>
            <Footer/>
            <Toaster/>
          </AuthProvider>
        </TanstackProvider>
      </body>
    </html>
  );
}

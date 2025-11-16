import Footer from "@/components/myui/Footer";
import Header from "@/components/myui/Header";
import { brandName } from "@/constant/constant";
import ReduxProvider from "@/lib/ReduxProvider";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Italiana } from "next/font/google";
import { Slide, ToastContainer } from "react-toastify";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: brandName,
  description: "hamro property home page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      style={{
        scrollbarWidth: "thin",
      }}
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased ${inter.variable} font-sans `}
        style={{
          scrollbarWidth: "none",
        }}
      >
        <ReduxProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ReduxProvider>
        <ToastContainer
          position="top-center"
          theme="dark"
          transition={Slide}
          hideProgressBar
          autoClose={5000}
          pauseOnHover
        />
      </body>
    </html>
  );
}

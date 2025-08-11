import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import "./globals.css";
import ConvexClerkProvider from "@/providers/ConvexClerkProvider";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pulse AI",
  description: "A modern AI fitness assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ConvexClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <Navbar />

          {/* <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#0f172a] via-[#064e3b] to-[#0f172a]"></div> */}
          {/* <div className="fixed inset-0 -z-10 bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900"></div> */}
          {/* <div className="fixed inset-0 -z-10 bg-gradient-to-b from-gray-800 via-gray-900 to-black"></div> */}
          {/* <div className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900"></div> */}
          {/* <div className="fixed inset-0 -z-10 bg-gradient-to-b from-slate-700 via-cyan-900 to-slate-900"></div> */}
          {/* <div className="fixed inset-0 -z-10 bg-gradient-to-b from-amber-200 via-orange-400 to-rose-600"></div> */}
          {/* <div className="fixed inset-0 -z-10 bg-gradient-to-b from-amber-400 via-rose-600 to-red-950"></div> */}
          <div className="fixed inset-0 -z-10 bg-gradient-to-b from-teal-700 via-cyan-800 to-slate-900"></div>

          <main className="pt-24 flex-grow">{children}</main>
          <Footer />
        </body>
      </html>
    </ConvexClerkProvider>
  );
}

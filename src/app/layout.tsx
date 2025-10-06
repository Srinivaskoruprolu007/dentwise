import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import {ClerkProvider} from "@clerk/nextjs";
import type React from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dentwise - AI Dental Assistant",
  description: "AI powered Dental Advice through voice calls 24/7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#00C6AE", // Calm teal-green (trust + freshness)
          colorText: "#E6F8F7", // Soft white-blue for good contrast
          colorTextSecondary: "#94A3B8", // Muted gray-blue for secondary text
          colorBackground: "#0F172A", // Deep navy background
          colorInputBackground: "#1E293B", // Subtle contrast for input fields
          colorInputText: "#E2E8F0", // Clear readable input text
          colorDanger: "#F87171", // Subtle coral red for errors
          colorSuccess: "#34D399", // Gentle green for success
          colorWarning: "#FBBF24", // Balanced yellow for warnings
        },
        layout: {
          logoPlacement: "inside",
          socialButtonsPlacement: "bottom",
          showOptionalFields: true,
          helpPageUrl: "/help",
        },
      }}
    >
      <html lang="en" className="dark">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0F172A] text-[#E6F8F7]`}
        >
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}

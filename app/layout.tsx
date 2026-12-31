import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { connection } from "next/server";
import { Suspense } from "react";
import "./globals.css";

import { ReduxProvider } from "@/components/providers/redux-provider";
import { AuthProvider } from "@/components/providers/auth-provider";
import { Toaster } from "sonner";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chatlify — Make conversations happen.",
  description: "A little more connected, every day.",
};

async function AppProviders({ children }: { children: React.ReactNode }) {
  await connection();

  return (
    <ReduxProvider>
      <AuthProvider>
        {children}

        <Toaster position="top-right" theme="light" richColors closeButton />
      </AuthProvider>
    </ReduxProvider>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} font-sans antialiased`}>
        <Suspense fallback={null}>
          <AppProviders>{children}</AppProviders>
        </Suspense>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { AuthProvider } from "@/context/AuthContext";
import { QueryProvider } from "@/components/QueryProvider";
import { AuthSessionProvider } from "@/components/providers/auth-session-provider";
import MathJaxProvider from "@/components/providers/MathJaxProvider";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/providers/theme-provider";
import TopLoader from "@/components/global/top-loader";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  variable: "--font-bengali",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anushilon.net"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "অনুশীলন — ষষ্ঠ থেকে দ্বাদশ শ্রেণি ও ভর্তি প্রস্তুতি",
    template: "%s | অনুশীলন",
  },
  description:
    "ষষ্ঠ থেকে দ্বাদশ শ্রেণির শিক্ষার্থীদের জন্য অনলাইন পড়াশোনা ও পরীক্ষার প্রস্তুতির নির্ভরযোগ্য প্ল্যাটফর্ম। SSC, HSC এবং বিশ্ববিদ্যালয় ভর্তি পরীক্ষার প্রস্তুতি নিন অনুশীলনের মাধ্যমে।",
  applicationName: "Anushilon",
  openGraph: {
    title: "অনুশীলন (Anushilon) — সফলতার নির্ভরযোগ্য সূত্র",
    description:
      "ষষ্ঠ থেকে দ্বাদশ শ্রেণির শিক্ষার্থীদের জন্য অনলাইন পড়াশোনা ও পরীক্ষার প্রস্তুতির নির্ভরযোগ্য প্ল্যাটফর্ম। SSC, HSC এবং বিশ্ববিদ্যালয় ভর্তি পরীক্ষার প্রস্তুতি নিন অনুশীলনের মাধ্যমে।",
    url: "https://anushilon.net",
    siteName: "অনুশীলন | Anushilon",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "অনুশীলন (Anushilon)",
      },
    ],
  },
  keywords: [
    "অনুশীলন",
    "Anushilon",
    "অনলাইন পড়াশোনা",
    "অনলাইন পরীক্ষা",
    "প্রশ্ন ব্যাংক",
    "MCQ Practice",
    "Class 6",
    "Class 7",
    "Class 8",
    "Class 9",
    "Class 10",
    "Class 11",
    "Class 12",
    "SSC Preparation",
    "HSC Preparation",
    "Admission Preparation",
    "বাংলাদেশ শিক্ষা",
  ],
  twitter: {
    card: "summary_large_image",
    title: "অনুশীলন (Anushilon) — সফলতার নির্ভরযোগ্য সূত্র ",
    description:
      "অনুশীলন (Anushilon) — SSC, HSC and Admission Preparation Platform",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://anushilon.net/#org",
      name: "অনুশীলন",
      alternateName: ["Anushilon"],
      url: "https://anushilon.net",
      logo: "https://anushilon.net/logo.svg",
      sameAs: ["https://www.facebook.com/profile.php?id=61564362088603"],
    },
    {
      "@type": "WebSite",
      "@id": "https://anushilon.net/#site",
      name: "অনুশীলন",
      alternateName: "Anushilon",
      url: "https://anushilon.net",
      inLanguage: "bn",
      publisher: { "@id": "https://anushilon.net/#org" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
        notoSerifBengali.variable
      )}
      suppressHydrationWarning
      suppressContentEditableWarning={true}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col font-bengali">
        <ThemeProvider>
          <AuthProvider>
            <AuthSessionProvider>
              <QueryProvider>
                <MathJaxProvider>
                  <Toaster position="top-center" richColors />
                  <TopLoader />
                  {children}
                </MathJaxProvider>
              </QueryProvider>
            </AuthSessionProvider>
          </AuthProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
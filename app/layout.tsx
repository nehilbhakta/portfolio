import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nehil Bhakta — AI/ML Engineer",
  description:
    "Portfolio of Nehil Bhakta, AI/ML Engineer (Python, LLM/RAG, FastAPI, XGBoost) with 3+ years of experience building machine learning models, LLM and RAG systems, and full-stack AI products. MS IT, Arizona State University, Dec 2026.",
  openGraph: {
    title: "Nehil Bhakta — AI/ML Engineer",
    description:
      "Portfolio of Nehil Bhakta, AI/ML Engineer (Python, LLM/RAG, FastAPI, XGBoost) with 3+ years of experience building machine learning models, LLM and RAG systems, and full-stack AI products. MS IT, Arizona State University, Dec 2026.",
    url: "https://nehilbhakta-portfolio.vercel.app",
    images: [
      {
        url: "https://nehilbhakta-portfolio.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nehil Bhakta — Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nehil Bhakta — AI/ML Engineer",
    description:
      "Portfolio of Nehil Bhakta, AI/ML Engineer (Python, LLM/RAG, FastAPI, XGBoost) with 3+ years of experience building machine learning models, LLM and RAG systems, and full-stack AI products. MS IT, Arizona State University, Dec 2026.",
    images: ["https://nehilbhakta-portfolio.vercel.app/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

import Link from "next/link";
import {
  Sparkles,
  Palette,
  Zap,
  Shield,
  ArrowRight,
  Layers,
  Globe,
  Download,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Navigation ── */}
      <nav className="sticky top-0 z-50 glass border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-[var(--color-text)]">
              AI Poster Generator
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              id="nav-get-started"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary-hover)] transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        {/* Background decorations */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-primary)] opacity-[0.06] rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[var(--color-secondary)] opacity-[0.06] rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-accent)] opacity-[0.03] rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary-subtle)] text-[var(--color-primary)] text-sm font-medium mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            AI-Powered Design Platform
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 animate-fade-in">
            Give me the content.{" "}
            <span className="gradient-text">The AI handles the design.</span>
          </h1>

          <p className="text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: "100ms" }}>
            Create professional posters in seconds. Just describe what you need,
            select your brand, and let AI generate stunning, print-ready designs
            with your exact text and logo.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "200ms" }}>
            <Link
              href="/signup"
              id="hero-create-poster"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[var(--color-primary)] text-white font-semibold text-lg hover:bg-[var(--color-primary-hover)] transition-all duration-200 shadow-lg hover:shadow-xl animate-pulse-glow"
            >
              <Zap className="w-5 h-5" />
              Create Your First Poster
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-[var(--color-border)] text-[var(--color-text)] font-medium text-lg hover:bg-[var(--color-bg-subtle)] transition-all duration-200"
            >
              See How It Works
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-20 bg-[var(--color-bg-subtle)]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">
            How It Works
          </h2>
          <p className="text-[var(--color-text-secondary)] text-center mb-16 max-w-xl mx-auto">
            Three simple steps from idea to professional poster.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Describe Your Poster",
                description:
                  "Write what you need in plain English or Telugu. The AI understands purpose, audience, and visual direction automatically.",
                icon: <Sparkles className="w-6 h-6" />,
              },
              {
                step: "02",
                title: "Select Your Brand",
                description:
                  "Choose from your saved brands. Logo, colors, and style are applied automatically — no re-uploading needed.",
                icon: <Palette className="w-6 h-6" />,
              },
              {
                step: "03",
                title: "Download & Share",
                description:
                  "Get a professional, print-ready poster with exact text, proper typography, and your brand identity in seconds.",
                icon: <Download className="w-6 h-6" />,
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:shadow-lg transition-all duration-300 group"
              >
                <span className="absolute top-6 right-6 text-5xl font-black text-[var(--color-bg-muted)] group-hover:text-[var(--color-primary-subtle)] transition-colors">
                  {item.step}
                </span>
                <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-subtle)] text-[var(--color-primary)] flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">
            Why AI Poster Generator?
          </h2>
          <p className="text-[var(--color-text-secondary)] text-center mb-16 max-w-xl mx-auto">
            Built for speed, quality, and brand consistency.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Sparkles className="w-5 h-5" />,
                title: "AI Creative Director",
                description:
                  "AI analyzes your content and determines purpose, audience, colors, typography, layout, and visual direction.",
              },
              {
                icon: <Shield className="w-5 h-5" />,
                title: "Pixel-Perfect Text",
                description:
                  "All text, numbers, dates, prices, and CTAs are rendered deterministically — never garbled by image AI.",
              },
              {
                icon: <Palette className="w-5 h-5" />,
                title: "Brand Consistency",
                description:
                  "Save your brand profile once. Logo, colors, and fonts are applied automatically to every poster.",
              },
              {
                icon: <Layers className="w-5 h-5" />,
                title: "Multiple Variations",
                description:
                  "Generate 3-5 genuinely different design directions. Not just color swaps — different layouts and compositions.",
              },
              {
                icon: <Globe className="w-5 h-5" />,
                title: "Multilingual",
                description:
                  "Full support for English and Telugu text with proper font rendering and typography.",
              },
              {
                icon: <Zap className="w-5 h-5" />,
                title: "Instant Generation",
                description:
                  "From description to downloadable poster in seconds. Perfect for urgent promotions and flash sales.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--color-primary-subtle)] text-[var(--color-primary)] flex items-center justify-center mb-4 group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="py-20 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to create your first poster?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Set up your brand in 2 minutes. Generate unlimited posters with AI.
          </p>
          <Link
            href="/signup"
            id="cta-get-started"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-[var(--color-primary)] font-semibold text-lg hover:bg-white/90 transition-all duration-200 shadow-lg"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 border-t border-[var(--color-border)]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-sm">AI Poster Generator</span>
          </div>
          <p className="text-sm text-[var(--color-text-muted)]">
            &copy; {new Date().getFullYear()} AI Poster Generator. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

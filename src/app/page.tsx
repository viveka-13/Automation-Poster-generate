import Link from "next/link";
import {
  Sparkles,
  Palette,
  Zap,
  ArrowRight,
  Download,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
      }}
    >
      {/* ── Navigation ── */}
      <nav
        className="glass"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          width: "100%",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1200,
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: 24,
            paddingRight: 24,
            boxSizing: "border-box",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]"
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Sparkles style={{ width: 16, height: 16, color: "white" }} />
            </div>
            <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>
              AI Poster Generator
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Link
              href="/login"
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "var(--color-text-secondary)",
                textDecoration: "none",
              }}
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              id="nav-get-started"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 14px",
                borderRadius: 8,
                backgroundColor: "var(--color-primary)",
                color: "white",
                fontSize: 13,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Get Started
              <ArrowRight style={{ width: 14, height: 14 }} />
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          paddingTop: 100,
          paddingBottom: 80,
          width: "100%",
        }}
      >
        {/* Background decorations */}
        <div style={{ position: "absolute", inset: 0, zIndex: -1 }}>
          <div
            style={{
              position: "absolute",
              top: "25%",
              left: "25%",
              width: 320,
              height: 320,
              backgroundColor: "var(--color-primary)",
              opacity: 0.05,
              borderRadius: "50%",
              filter: "blur(80px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "25%",
              right: "25%",
              width: 320,
              height: 320,
              backgroundColor: "var(--color-secondary)",
              opacity: 0.05,
              borderRadius: "50%",
              filter: "blur(80px)",
            }}
          />
        </div>

        <div
          style={{
            width: "100%",
            maxWidth: 1200,
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: 24,
            paddingRight: 24,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div
            className="animate-fade-in"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 12px",
              borderRadius: 9999,
              backgroundColor: "var(--color-primary-subtle)",
              color: "var(--color-primary)",
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 32,
            }}
          >
            <Sparkles style={{ width: 14, height: 14 }} />
            AI-Powered Design Platform
          </div>

          <h1
            className="animate-fade-in"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              marginBottom: 24,
              maxWidth: 900,
              marginLeft: "auto",
              marginRight: "auto",
              textAlign: "center",
            }}
          >
            Give me the content.{" "}
            <span className="gradient-text">The AI handles the design.</span>
          </h1>

          <p
            className="animate-fade-in"
            style={{
              fontSize: "clamp(0.95rem, 1.5vw, 1.125rem)",
              color: "var(--color-text-secondary)",
              maxWidth: 600,
              marginLeft: "auto",
              marginRight: "auto",
              marginBottom: 40,
              lineHeight: 1.6,
              textAlign: "center",
            }}
          >
            Create professional posters in seconds with your exact content and brand.
          </p>

          <div
            className="animate-fade-in"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
            }}
          >
            <Link
              href="/signup"
              id="hero-create-poster"
              className="animate-pulse-glow"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: "12px 24px",
                borderRadius: 8,
                backgroundColor: "var(--color-primary)",
                color: "white",
                fontWeight: 600,
                fontSize: 14,
                textDecoration: "none",
                boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
              }}
            >
              <Zap style={{ width: 16, height: 16 }} />
              Create Your First Poster
            </Link>
            <Link
              href="#how-it-works"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: "12px 24px",
                borderRadius: 8,
                border: "1px solid var(--color-border)",
                color: "var(--color-text)",
                fontWeight: 600,
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              See How It Works
              <ArrowRight style={{ width: 16, height: 16 }} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section
        id="how-it-works"
        style={{
          paddingTop: 80,
          paddingBottom: 80,
          width: "100%",
          backgroundColor: "var(--color-bg-subtle)",
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1200,
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: 24,
            paddingRight: 24,
            boxSizing: "border-box",
          }}
        >
          {/* Section Header — centered */}
          <div
            style={{
              textAlign: "center",
              marginBottom: 56,
            }}
          >
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3vw, 1.875rem)",
                fontWeight: 700,
                letterSpacing: "-0.01em",
                marginBottom: 12,
                textAlign: "center",
              }}
            >
              How It Works
            </h2>
            <p
              style={{
                color: "var(--color-text-secondary)",
                fontSize: 14,
                textAlign: "center",
                maxWidth: 500,
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              Three simple steps from idea to professional poster.
            </p>
          </div>

          {/* Cards Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
              width: "100%",
            }}
          >
            {[
              {
                step: "01",
                title: "Describe Your Poster",
                description: "Describe your idea. AI handles the design.",
                icon: <Sparkles style={{ width: 20, height: 20 }} />,
              },
              {
                step: "02",
                title: "Select Your Brand",
                description: "Pick your brand. Your logo and style apply automatically.",
                icon: <Palette style={{ width: 20, height: 20 }} />,
              },
              {
                step: "03",
                title: "Download & Share",
                description: "Download a polished, print-ready poster in seconds.",
                icon: <Download style={{ width: 20, height: 20 }} />,
              },
            ].map((item) => (
              <div
                key={item.step}
                style={{
                  position: "relative",
                  padding: "28px 28px",
                  borderRadius: 12,
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  transition: "all 0.3s ease",
                }}
                className="group hover:border-[var(--color-primary)] hover:shadow-md"
              >
                <span
                  style={{
                    position: "absolute",
                    top: 24,
                    right: 24,
                    fontSize: 40,
                    fontWeight: 900,
                    color: "var(--color-bg-muted)",
                    transition: "color 0.3s",
                  }}
                  className="group-hover:text-[var(--color-primary-subtle)]"
                >
                  {item.step}
                </span>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 8,
                    backgroundColor: "var(--color-primary-subtle)",
                    color: "var(--color-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                  }}
                >
                  {item.icon}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--color-text-secondary)",
                    lineHeight: 1.6,
                  }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section
        className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]"
        style={{
          paddingTop: 72,
          paddingBottom: 72,
          width: "100%",
          marginTop: 0,
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1200,
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: 24,
            paddingRight: 24,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(1.5rem, 3vw, 1.875rem)",
              fontWeight: 700,
              color: "white",
              marginBottom: 12,
              textAlign: "center",
            }}
          >
            Ready to create your first poster?
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: 15,
              marginBottom: 32,
              textAlign: "center",
            }}
          >
            Set up your brand in 2 minutes. Generate unlimited posters with AI.
          </p>
          <Link
            href="/signup"
            id="cta-get-started"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "12px 24px",
              borderRadius: 8,
              backgroundColor: "white",
              color: "var(--color-primary)",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            Get Started Free
            <ArrowRight style={{ width: 16, height: 16 }} />
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        style={{
          paddingTop: 24,
          paddingBottom: 24,
          borderTop: "1px solid var(--color-border)",
          width: "100%",
          marginTop: "auto",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1200,
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: 24,
            paddingRight: 24,
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]"
              style={{
                width: 26,
                height: 26,
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Sparkles style={{ width: 14, height: 14, color: "white" }} />
            </div>
            <span style={{ fontWeight: 700, fontSize: 13 }}>AI Poster Generator</span>
          </div>
          <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
            &copy; {new Date().getFullYear()} AI Poster Generator. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

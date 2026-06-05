"use client";
import Link from "next/link";

const ByListLogo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
    <rect width="32" height="32" rx="10" fill="#2563EB" />
    <rect x="8" y="10" width="16" height="2.5" rx="1.25" fill="white" />
    <rect x="8" y="15" width="12" height="2.5" rx="1.25" fill="white" />
    <rect x="8" y="20" width="9"  height="2.5" rx="1.25" fill="white" />
  </svg>
);

const Header = () => {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(240,246,255,0.88)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid #DBEAFE",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            textDecoration: "none",
          }}
        >
          <ByListLogo />
          <span
            className="nunito"
            style={{ fontWeight: 900, fontSize: "1.2rem", color: "#1E3A6E" }}
          >
            ByList
          </span>
        </Link>

        <p
          className="nunito"
          style={{ fontSize: "0.75rem", fontWeight: 700, color: "#60A5FA", letterSpacing: "0.1em", textTransform: "uppercase" }}
        >
          Lista de compras
        </p>
      </div>
    </header>
  );
};

export default Header;

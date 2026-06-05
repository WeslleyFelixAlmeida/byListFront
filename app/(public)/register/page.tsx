"use client";

import Image from "next/image";
import { useState } from "react";
import showImg from "@/public/images/show.png";
import hideImg from "@/public/images/hide.png";
import Link from "next/link";

const ByListLogo = () => (
  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden>
    <rect width="32" height="32" rx="10" fill="#2563EB" />
    <rect x="8" y="10" width="16" height="2.5" rx="1.25" fill="white" />
    <rect x="8" y="15" width="12" height="2.5" rx="1.25" fill="white" />
    <rect x="8" y="20" width="9"  height="2.5" rx="1.25" fill="white" />
  </svg>
);

const Register = () => {
  const [showPassword,        setShowPassword]        = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  const passwordHideSrc        = showPassword        ? showImg : hideImg;
  const confirmPasswordHideSrc = showConfirmPassword ? showImg : hideImg;

  return (
    <section
      style={{
        minHeight: "calc(100vh - 120px)",
        background: "#F0F6FF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "56px 16px 40px",
      }}
    >
      {/* Blobs */}
      <div className="bl-blob" style={{ width: 360, height: 360, background: "#93C5FD", top: -100, right: -100 }} />
      <div className="bl-blob bl-blob-2" style={{ width: 280, height: 280, background: "#BFDBFE", bottom: -80, left: -80 }} />

      {/* Decorativo — passos */}
      <div
        className="hidden lg:flex"
        style={{
          flexDirection: "column",
          gap: 14,
          position: "absolute",
          right: 48,
          top: "50%",
          transform: "translateY(-50%)",
          opacity: 0.6,
        }}
        aria-hidden
      >
        {[
          { num: "01", text: "Crie sua conta"    },
          { num: "02", text: "Monte sua lista"   },
          { num: "03", text: "Vá às compras"     },
        ].map((step) => (
          <div
            key={step.num}
            className="bl-card"
            style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 20px", minWidth: 200 }}
          >
            <span className="nunito" style={{ fontWeight: 900, fontSize: "1.6rem", color: "#DBEAFE", lineHeight: 1 }}>
              {step.num}
            </span>
            <span className="nunito" style={{ fontWeight: 700, fontSize: "0.88rem", color: "#1E3A6E" }}>
              {step.text}
            </span>
          </div>
        ))}
      </div>

      {/* Back link */}
      <Link
        href="/"
        style={{
          position: "absolute",
          top: 20,
          left: 24,
          display: "flex",
          alignItems: "center",
          gap: 6,
          color: "#2563EB",
          fontFamily: "'Nunito', sans-serif",
          fontWeight: 700,
          fontSize: "0.88rem",
          textDecoration: "none",
          zIndex: 20,
        }}
      >
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" aria-hidden>
          <path d="M19 12H5M5 12l7 7M5 12l7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Voltar
      </Link>

      {/* Card */}
      <div
        className="bl-card bl-card-enter"
        style={{
          width: "100%",
          maxWidth: 420,
          padding: "40px 36px 36px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, marginBottom: 24 }}>
          <ByListLogo />
          <h1 className="nunito" style={{ fontWeight: 900, fontSize: "1.8rem", color: "#1E3A6E", margin: 0 }}>
            ByList
          </h1>
          <p className="nunito" style={{ fontWeight: 700, fontSize: "0.7rem", color: "#60A5FA", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Lista de compras
          </p>
        </div>

        <div style={{ alignSelf: "flex-start", marginBottom: 20 }}>
          <p className="nunito" style={{ fontWeight: 900, fontSize: "1.15rem", color: "#1E3A6E" }}>
            Criar conta
          </p>
          <p style={{ fontSize: "0.82rem", color: "#6B84AC", marginTop: 2 }}>
            Preencha os campos para se cadastrar
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ width: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Usuário */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label htmlFor="username" className="nunito" style={{ fontWeight: 700, fontSize: "0.85rem", color: "#1E3A6E" }}>
              Usuário
            </label>
            <input
              id="username"
              type="text"
              name="username"
              placeholder="Escolha um nome de usuário"
              maxLength={225}
              className="bl-input"
            />
          </div>

          {/* E-mail */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label htmlFor="email" className="nunito" style={{ fontWeight: 700, fontSize: "0.85rem", color: "#1E3A6E" }}>
              E-mail
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="seu@email.com"
              maxLength={225}
              className="bl-input"
            />
          </div>

          {/* Senha */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label htmlFor="password" className="nunito" style={{ fontWeight: 700, fontSize: "0.85rem", color: "#1E3A6E" }}>
              Senha
            </label>
            <div style={{ position: "relative" }}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Mínimo 6 caracteres"
                maxLength={225}
                className="bl-input"
                style={{ paddingRight: 48 }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", opacity: 0.6, cursor: "pointer", background: "none", border: "none", padding: 0 }}
                aria-label="Mostrar/esconder senha"
              >
                <Image src={passwordHideSrc} alt="Toggle senha" width={20} height={20} />
              </button>
            </div>
          </div>

          {/* Confirmar senha */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label htmlFor="passwordConfirm" className="nunito" style={{ fontWeight: 700, fontSize: "0.85rem", color: "#1E3A6E" }}>
              Confirmar senha
            </label>
            <div style={{ position: "relative" }}>
              <input
                id="passwordConfirm"
                type={showConfirmPassword ? "text" : "password"}
                name="passwordConfirm"
                placeholder="Repita a senha escolhida"
                maxLength={225}
                className="bl-input"
                style={{ paddingRight: 48 }}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", opacity: 0.6, cursor: "pointer", background: "none", border: "none", padding: 0 }}
                aria-label="Mostrar/esconder confirmação"
              >
                <Image src={confirmPasswordHideSrc} alt="Toggle confirmar senha" width={20} height={20} />
              </button>
            </div>
          </div>

          {/* Submit */}
          <button type="submit" className="bl-btn-primary" style={{ width: "100%", padding: "12px", fontSize: "1rem", marginTop: 6 }}>
            Criar conta
          </button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ flex: 1, height: 1, background: "#DBEAFE" }} />
            <span className="nunito" style={{ fontWeight: 700, fontSize: "0.78rem", color: "#93C5FD" }}>ou</span>
            <div style={{ flex: 1, height: 1, background: "#DBEAFE" }} />
          </div>

          <p className="nunito" style={{ textAlign: "center", fontSize: "0.9rem", color: "#3B5998", fontWeight: 600 }}>
            Já possui uma conta?{" "}
            <Link href="/login" style={{ color: "#2563EB", fontWeight: 900, textDecoration: "none" }}>
              Entrar
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Register;

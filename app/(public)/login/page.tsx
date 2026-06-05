"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import showImg from "@/public/images/show.png";
import hideImg from "@/public/images/hide.png";
import Link from "next/link";
import { NEXT_API_URL } from "@/utils/apiURL";
import { useRouter, useSearchParams } from "next/navigation";
import { z, ZodError } from "zod";
import { VscLoading } from "react-icons/vsc";

const ByListLogo = () => (
  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden>
    <rect width="32" height="32" rx="10" fill="#2563EB" />
    <rect x="8" y="10" width="16" height="2.5" rx="1.25" fill="white" />
    <rect x="8" y="15" width="12" height="2.5" rx="1.25" fill="white" />
    <rect x="8" y="20" width="9"  height="2.5" rx="1.25" fill="white" />
  </svg>
);

const Login = () => {
  const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(6),
  });

  const [showPassword, setShowPassword]               = useState<boolean>(false);
  const [errorMessage, setErrorMessage]               = useState<boolean>(false);
  const [alertMessageWrongData, setAlertMessageWrongData] = useState<boolean>(false);
  const [deleteAccountMessage, setDeleteAccountMessage]   = useState<boolean>(false);

  const router       = useRouter();
  const searchParams = useSearchParams();
  const hasHandledDeleteMessage = useRef(false);

  const passwordHideSrc = showPassword ? showImg : hideImg;

  const [email,    setEmail]    = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isLoading, setIsloading] = useState<boolean>(false);

  function handleFormInputs(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.name === "email")    setEmail(e.target.value);
    if (e.target.name === "password") setPassword(e.target.value);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      loginSchema.parse({ email, password });
      auth({ email, password });
    } catch (error: any) {
      if (error instanceof ZodError) return setAlertMessageWrongData(true);
      setErrorMessage(true);
    }
  }

  const auth = async (data: { email: string; password: string }) => {
    setIsloading(true);
    const request = await fetch(`${NEXT_API_URL}/user/login`, {
      method: "POST",
      credentials: "include",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    });
    if (!request.ok) {
      setIsloading(false);
      return setErrorMessage(true);
    }
    router.push("/profile");
  };

  useEffect(() => {
    const deleteAccount = searchParams.get("deleteAccount");
    if (deleteAccount === "true" && !hasHandledDeleteMessage.current) {
      hasHandledDeleteMessage.current = true;
      setDeleteAccountMessage(true);
      router.replace("/login");
      setTimeout(() => setDeleteAccountMessage(false), 3000);
    }
  }, [searchParams, router]);

  useEffect(() => {
    if (errorMessage) {
      setIsloading(false);
      setTimeout(() => setErrorMessage(false), 3000);
    }
    if (alertMessageWrongData) {
      setIsloading(false);
      setTimeout(() => setAlertMessageWrongData(false), 3000);
    }
  }, [errorMessage, alertMessageWrongData]);

  const hasAlert = errorMessage || alertMessageWrongData;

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
        padding: "40px 16px",
      }}
    >
      {/* Blobs */}
      <div className="bl-blob" style={{ width: 380, height: 380, background: "#93C5FD", top: -100, left: -120 }} />
      <div className="bl-blob bl-blob-2" style={{ width: 300, height: 300, background: "#BFDBFE", bottom: -80, right: -80 }} />

      {/* Decorativo lateral */}
      <div
        className="hidden lg:flex"
        style={{
          flexDirection: "column",
          gap: 12,
          position: "absolute",
          left: 48,
          top: "50%",
          transform: "translateY(-50%)",
          opacity: 0.6,
        }}
        aria-hidden
      >
        {[
          { emoji: "🥚", label: "Ovos",     qty: 12 },
          { emoji: "🍝", label: "Macarrão", qty: 3  },
          { emoji: "🥛", label: "Leite",    qty: 2  },
        ].map((item) => (
          <div
            key={item.label}
            className="bl-card"
            style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", minWidth: 190 }}
          >
            <span style={{ fontSize: 20 }}>{item.emoji}</span>
            <span className="nunito" style={{ fontWeight: 700, fontSize: "0.88rem", color: "#1E3A6E", flex: 1 }}>
              {item.label}
            </span>
            <span
              className="nunito"
              style={{ fontWeight: 800, fontSize: "0.78rem", color: "#fff", background: "#2563EB", borderRadius: 8, padding: "2px 10px" }}
            >
              {item.qty}
            </span>
          </div>
        ))}
      </div>

      {/* Toast: conta deletada */}
      {deleteAccountMessage && (
        <div
          className="bl-toast nunito"
          style={{
            position: "absolute",
            top: 24,
            zIndex: 50,
            background: "#22C55E",
            color: "#fff",
            fontWeight: 700,
            fontSize: "0.9rem",
            borderRadius: 16,
            padding: "12px 24px",
            boxShadow: "0 4px 20px rgba(34,197,94,0.3)",
          }}
        >
          ✓ Conta deletada com sucesso!
        </div>
      )}

      {/* Card */}
      <div
        className="bl-card bl-card-enter"
        style={{
          width: "100%",
          maxWidth: 400,
          padding: "40px 36px 36px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, marginBottom: 28 }}>
          <ByListLogo />
          <h1 className="nunito" style={{ fontWeight: 900, fontSize: "1.8rem", color: "#1E3A6E", margin: 0 }}>
            ByList
          </h1>
          <p className="nunito" style={{ fontWeight: 700, fontSize: "0.7rem", color: "#60A5FA", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Lista de compras
          </p>
        </div>

        <p className="nunito" style={{ fontWeight: 900, fontSize: "1.15rem", color: "#1E3A6E", alignSelf: "flex-start", marginBottom: 20 }}>
          Entrar na conta
        </p>

        <form onSubmit={handleSubmit} style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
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
              onChange={handleFormInputs}
              value={email}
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
                onChange={handleFormInputs}
                value={password}
                className="bl-input"
                style={{ paddingRight: 48 }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  opacity: 0.6,
                  cursor: "pointer",
                  background: "none",
                  border: "none",
                  padding: 0,
                }}
                aria-label="Mostrar/esconder senha"
              >
                <Image src={passwordHideSrc} alt="Toggle senha" width={20} height={20} />
              </button>
            </div>
          </div>

          {/* Esqueceu senha */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: -6 }}>
            <Link href="#" className="nunito" style={{ fontWeight: 700, fontSize: "0.8rem", color: "#2563EB", textDecoration: "none" }}>
              Esqueceu sua senha?
            </Link>
          </div>

          {/* Submit / Loading */}
          {!isLoading ? (
            <button type="submit" className="bl-btn-primary" style={{ width: "100%", padding: "12px", fontSize: "1rem", marginTop: 4 }}>
              Entrar
            </button>
          ) : (
            <div
              className="nunito"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                padding: "12px",
                marginTop: 4,
                borderRadius: 12,
                background: "#DBEAFE",
                color: "#2563EB",
                fontWeight: 700,
              }}
            >
              <span>Aguarde</span>
              <VscLoading className="bl-spin" style={{ fontSize: "1.4rem" }} />
            </div>
          )}

          {/* Alertas */}
          {hasAlert && (
            <div
              className="bl-toast nunito"
              style={{
                background: errorMessage ? "#EF4444" : "#D97706",
                color: "#fff",
                fontWeight: 700,
                fontSize: "0.88rem",
                borderRadius: 12,
                padding: "10px 16px",
                textAlign: "center",
              }}
            >
              {errorMessage && "E-mail ou senha incorretos, verifique e tente novamente."}
              {alertMessageWrongData && "Há campos vazios ou dados inválidos."}
            </div>
          )}

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ flex: 1, height: 1, background: "#DBEAFE" }} />
            <span className="nunito" style={{ fontWeight: 700, fontSize: "0.78rem", color: "#93C5FD" }}>ou</span>
            <div style={{ flex: 1, height: 1, background: "#DBEAFE" }} />
          </div>

          {/* Criar conta */}
          <p className="nunito" style={{ textAlign: "center", fontSize: "0.9rem", color: "#3B5998", fontWeight: 600 }}>
            Não possui conta?{" "}
            <Link href="/register" style={{ color: "#2563EB", fontWeight: 900, textDecoration: "none" }}>
              Criar conta
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Login;

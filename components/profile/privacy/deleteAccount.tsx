"use client";
import { useState } from "react";
import showImg from "@/public/images/show.png";
import hideImg from "@/public/images/hide.png";
import Image from "next/image";
import { z, ZodError } from "zod";
import { NEXT_API_URL } from "@/utils/apiURL";
import { useRouter } from "next/navigation";
import QuestionBox from "../questionBox";
import Loading from "@/components/loading";

type DeleteAccountProps = {
  setDeleteAccount: Function;
  setError: Function;
};

const DeleteAccount = (props: DeleteAccountProps) => {
  const [isLoading,       setIsLoading]       = useState<boolean>(false);
  const [showQuestionBox, setShowQuestionBox] = useState<boolean>(false);
  const [password,        setPassword]        = useState<string>("");
  const [showPassword,    setShowPassword]    = useState<boolean>(false);

  const passwordHideSrc = showPassword ? showImg : hideImg;
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.id === "password") setPassword(e.target.value);
  };

  const deleteAcc = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${NEXT_API_URL}/user/delete`, {
        method: "DELETE", credentials: "include",
        body: JSON.stringify({ password }),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) return props.setError(true);
      router.push("/login?deleteAccount=true");
    } catch { props.setError(true); }
    finally { setIsLoading(false); }
  };

  const checkInput = () => {
    try {
      z.string().min(5).parse(password);
      setShowQuestionBox(true);
    } catch {}
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative" }}>
      {showQuestionBox && (
        <QuestionBox action={deleteAcc} setQuestionBox={setShowQuestionBox} type="formsChangeUserData" />
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 className="nunito" style={{ fontWeight: 800, fontSize: "1rem", color: "#EF4444", margin: 0 }}>
          Confirmar exclusão
        </h2>
        <button
          className="bl-btn-danger"
          style={{ width: 36, height: 36, padding: 0, borderRadius: 10, fontSize: "0.85rem" }}
          disabled={isLoading}
          onClick={() => props.setDeleteAccount(false)}
        >
          ✕
        </button>
      </div>

      {!isLoading && (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label htmlFor="password" className="nunito" style={{ fontWeight: 700, fontSize: "0.85rem", color: "#EF4444" }}>
              Digite sua senha para confirmar:
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="bl-input"
                style={{ borderColor: "#FCA5A5", paddingRight: 48 }}
                placeholder="Sua senha"
                maxLength={225}
                onChange={handleChange}
                value={password}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", opacity: 0.6, background: "none", border: "none", cursor: "pointer" }}>
                <Image src={passwordHideSrc} alt="Toggle senha" width={20} height={20} />
              </button>
            </div>
            {password.length < 1 && (
              <div style={{
                background: "#FEF3C7", border: "1px solid #D97706", borderRadius: 10,
                padding: "8px 12px", fontSize: "0.82rem", color: "#92400E",
                fontFamily: "'Nunito',sans-serif", fontWeight: 700,
              }}>
                A senha deve ser informada para concluir a ação!
              </div>
            )}
          </div>

          <button
            className="bl-btn-danger"
            style={{ padding: "10px", width: "100%" }}
            onClick={checkInput}
          >
            Deletar minha conta
          </button>
        </>
      )}

      {isLoading && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <p className="nunito" style={{ fontWeight: 700, color: "#1E3A6E" }}>Aguarde...</p>
          <Loading width="w-10" height="h-10" size="text-2xl" />
        </div>
      )}
    </div>
  );
};

export default DeleteAccount;

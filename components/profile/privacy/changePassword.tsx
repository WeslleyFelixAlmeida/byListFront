import { useState } from "react";
import { z, ZodError } from "zod";
import { NEXT_API_URL } from "@/utils/apiURL";
import Image from "next/image";
import showImg from "@/public/images/show.png";
import hideImg from "@/public/images/hide.png";
import Loading from "@/components/loading";
import QuestionBox from "../questionBox";

type ChangePasswordProps = {
  setChangePassword: Function;
  setError: Function;
  setSucessMessage: Function;
};

const ChangePassword = (props: ChangePasswordProps) => {
  const [isLoading,        setIsLoading]        = useState<boolean>(false);
  const [showQuestionBox,  setShowQuestionBox]  = useState<boolean>(false);
  const [oldPassword,      setOldPassword]      = useState<string>("");
  const [newPassword,      setNewPassword]      = useState<string>("");
  const [showOldPassword,  setShowOldPassword]  = useState<boolean>(false);
  const [showNewPassword,  setShowNewPassword]  = useState<boolean>(false);

  const oldPasswordHideSrc = showOldPassword ? showImg : hideImg;
  const newPasswordHideSrc = showNewPassword ? showImg : hideImg;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.id === "oldPassword") setOldPassword(e.target.value);
    if (e.target.id === "newPassword") setNewPassword(e.target.value);
  };

  const changePassword = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${NEXT_API_URL}/user/update/password`, {
        method: "PATCH", credentials: "include",
        body: JSON.stringify({ newPassword, oldPassword }),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) return props.setError(true);
      props.setSucessMessage(true);
      props.setChangePassword(false);
    } catch { props.setError(true); }
    finally { setIsLoading(false); }
  };

  const checkInput = () => {
    try {
      z.object({ newPassword: z.string().min(5).max(225), oldPassword: z.string().min(1).max(225) })
        .parse({ newPassword, oldPassword });
      setShowQuestionBox(true);
    } catch {}
  };

  const warnStyle: React.CSSProperties = {
    background: "#FEF3C7", border: "1px solid #D97706", borderRadius: 10,
    padding: "8px 12px", fontSize: "0.82rem", color: "#92400E",
    fontFamily: "'Nunito',sans-serif", fontWeight: 700,
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, position: "relative" }}>
      {showQuestionBox && (
        <QuestionBox action={changePassword} setQuestionBox={setShowQuestionBox} type="formsChangeUserData" />
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 className="nunito" style={{ fontWeight: 800, fontSize: "1rem", color: "#1E3A6E", margin: 0 }}>
          Alterar senha
        </h2>
        <button className="bl-btn-danger" style={{ width: 36, height: 36, padding: 0, borderRadius: 10, fontSize: "0.85rem" }}
          disabled={isLoading} onClick={() => props.setChangePassword(false)}>✕</button>
      </div>

      {/* Senha antiga */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label htmlFor="oldPassword" className="nunito" style={{ fontWeight: 700, fontSize: "0.85rem", color: "#1E3A6E" }}>
          Senha atual:
        </label>
        <div style={{ position: "relative" }}>
          <input type={showOldPassword ? "text" : "password"} id="oldPassword"
            className="bl-input" style={{ paddingRight: 48 }}
            placeholder="Senha atual" maxLength={225}
            onChange={handleChange} value={oldPassword} />
          <button type="button" onClick={() => setShowOldPassword(!showOldPassword)}
            style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", opacity: 0.6, background: "none", border: "none", cursor: "pointer" }}>
            <Image src={oldPasswordHideSrc} alt="Toggle" width={20} height={20} />
          </button>
        </div>
        {oldPassword.length < 1 && <div style={warnStyle}>A senha atual deve ser informada!</div>}
      </div>

      {/* Senha nova */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label htmlFor="newPassword" className="nunito" style={{ fontWeight: 700, fontSize: "0.85rem", color: "#1E3A6E" }}>
          Nova senha:
        </label>
        <div style={{ position: "relative" }}>
          <input type={showNewPassword ? "text" : "password"} id="newPassword"
            className="bl-input" style={{ paddingRight: 48 }}
            placeholder="Mínimo 5 caracteres" maxLength={225}
            onChange={handleChange} value={newPassword} />
          <button type="button" onClick={() => setShowNewPassword(!showNewPassword)}
            style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", opacity: 0.6, background: "none", border: "none", cursor: "pointer" }}>
            <Image src={newPasswordHideSrc} alt="Toggle" width={20} height={20} />
          </button>
        </div>
        {newPassword.length < 5 && <div style={warnStyle}>A nova senha deve ter mais de 5 dígitos!</div>}
      </div>

      {!isLoading ? (
        <button className="bl-btn-primary" style={{ padding: "10px" }} onClick={checkInput}>
          Alterar senha
        </button>
      ) : (
        <Loading width="w-10" height="h-10" size="text-2xl" />
      )}
    </div>
  );
};

export default ChangePassword;

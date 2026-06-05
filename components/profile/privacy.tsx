"use client";
import { User } from "@/types/userType";
import { FaRegTrashAlt } from "react-icons/fa";
import { useEffect, useState } from "react";
import DeleteAccount from "./privacy/deleteAccount";
import ChangePassword from "./privacy/changePassword";
import ChangeUsername from "./privacy/changeUsername";

const SectionCard = ({ children }: { children: React.ReactNode }) => (
  <div className="bl-card" style={{ padding: "24px", position: "relative" }}>
    {children}
  </div>
);

const Privacy = (props: User) => {
  const [username,            setUsername]            = useState<string>(props.name);
  const [showChangeUsername,  setShowChangeUsername]  = useState<boolean>(false);
  const [showChangePassword,  setShowChangePassword]  = useState<boolean>(false);
  const [showDeleteAccount,   setShowDeleteAccount]   = useState<boolean>(false);
  const [showSuccessMessage,  setShowSuccessMessage]  = useState<boolean>(false);
  const [error,               setError]               = useState<boolean>(false);

  useEffect(() => {
    if (showSuccessMessage) setTimeout(() => setShowSuccessMessage(false), 3000);
    if (error)              setTimeout(() => setError(false), 3000);
  }, [showSuccessMessage, error]);

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", display: "flex", flexDirection: "column", gap: 20, position: "relative" }}>
      {/* Toasts */}
      {error && (
        <div className="bl-toast nunito" style={{ position: "fixed", top: 24, left: "50%", transform: "translateX(-50%)", zIndex: 50, background: "#EF4444", color: "#fff", fontWeight: 700, borderRadius: 14, padding: "12px 24px" }}>
          Ocorreu um erro ao realizar operação
        </div>
      )}
      {showSuccessMessage && (
        <div className="bl-toast nunito" style={{ position: "fixed", top: 24, left: "50%", transform: "translateX(-50%)", zIndex: 50, background: "#22C55E", color: "#fff", fontWeight: 700, borderRadius: 14, padding: "12px 24px" }}>
          ✓ Ação realizada com sucesso!
        </div>
      )}

      <h1 className="nunito" style={{ fontWeight: 900, fontSize: "1.5rem", color: "#1E3A6E", margin: 0 }}>
        Altere suas informações
      </h1>

      {/* Nome de usuário */}
      <SectionCard>
        <p className="nunito" style={{ fontWeight: 800, fontSize: "1rem", color: "#1E3A6E", marginBottom: 12 }}>
          Nome de usuário
        </p>
        {!showChangeUsername ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <span className="nunito" style={{ fontWeight: 700, fontSize: "1rem", color: "#2563EB" }}>
              {username}
            </span>
            <button
              className="bl-btn-primary"
              style={{ padding: "8px 18px", fontSize: "0.85rem", whiteSpace: "nowrap" }}
              onClick={() => setShowChangeUsername(true)}
            >
              Alterar
            </button>
          </div>
        ) : (
          <ChangeUsername
            setChangeUsername={setShowChangeUsername}
            setUsername={setUsername}
            setError={setError}
            setSucessMessage={setShowSuccessMessage}
          />
        )}
      </SectionCard>

      {/* Senha */}
      <SectionCard>
        <p className="nunito" style={{ fontWeight: 800, fontSize: "1rem", color: "#1E3A6E", marginBottom: 12 }}>
          Altere sua senha
        </p>
        {!showChangePassword ? (
          <button
            className="bl-btn-primary"
            style={{ padding: "8px 18px", fontSize: "0.85rem" }}
            onClick={() => setShowChangePassword(true)}
          >
            Alterar senha
          </button>
        ) : (
          <ChangePassword
            setChangePassword={setShowChangePassword}
            setError={setError}
            setSucessMessage={setShowSuccessMessage}
          />
        )}
      </SectionCard>

      {/* Deletar conta */}
      <SectionCard>
        <p className="nunito" style={{ fontWeight: 800, fontSize: "1rem", color: "#EF4444", marginBottom: 6 }}>
          Deletar conta?
        </p>
        <p style={{ fontSize: "0.82rem", color: "#6B84AC", marginBottom: 14 }}>
          *Cuidado, esta ação não pode ser desfeita!
        </p>
        {!showDeleteAccount ? (
          <button
            className="bl-btn-danger"
            style={{ padding: "8px 18px", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: 8 }}
            onClick={() => setShowDeleteAccount(true)}
          >
            Deletar conta <FaRegTrashAlt />
          </button>
        ) : (
          <DeleteAccount setDeleteAccount={setShowDeleteAccount} setError={setError} />
        )}
      </SectionCard>
    </div>
  );
};

export default Privacy;

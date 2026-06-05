"use client";
import { useState } from "react";
import { z, ZodError } from "zod";
import { NEXT_API_URL } from "@/utils/apiURL";
import Loading from "@/components/loading";
import QuestionBox from "../questionBox";

type ChangeUsernameProps = {
  setChangeUsername: Function;
  setUsername: Function;
  setError: Function;
  setSucessMessage: Function;
};

const ChangeUsername = (props: ChangeUsernameProps) => {
  const [isLoading,       setIsLoading]       = useState<boolean>(false);
  const [showQuestionBox, setShowQuestionBox] = useState<boolean>(false);
  const [newUsername,     setNewUsername]     = useState<string>("");

  const changeUsername = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${NEXT_API_URL}/user/update/username`, {
        method: "PATCH", credentials: "include",
        body: JSON.stringify({ newUsername }),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) return props.setError(true);
      props.setUsername(newUsername);
      props.setSucessMessage(true);
      props.setChangeUsername(false);
    } catch { props.setError(true); }
    finally { setIsLoading(false); }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.id === "newUsername") setNewUsername(e.target.value);
  };

  const checkInput = () => {
    try {
      z.string().min(5).parse(newUsername);
      setShowQuestionBox(true);
    } catch {}
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative" }}>
      {showQuestionBox && (
        <QuestionBox action={changeUsername} setQuestionBox={setShowQuestionBox} type="formsChangeUserData" />
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <label htmlFor="newUsername" className="nunito" style={{ fontWeight: 800, fontSize: "1rem", color: "#1E3A6E" }}>
          Novo nome de usuário:
        </label>
        <button
          className="bl-btn-danger"
          style={{ width: 36, height: 36, padding: 0, borderRadius: 10, fontSize: "0.85rem" }}
          disabled={isLoading}
          onClick={() => props.setChangeUsername(false)}
        >
          ✕
        </button>
      </div>

      <input
        type="text" id="newUsername"
        className="bl-input"
        placeholder="Mínimo 5 caracteres"
        value={newUsername}
        onChange={handleChange}
      />

      {newUsername.length < 5 && (
        <div style={{
          background: "#FEF3C7", border: "1px solid #D97706", borderRadius: 10,
          padding: "8px 12px", fontSize: "0.82rem", color: "#92400E",
          fontFamily: "'Nunito',sans-serif", fontWeight: 700,
        }}>
          O nome de usuário deve ter ao menos 5 caracteres!
        </div>
      )}

      {!isLoading ? (
        <button className="bl-btn-primary" style={{ padding: "10px" }} onClick={checkInput}>
          Alterar
        </button>
      ) : (
        <Loading width="w-10" height="h-10" size="text-2xl" />
      )}
    </div>
  );
};

export default ChangeUsername;

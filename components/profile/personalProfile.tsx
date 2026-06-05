import { CgProfile } from "react-icons/cg";
import type { User } from "@/types/userType";

type PersonalProfileProps = {
  user: Pick<User, "name">;
  changePage: Function;
};

const PersonalProfile = (props: PersonalProfileProps) => {
  const { user, changePage } = props;

  return (
    <div style={{ maxWidth: 520, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
      {/* Header */}
      <div className="bl-card" style={{ width: "100%", padding: "32px 24px", textAlign: "center" }}>
        <h1 className="nunito" style={{ fontWeight: 900, fontSize: "1.8rem", color: "#1E3A6E", marginBottom: 6 }}>
          Olá, {user.name} 👋
        </h1>
        <p style={{ color: "#6B84AC", fontSize: "0.9rem" }}>
          Veja as informações do seu perfil
        </p>

        {/* Avatar */}
        <div
          style={{
            width: 110,
            height: 110,
            borderRadius: "50%",
            background: "#DBEAFE",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "24px auto 16px",
            border: "3px solid #93C5FD",
          }}
        >
          <CgProfile style={{ fontSize: 64, color: "#2563EB" }} />
        </div>

        <h2 className="nunito" style={{ fontWeight: 900, fontSize: "1.4rem", color: "#1E3A6E" }}>
          {user.name}
        </h2>
      </div>

      {/* Actions */}
      <div className="bl-card" style={{ width: "100%", padding: "24px" }}>
        <p className="nunito" style={{ fontWeight: 800, fontSize: "1rem", color: "#1E3A6E", marginBottom: 16 }}>
          Acesse e altere informações:
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <button
            className="bl-btn-primary"
            style={{ padding: "10px 20px", fontSize: "0.9rem" }}
            onClick={(e) => { e.stopPropagation(); changePage("privacy"); }}
          >
            Alterar senha
          </button>
          <button
            className="bl-btn-primary"
            style={{ padding: "10px 20px", fontSize: "0.9rem" }}
            onClick={(e) => { e.stopPropagation(); changePage("privacy"); }}
          >
            Alterar nome de usuário
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonalProfile;

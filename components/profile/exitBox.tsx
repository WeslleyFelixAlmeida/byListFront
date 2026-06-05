type ExitBoxProps = {
  hideBox: Function;
  exit: Function;
};

const ExitBox = (props: ExitBoxProps) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 40,
        background: "rgba(240,246,255,0.85)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onClick={() => props.hideBox()}
    >
      <div
        className="bl-card"
        style={{ padding: "36px 32px", maxWidth: 360, width: "90%", display: "flex", flexDirection: "column", gap: 24, alignItems: "center" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: 10 }}>👋</div>
          <h2 className="nunito" style={{ fontWeight: 900, fontSize: "1.3rem", color: "#1E3A6E", margin: 0 }}>
            Deseja realmente sair?
          </h2>
          <p style={{ color: "#6B84AC", fontSize: "0.88rem", marginTop: 6 }}>
            Você precisará fazer login novamente.
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, width: "100%" }}>
          <button
            className="bl-btn-ghost"
            style={{ flex: 1, padding: "10px" }}
            onClick={() => props.hideBox()}
          >
            Cancelar
          </button>
          <button
            className="bl-btn-primary"
            style={{ flex: 1, padding: "10px" }}
            onClick={() => props.exit()}
          >
            Sair
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExitBox;

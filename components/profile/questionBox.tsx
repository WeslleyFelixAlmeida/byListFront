type QuestionBoxProps = {
  setQuestionBox: Function;
  action: Function;
  type?: "fullScreen" | "formsChangeUserData";
};

const QuestionBox = (props: QuestionBoxProps) => {
  const inner = (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, padding: "24px 20px" }}>
      <p className="nunito" style={{ fontWeight: 800, fontSize: "1rem", color: "#D97706", textAlign: "center" }}>
        ⚠️ Você tem certeza que deseja prosseguir?
      </p>
      <div style={{ display: "flex", gap: 10, width: "100%" }}>
        <button
          className="bl-btn-ghost"
          style={{ flex: 1, padding: "8px" }}
          onClick={() => props.setQuestionBox(false)}
        >
          Cancelar
        </button>
        <button
          className="bl-btn-primary"
          style={{ flex: 1, padding: "8px" }}
          onClick={() => props.action()}
        >
          Confirmar
        </button>
      </div>
    </div>
  );

  if (props.type === "formsChangeUserData") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 10,
          background: "rgba(255,255,255,0.95)",
          borderRadius: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {inner}
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        background: "rgba(240,246,255,0.85)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className="bl-card" style={{ width: "90%", maxWidth: 360 }}>
        {inner}
      </div>
    </div>
  );
};

export default QuestionBox;

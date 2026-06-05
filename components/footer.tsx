const Footer = () => {
  return (
    <footer
      style={{
        background: "#1E3A6E",
        padding: "20px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <p
        className="nunito"
        style={{ color: "#60A5FA", fontWeight: 700, fontSize: "0.9rem" }}
      >
        &copy;ByList — Lista de compras inteligente
      </p>
    </footer>
  );
};

export default Footer;

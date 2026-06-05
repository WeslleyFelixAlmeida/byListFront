import { VscLoading } from "react-icons/vsc";

type LoadingProps = {
  height?: string;
  width?: string;
  size?: string;
};

const Loading = (props: LoadingProps) => {
  const height = props.height || "h-dvh";
  const width  = props.width  || "w-full";
  const size   = props.size   || "text-6xl";

  return (
    <div
      className={`${height} ${width} flex items-center justify-center`}
      style={{ background: "transparent" }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <VscLoading
          className={`bl-spin ${size}`}
          style={{ color: "#2563EB" }}
        />
        <p
          className="nunito"
          style={{ color: "#6B84AC", fontWeight: 700, fontSize: "0.85rem" }}
        >
          Carregando...
        </p>
      </div>
    </div>
  );
};

export default Loading;

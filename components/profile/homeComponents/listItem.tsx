"use client";
import Loading from "@/components/loading";
import { NEXT_API_URL } from "@/utils/apiURL";
import { useEffect, useState } from "react";
import { FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { GoVerified } from "react-icons/go";
import { z, ZodError } from "zod";

type ListItemProps = { id: number; itemName: string; amount: number; removeItem: Function };

const ListItem = (props: ListItemProps) => {
  const [amount,              setAmount]              = useState<number>(props.amount);
  const [itemName,            setItemName]            = useState<string>(props.itemName);
  const [newAmount,           setNewAmount]           = useState<number>(props.amount);
  const [newItemName,         setNewItemName]         = useState<string>(props.itemName);
  const [isEditingAmount,     setIsEditingAmount]     = useState<boolean>(false);
  const [isEditingItemName,   setIsEditingItemName]   = useState<boolean>(false);
  const [isLoading,           setIsLoading]           = useState<boolean>(false);
  const [error,               setError]               = useState<boolean>(false);
  const [successAction,       setSuccessAction]       = useState<boolean>(false);
  const [animateSuccessAction,setAnimateSuccessAction]= useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.id === "newAmount") {
      const v = e.target.value.replace(/\D/g, "");
      if (v === "") return setNewAmount(0);
      if (Number(v) > 9999) return;
      setNewAmount(Number(v));
    }
    if (e.target.id === "newItemName") setNewItemName(e.target.value);
  };

  const cancelChange = () => {
    setNewAmount(props.amount);
    setNewItemName("");
    setIsEditingAmount(false);
    setIsEditingItemName(false);
    setSuccessAction(false);
    setAnimateSuccessAction(false);
  };

  const changeItemName = async () => {
    try {
      z.string().min(1).parse(newItemName);
      setIsLoading(true);
      const res = await fetch(`${NEXT_API_URL}/item/update/itemName/${props.id}`, {
        method: "PATCH", credentials: "include",
        body: JSON.stringify({ itemName: newItemName }),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) return setError(true);
      setItemName(newItemName);
      setSuccessAction(true);
    } catch { setError(true); }
    finally { setIsLoading(false); }
  };

  const changeAmount = async () => {
    try {
      z.number().min(1).max(9999).parse(newAmount);
      setIsLoading(true);
      const res = await fetch(`${NEXT_API_URL}/item/update/amount/${props.id}`, {
        method: "PATCH", credentials: "include",
        body: JSON.stringify({ amount: newAmount }),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) return setError(true);
      setAmount(newAmount);
      setSuccessAction(true);
    } catch { setError(true); }
    finally { setIsLoading(false); }
  };

  useEffect(() => {
    if (error)         setTimeout(() => setError(false), 3000);
    if (successAction) {
      setTimeout(() => setAnimateSuccessAction(true), 10);
      setTimeout(() => cancelChange(), 3000);
    }
  }, [error, successAction]);

  const inputStyle: React.CSSProperties = {
    border: "1.5px solid #93C5FD", borderRadius: 10, padding: "6px 12px",
    color: "#1E3A6E", fontFamily: "'Sora',sans-serif", fontSize: "0.88rem",
    background: "#F8FBFF", outline: "none",
  };

  const btnEditStyle: React.CSSProperties = {
    background: "#2563EB", color: "#fff", border: "none", borderRadius: 10,
    width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", fontSize: "0.9rem", flexShrink: 0,
    transition: "background 0.18s",
  };

  const btnDangerStyle: React.CSSProperties = {
    ...btnEditStyle, background: "#EF4444",
  };

  const btnActionStyle: React.CSSProperties = {
    background: "#2563EB", color: "#fff", border: "none", borderRadius: 10,
    padding: "6px 16px", cursor: "pointer", fontFamily: "'Nunito',sans-serif",
    fontWeight: 700, fontSize: "0.85rem", transition: "background 0.18s", height: 36,
  };

  return (
    <li
      className="bl-card"
      style={{
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 10,
        padding: "12px 16px",
        position: "relative",
        overflow: "hidden",
        minHeight: 56,
      }}
    >
      {/* Success overlay */}
      {successAction && (
        <div style={{ position: "absolute", inset: 0, zIndex: 20, background: "#fff" }}>
          <div
            style={{
              height: "100%",
              background: "#22C55E",
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              paddingRight: 16,
              fontSize: "1.4rem",
              color: "#fff",
              width: animateSuccessAction ? "100%" : "0%",
              transition: "width 2s ease-in-out",
            }}
          >
            <GoVerified />
          </div>
        </div>
      )}

      {/* Item name section */}
      {!isEditingItemName && !isEditingAmount && (
        <>
          <div
            style={{
              flex: "1 1 120px",
              borderRight: "1.5px solid #DBEAFE",
              paddingRight: 12,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <p className="nunito" style={{ fontWeight: 800, fontSize: "1rem", color: "#1E3A6E", flex: 1 }}>
              {itemName}
            </p>
            <button style={btnEditStyle} onClick={() => setIsEditingItemName(true)} title="Editar nome">
              <FaEdit />
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              className="nunito"
              style={{
                border: "1.5px solid #DBEAFE", borderRadius: 10,
                padding: "6px 14px", fontWeight: 700, color: "#1E3A6E", fontSize: "0.88rem",
                background: "#F8FBFF",
              }}
            >
              {amount} un.
            </div>
            <button style={btnEditStyle} onClick={() => setIsEditingAmount(true)} title="Editar quantidade">
              <FaEdit />
            </button>
            <button style={btnDangerStyle} onClick={() => props.removeItem({ id: props.id })} title="Remover">
              <FaRegTrashAlt />
            </button>
          </div>
        </>
      )}

      {/* Edit name */}
      {isEditingItemName && !isEditingAmount && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, width: "100%" }}>
          <p className="nunito" style={{ fontWeight: 700, fontSize: "0.85rem", color: "#1E3A6E" }}>Novo nome:</p>
          <input
            type="text" id="newItemName"
            style={{ ...inputStyle, flex: "1 1 120px" }}
            placeholder="Novo título"
            value={newItemName}
            onChange={handleChange}
            disabled={isLoading}
          />
          {!isLoading ? (
            <button style={btnActionStyle} onClick={changeItemName}>Alterar</button>
          ) : (
            <Loading width="w-9" height="h-9" size="text-xl" />
          )}
          <button style={btnDangerStyle} onClick={cancelChange} disabled={isLoading}>✕</button>
        </div>
      )}

      {/* Edit amount */}
      {isEditingAmount && !isEditingItemName && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, width: "100%" }}>
          <p className="nunito" style={{ fontWeight: 700, fontSize: "0.85rem", color: "#1E3A6E" }}>Nova qtd.:</p>
          <input
            type="text" id="newAmount"
            style={{ ...inputStyle, width: 80, textAlign: "center" }}
            value={newAmount}
            onChange={handleChange}
            disabled={isLoading}
          />
          {!isLoading ? (
            <button style={{ ...btnActionStyle, marginLeft: "auto" }} onClick={changeAmount}>Alterar</button>
          ) : (
            <Loading width="w-9" height="h-9" size="text-xl" />
          )}
          <button style={btnDangerStyle} onClick={cancelChange} disabled={isLoading}>✕</button>
        </div>
      )}
    </li>
  );
};

export default ListItem;

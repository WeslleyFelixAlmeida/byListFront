"use client";
import { z, ZodError } from "zod";
import ListItem from "@/components/profile/homeComponents/listItem";
import { useEffect, useState } from "react";
import Loading from "../loading";
import { NEXT_API_URL } from "@/utils/apiURL";

type ItemType = { itemName: string; amount: number; id: number };
type API_DATA  = { data: { hasNext: boolean; next?: number; itemData: ItemType[] | null } };

export default function BuyList() {
  const [isLoading,         setIsLoading]         = useState<boolean>(false);
  const [error,             setError]             = useState<boolean>(false);
  const [serverError,       setServerError]       = useState<boolean>(false);
  const [serverSuccess,     setServerSuccess]     = useState<boolean>(false);
  const [invalidValueError, setInvalidValueError] = useState<boolean>(false);
  const [items,             setItems]             = useState<ItemType[]>([]);
  const [showAddItemBox,    setShowAddItemBox]    = useState<boolean>(false);
  const [hasNext,           setHasNext]           = useState<boolean>(false);
  const [nextItemId,        setNextItemId]        = useState<number>(0);
  const [newItem,           setNewItem]           = useState<Omit<ItemType, "id">>({ itemName: "", amount: 1 });

  const removeItem = async (data: { id: number }) => {
    const newArray = items.filter((item) => item.id !== data.id);
    try {
      setIsLoading(true);
      const res = await fetch(`${NEXT_API_URL}/item/delete/${data.id}`, { method: "DELETE", credentials: "include" });
      if (!res.ok) return setServerError(true);
      setServerSuccess(true);
      setItems(newArray);
    } catch { setServerError(true); }
    finally { setIsLoading(false); }
  };

  const addItem = async () => {
    const itemSchema = z.object({ itemName: z.string().min(1), amount: z.coerce.number().int().min(1).max(9999) });
    try {
      setIsLoading(true);
      itemSchema.parse(newItem);
      const res = await fetch(`${NEXT_API_URL}/item/create`, {
        method: "POST", credentials: "include",
        body: JSON.stringify(newItem),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) return setError(true);
      const created = await res.json();
      setItems((prev) => [{ ...newItem, id: created.itemData.id }, ...prev]);
      setServerSuccess(true);
      setShowAddItemBox(false);
    } catch (e: any) {
      if (e instanceof ZodError) return setInvalidValueError(true);
    } finally { setIsLoading(false); }
  };

  const handleNewItem = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.id === "newItemName") {
      setNewItem((p) => ({ ...p, itemName: e.target.value }));
    }
    if (e.target.id === "newItemAmount") {
      const v = e.target.value.replace(/\D/g, "");
      if (Number(v) > 9999) return;
      setNewItem((p) => ({ ...p, amount: Number(v || 1) }));
    }
  };

  const decreaseNewItem = () => { if (newItem.amount > 1) setNewItem((p) => ({ ...p, amount: p.amount - 1 })); };
  const increaseNewItem = () => { if (newItem.amount < 9999) setNewItem((p) => ({ ...p, amount: p.amount + 1 })); };

  useEffect(() => {
    if (!showAddItemBox) setNewItem({ itemName: "", amount: 1 });
    if (serverError)       setTimeout(() => setServerError(false),       3000);
    if (serverSuccess)     setTimeout(() => setServerSuccess(false),     3000);
    if (invalidValueError) setTimeout(() => setInvalidValueError(false), 3000);
  }, [showAddItemBox, serverError, serverSuccess, invalidValueError]);

  useEffect(() => {
    const getItems = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`${NEXT_API_URL}/item`, { method: "GET", credentials: "include" });
        if (!res.ok) return setError(true);
        const data: API_DATA = await res.json();
        if (data.data.hasNext) { setHasNext(true); setNextItemId(data.data.next!); }
        setItems(data.data.itemData!);
      } catch { setError(true); }
      finally { setIsLoading(false); }
    };
    getItems();
  }, []);

  const loadItems = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${NEXT_API_URL}/item?from=${nextItemId}`, { method: "GET", credentials: "include" });
      if (!res.ok) return setError(true);
      const data: API_DATA = await res.json();
      setHasNext(data.data.hasNext);
      if (data.data.hasNext) setNextItemId(data.data.next!);
      setItems((p) => [...p, ...data.data.itemData!]);
    } catch { setError(true); }
    finally { setIsLoading(false); }
  };

  if (isLoading && items.length < 1) return <Loading />;
  if (error && !isLoading) return (
    <div className="bl-card nunito" style={{ padding: "16px 24px", color: "#EF4444", fontWeight: 700, maxWidth: 320 }}>
      Ocorreu um erro ao exibir a lista
    </div>
  );

  return (
    <section style={{ width: "100%", maxWidth: 680, margin: "0 auto", display: "flex", flexDirection: "column", gap: 16, position: "relative" }}>
      {/* Toasts */}
      {serverError && (
        <div className="bl-toast nunito" style={{ position: "fixed", top: 24, left: "50%", transform: "translateX(-50%)", zIndex: 50, background: "#EF4444", color: "#fff", fontWeight: 700, borderRadius: 14, padding: "12px 24px" }}>
          Ocorreu um erro ao realizar operação.
        </div>
      )}
      {invalidValueError && (
        <div className="bl-toast nunito" style={{ position: "fixed", top: 24, left: "50%", transform: "translateX(-50%)", zIndex: 50, background: "#D97706", color: "#fff", fontWeight: 700, borderRadius: 14, padding: "12px 24px" }}>
          Dados inválidos ou campos vazios.
        </div>
      )}
      {serverSuccess && (
        <div className="bl-toast nunito" style={{ position: "fixed", top: 24, left: "50%", transform: "translateX(-50%)", zIndex: 50, background: "#22C55E", color: "#fff", fontWeight: 700, borderRadius: 14, padding: "12px 24px" }}>
          ✓ Operação realizada com sucesso!
        </div>
      )}

      {/* Add Item Modal */}
      {showAddItemBox && (
        <div
          style={{ position: "fixed", inset: 0, background: "rgba(240,246,255,0.85)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 40 }}
          onClick={() => setShowAddItemBox(false)}
        >
          <div
            className="bl-card"
            style={{ width: "90%", maxWidth: 380, padding: "28px 28px 24px", display: "flex", flexDirection: "column", gap: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 className="nunito" style={{ fontWeight: 900, fontSize: "1.2rem", color: "#1E3A6E", margin: 0 }}>
                Adicionar Item
              </h2>
              <button
                className="bl-btn-primary"
                style={{ width: 36, height: 36, borderRadius: 10, padding: 0, fontSize: "0.9rem" }}
                onClick={() => setShowAddItemBox(false)}
              >
                ✕
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="newItemName" className="nunito" style={{ fontWeight: 700, fontSize: "0.85rem", color: "#1E3A6E" }}>
                Nome do item:
              </label>
              <input
                type="text"
                id="newItemName"
                className="bl-input"
                onChange={handleNewItem}
                value={newItem.itemName}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <label className="nunito" style={{ fontWeight: 700, fontSize: "0.85rem", color: "#1E3A6E" }}>
                Quantidade
              </label>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button className="bl-btn-ghost" style={{ width: 40, height: 40, padding: 0, fontWeight: 900 }} onClick={decreaseNewItem}>-</button>
                <input
                  type="text"
                  id="newItemAmount"
                  className="bl-input"
                  style={{ width: 72, textAlign: "center", fontFamily: "'Nunito',sans-serif", fontWeight: 800 }}
                  value={newItem.amount}
                  onChange={handleNewItem}
                />
                <button className="bl-btn-ghost" style={{ width: 40, height: 40, padding: 0, fontWeight: 900 }} onClick={increaseNewItem}>+</button>
              </div>
            </div>

            <button className="bl-btn-primary" style={{ padding: "10px", alignSelf: "center", width: "100%" }} onClick={addItem}>
              Adicionar
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h1 className="nunito" style={{ fontWeight: 900, fontSize: "1.4rem", color: "#1E3A6E", margin: 0 }}>
          Lista de compras:
        </h1>
        <button
          style={{
            background: "#22C55E",
            color: "#fff",
            fontFamily: "'Nunito',sans-serif",
            fontWeight: 800,
            border: "none",
            borderRadius: 14,
            padding: "10px 20px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: "0.95rem",
            transition: "background 0.18s",
            boxShadow: "0 4px 14px rgba(34,197,94,0.25)",
          }}
          onClick={() => setShowAddItemBox(true)}
        >
          + <span className="hidden sm:inline">Adicionar</span>
        </button>
      </div>

      {/* Empty state */}
      {items.length < 1 && !isLoading && (
        <div className="bl-card" style={{ padding: "48px 24px", textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: 12 }}>🛒</div>
          <p className="nunito" style={{ fontWeight: 800, fontSize: "1.1rem", color: "#1E3A6E", marginBottom: 6 }}>
            Sua lista está vazia
          </p>
          <p style={{ color: "#6B84AC", fontSize: "0.88rem" }}>
            Clique em "+ Adicionar" para começar sua lista de compras.
          </p>
        </div>
      )}

      {/* List */}
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map((item) => (
          <ListItem key={item.id} amount={item.amount} id={item.id} itemName={item.itemName} removeItem={removeItem} />
        ))}
      </ul>

      {hasNext && !isLoading && (
        <button className="bl-btn-ghost" style={{ alignSelf: "center", padding: "10px 32px" }} onClick={loadItems}>
          Ver mais
        </button>
      )}
      {isLoading && items.length > 0 && (
        <div style={{ display: "flex", justifyContent: "center", padding: 16 }}>
          <Loading height="h-10" width="w-10" size="text-2xl" />
        </div>
      )}
    </section>
  );
}

import type { Metadata } from "next";
import "./../globals.css";

export const metadata: Metadata = {
  title: "ByList – Minha Lista",
  description: "Gerencie sua lista de compras com o ByList.",
};

export default function PrivateLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-full flex flex-col">{children}</div>;
}

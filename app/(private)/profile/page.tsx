"use client";

import Privacy from "@/components/profile/privacy";
import PersonalProfile from "@/components/profile/personalProfile";
import { useEffect, useState } from "react";
import { IoMdHome } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { IoIosLock } from "react-icons/io";
import { MdExitToApp } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import ExitBox from "@/components/profile/exitBox";
import BuyList from "@/components/profile/buyList";
import type { User } from "@/types/userType";
import { NEXT_API_URL } from "@/utils/apiURL";
import { useRouter } from "next/navigation";
import Loading from "@/components/loading";

type PageType = "profile" | "privacy" | "buyList";

const NavBtn = ({
  icon,
  label,
  active,
  expanded,
  onClick,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  expanded: boolean;
  onClick: () => void;
  danger?: boolean;
}) => (
  <button
    onClick={onClick}
    style={{
      display: "flex",
      alignItems: "center",
      gap: expanded ? 12 : 0,
      justifyContent: expanded ? "flex-start" : "center",
      padding: expanded ? "10px 14px" : "10px",
      borderRadius: 14,
      cursor: "pointer",
      transition: "background 0.18s, color 0.18s",
      background: active ? "#DBEAFE" : "transparent",
      color: danger ? "#EF4444" : "#2563EB",
      fontFamily: "'Nunito', sans-serif",
      fontWeight: 700,
      fontSize: "0.95rem",
      border: "none",
      width: "100%",
      whiteSpace: "nowrap",
      overflow: "hidden",
    }}
    title={!expanded ? label : undefined}
  >
    <span style={{ fontSize: "1.4rem", flexShrink: 0 }}>{icon}</span>
    {expanded && <span>{label}</span>}
  </button>
);

const Profile = () => {
  const [isLoading,    setIsLoading]    = useState<boolean>(false);
  const [userData,     setUserData]     = useState<User>({ name: "", email: "" });
  const [showLeftSide, setShowLeftSide] = useState<boolean>(false);
  const [currentPage,  setCurrentPage]  = useState<PageType>("buyList");
  const [showExitBox,  setShowExitBox]  = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<boolean>(false);

  const router = useRouter();

  const changePage = (page: PageType) => {
    setCurrentPage(page);
    setShowLeftSide(false);
  };

  const exit = async () => {
    const request = await fetch(`${NEXT_API_URL}/user/logout`, {
      method: "GET",
      credentials: "include",
    });
    if (!request.ok) return setErrorMessage(true);
    router.push("/login");
  };

  useEffect(() => {
    const getUserData = async () => {
      try {
        setIsLoading(true);
        const request = await fetch(`${NEXT_API_URL}/user`, {
          method: "GET",
          credentials: "include",
        });
        if (request.status === 401) {
          router.push("/refresh_auth?redirect=/profile");
          return;
        }
        if (!request.ok) {
          router.push("/login");
        }
        const data = await request.json();
        setUserData(data.data);
      } catch {
        router.push("/login");
      } finally {
        setIsLoading(false);
      }
    };
    getUserData();
  }, []);

  useEffect(() => {
    if (errorMessage) setTimeout(() => setErrorMessage(false), 3000);
  }, [errorMessage]);

  if (isLoading) return <Loading />;

  return (
    <section
      style={{
        minHeight: "calc(100vh - 120px)",
        background: "#F0F6FF",
        display: "flex",
        position: "relative",
      }}
    >
      {showExitBox && <ExitBox hideBox={setShowExitBox} exit={exit} />}

      {errorMessage && (
        <div
          className="bl-toast nunito"
          style={{
            position: "absolute",
            top: 16,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#EF4444",
            color: "#fff",
            fontWeight: 700,
            borderRadius: 14,
            padding: "12px 24px",
            zIndex: 30,
          }}
        >
          Ocorreu um erro ao realizar a operação.
        </div>
      )}

      {/* ── Sidebar ── */}
      <aside
        style={{
          width: showLeftSide ? 220 : 64,
          minWidth: showLeftSide ? 220 : 64,
          background: "#fff",
          borderRight: "1.5px solid #DBEAFE",
          transition: "width 0.3s ease, min-width 0.3s ease",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          padding: "16px 10px",
          overflowX: "hidden",
          position: "sticky",
          top: 0,
          height: "calc(100vh - 120px)",
          zIndex: 20,
        }}
      >
        {/* Toggle btn */}
        <button
          onClick={() => setShowLeftSide((p) => !p)}
          style={{
            alignSelf: showLeftSide ? "flex-end" : "center",
            background: "#DBEAFE",
            border: "none",
            borderRadius: 10,
            padding: 8,
            cursor: "pointer",
            color: "#2563EB",
            fontSize: "1.1rem",
            marginBottom: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          aria-label="Expandir menu"
        >
          {showLeftSide ? <FaChevronLeft /> : <FaChevronRight />}
        </button>

        <NavBtn icon={<IoMdHome />}    label="Home"        active={currentPage === "buyList"}  expanded={showLeftSide} onClick={() => changePage("buyList")} />
        <NavBtn icon={<CgProfile />}   label="Perfil"      active={currentPage === "profile"}  expanded={showLeftSide} onClick={() => changePage("profile")} />
        <NavBtn icon={<IoIosLock />}   label="Privacidade" active={currentPage === "privacy"}  expanded={showLeftSide} onClick={() => changePage("privacy")} />
        <NavBtn icon={<MdExitToApp className="rotate-180" />} label="Sair" expanded={showLeftSide} onClick={() => setShowExitBox(true)} danger />
      </aside>

      {/* ── Main content ── */}
      <main
        style={{ flex: 1, overflow: "auto", padding: "24px" }}
        onClick={() => showLeftSide && setShowLeftSide(false)}
      >
        {currentPage === "buyList" && <BuyList />}
        {currentPage === "privacy" && (
          <Privacy name={userData.name} email={userData.email} />
        )}
        {currentPage === "profile" && (
          <PersonalProfile user={{ name: userData.name }} changePage={changePage} />
        )}
      </main>
    </section>
  );
};

export default Profile;

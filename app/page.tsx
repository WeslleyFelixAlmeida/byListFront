import Link from "next/link";
import { cookies } from "next/headers";
import { CgProfile } from "react-icons/cg";

export default async function Home() {
  const cookieStore = await cookies();

  const authToken = cookieStore.get("auth_token");
  const refreshToken = cookieStore.get("refresh_token");

  const isAuthenticated = !!authToken && !!refreshToken;

  return (
    <main className="bg-[#F0F6FF] text-[#1E3A6E] overflow-x-hidden">
      {/* ===== GLOBAL STYLES ===== */}
      <style>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          overflow-x: hidden;
        }

        .blob-bg {
          position: absolute;
          border-radius: 9999px;
          filter: blur(80px);
          opacity: 0.35;
          pointer-events: none;
          z-index: 0;
        }

        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .phone-wrap {
          position: relative;
          width: 260px;
          margin: 0 auto;
          animation: floatY 4s ease-in-out infinite;
        }

        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-16px); }
        }

        .phone-frame {
          background: #fff;
          border-radius: 36px;
          box-shadow:
            0 40px 80px rgba(37,99,235,0.18),
            0 8px 24px rgba(0,0,0,0.08),
            inset 0 0 0 6px #1E3A6E;
          padding: 32px 16px 20px;
          position: relative;
          overflow: hidden;
        }

        .phone-notch {
          width: 70px;
          height: 12px;
          background: #1E3A6E;
          border-radius: 999px;
          margin: 0 auto 20px;
        }

        .list-item {
          display: flex;
          align-items: center;
          background: #F0F6FF;
          border-radius: 12px;
          padding: 10px 12px;
          margin-bottom: 8px;
          font-weight: 700;
          font-size: 0.85rem;
          color: #1E3A6E;
          gap: 8px;
          animation: slideIn 0.5s ease both;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .list-item:nth-child(1) {
          animation-delay: 0.1s;
        }

        .list-item:nth-child(2) {
          animation-delay: 0.25s;
        }

        .list-item:nth-child(3) {
          animation-delay: 0.4s;
        }

        .list-item:nth-child(4) {
          animation-delay: 0.55s;
        }

        .qty-badge {
          margin-left: auto;
          background: #2563EB;
          color: white;
          border-radius: 8px;
          padding: 2px 10px;
          font-size: 0.78rem;
        }

        .add-btn-phone {
          background: #22C55E;
          color: white;
          border-radius: 12px;
          padding: 8px 0;
          text-align: center;
          font-weight: 800;
          font-size: 0.9rem;
          margin-top: 12px;
          letter-spacing: 0.02em;
        }

        .btn-primary {
          background: #2563EB;
          color: white;
          font-weight: 800;
          padding: 14px 36px;
          border-radius: 14px;
          font-size: 1rem;
          letter-spacing: 0.02em;
          transition: all .2s ease;
          box-shadow: 0 4px 20px rgba(37,99,235,0.3);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .btn-primary:hover {
          background: #1D4ED8;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(37,99,235,0.4);
        }

        .btn-ghost {
          background: transparent;
          color: #2563EB;
          font-weight: 700;
          padding: 14px 36px;
          border-radius: 14px;
          font-size: 1rem;
          border: 2px solid #93C5FD;
          transition: all .2s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .btn-ghost:hover {
          background: #DBEAFE;
          transform: translateY(-2px);
        }

        .feat-card {
          background: white;
          border-radius: 20px;
          padding: 28px 24px;
          box-shadow: 0 2px 16px rgba(37,99,235,0.07);
          border: 1.5px solid #DBEAFE;
          transition: all .2s ease;
        }

        .feat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 32px rgba(37,99,235,0.14);
        }

        .icon-wrap {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }

        .step-num {
          font-size: 3rem;
          font-weight: 900;
          color: #DBEAFE;
          line-height: 1;
          min-width: 60px;
        }

        .testimonial-card {
          background: white;
          border-radius: 20px;
          padding: 28px;
          box-shadow: 0 2px 16px rgba(37,99,235,0.07);
          border: 1.5px solid #DBEAFE;
        }

        .star {
          color: #FBBF24;
        }
      `}</style>

      {/* ===== NAV ===== */}
      <nav className="sticky top-0 z-50 bg-[#F0F6FF]/90 backdrop-blur-xl border-b border-[#DBEAFE]">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* LOGO */}
          <div className="flex items-center gap-2">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
            >
              <rect
                width="32"
                height="32"
                rx="10"
                fill="#2563EB"
              />
              <rect
                x="8"
                y="10"
                width="16"
                height="2.5"
                rx="1.25"
                fill="white"
              />
              <rect
                x="8"
                y="15"
                width="12"
                height="2.5"
                rx="1.25"
                fill="white"
              />
              <rect
                x="8"
                y="20"
                width="9"
                height="2.5"
                rx="1.25"
                fill="white"
              />
            </svg>

            <span className="text-[1.25rem] font-black text-[#1E3A6E]">
              ByList
            </span>
          </div>

          {/* LINKS */}
          {!isAuthenticated && (
            <>
              <div className="hidden md:flex items-center gap-8 text-[#2563EB] font-bold text-[0.9rem]">
                <a
                  href="#funcionalidades"
                  className="hover:text-blue-800 transition-colors"
                >
                  Funcionalidades
                </a>

                <a
                  href="#como-funciona"
                  className="hover:text-blue-800 transition-colors"
                >
                  Como funciona
                </a>

                <a
                  href="#depoimentos"
                  className="hover:text-blue-800 transition-colors"
                >
                  Depoimentos
                </a>
              </div>

              <Link
                href="/login"
                className="btn-primary !px-6 !py-2.5 !text-[0.9rem]"
              >
                Começar grátis
              </Link>
            </>
          )}

          {/* PROFILE BUTTON */}
          {isAuthenticated && (
            <Link
              href="/profile"
              className="w-11 h-11 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] transition-all flex items-center justify-center shadow-lg shadow-blue-500/20"
            >
              <CgProfile className="text-white text-2xl" />
            </Link>
          )}
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="hero-section">
        <div
          className="blob-bg"
          style={{
            width: "500px",
            height: "500px",
            background: "#93C5FD",
            top: "-120px",
            left: "-180px",
          }}
        />

        <div
          className="blob-bg"
          style={{
            width: "400px",
            height: "400px",
            background: "#BFDBFE",
            bottom: "-80px",
            right: "-100px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-20 pb-16 w-full flex flex-col md:flex-row items-center gap-12">
          {/* TEXT */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] font-black leading-tight text-[#1E3A6E] mb-5">
              Suas compras,
              <br />
              <span className="text-[#2563EB]">organizadas</span>
              <br />
              de verdade.
            </h1>

            <p className="mb-8 text-[1.05rem] text-[#3B5998] max-w-[420px] leading-7 mx-auto md:mx-0">
              O <strong>ByList</strong> é o app de lista de compras mais simples
              e inteligente do Brasil. Adicione itens, ajuste quantidades e
              nunca esqueça nada no mercado de novo.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link
                href="/login"
                className="btn-primary"
              >
                Criar minha lista agora
              </Link>

              {!isAuthenticated && (
                <Link
                  href="/login"
                  className="btn-ghost"
                >
                  Ver como funciona
                </Link>
              )}
            </div>

            {/* SOCIAL PROOF */}
            <div className="mt-8 flex items-center gap-3 justify-center md:justify-start">
              <div className="flex mr-1">
                <img
                  src="https://i.pravatar.cc/32?img=1"
                  className="w-8 h-8 rounded-full border-2 border-white -mr-2"
                  alt=""
                />

                <img
                  src="https://i.pravatar.cc/32?img=5"
                  className="w-8 h-8 rounded-full border-2 border-white -mr-2"
                  alt=""
                />

                <img
                  src="https://i.pravatar.cc/32?img=9"
                  className="w-8 h-8 rounded-full border-2 border-white"
                  alt=""
                />
              </div>

              <span className="font-bold text-[0.85rem] text-[#3B5998]">
                +5.000 usuários já organizam suas compras com o ByList
              </span>
            </div>
          </div>

          {/* PHONE */}
          <div className="flex-1 flex justify-center">
            <div className="phone-wrap">
              <div className="phone-frame">
                <div className="phone-notch" />

                <div className="flex items-center gap-2 mb-4">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 32 32"
                    fill="none"
                  >
                    <rect
                      width="32"
                      height="32"
                      rx="10"
                      fill="#2563EB"
                    />
                    <rect
                      x="8"
                      y="10"
                      width="16"
                      height="2.5"
                      rx="1.25"
                      fill="white"
                    />
                    <rect
                      x="8"
                      y="15"
                      width="12"
                      height="2.5"
                      rx="1.25"
                      fill="white"
                    />
                    <rect
                      x="8"
                      y="20"
                      width="9"
                      height="2.5"
                      rx="1.25"
                      fill="white"
                    />
                  </svg>

                  <span className="font-black text-[0.85rem] text-[#1E3A6E]">
                    ByList
                  </span>
                </div>

                <p className="font-extrabold text-[0.9rem] text-[#1E3A6E] mb-3">
                  Lista de compras:
                </p>

                <div className="list-item">
                  <span>🥚</span>
                  Ovos
                  <span className="qty-badge">12</span>
                </div>

                <div className="list-item">
                  <span>🍝</span>
                  Macarrão
                  <span className="qty-badge">3</span>
                </div>

                <div className="list-item">
                  <span>🥛</span>
                  Leite
                  <span className="qty-badge">2</span>
                </div>

                <div className="list-item">
                  <span>🧀</span>
                  Queijo
                  <span className="qty-badge">1</span>
                </div>

                <div className="add-btn-phone">+ Adicionar item</div>
              </div>

              <div className="w-[180px] h-[18px] bg-[rgba(37,99,235,0.15)] rounded-full mx-auto mt-2 blur-md" />
            </div>
          </div>
        </div>

        {/* WAVE */}
        <div className="relative z-10">
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="block w-full"
          >
            <path
              d="M0 60 C360 0 1080 0 1440 60 L1440 60 L0 60Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section
        id="funcionalidades"
        className="bg-white py-20"
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#DBEAFE] border border-[#93C5FD] rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#2563EB] mb-4">
              Funcionalidades
            </div>

            <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-black text-[#1E3A6E]">
              Tudo que você precisa,
              <br />
              nada do que não precisa.
            </h2>

            <p className="text-[#3B5998] mt-3 text-base max-w-[480px] mx-auto">
              Simples, rápido e pensado para o dia a dia das compras no Brasil.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Adicione itens rapidinho",
                desc: "Nome, quantidade e pronto. Adicione qualquer produto à sua lista em segundos, sem complicação.",
              },
              {
                title: "Controle de quantidades",
                desc: "Botões de + e – para ajustar quantidades na hora. Sem digitar, sem errar.",
              },
              {
                title: "Perfil personalizado",
                desc: "Foto, nome de usuário e senha. Sua conta é sua — altere quando quiser.",
              },
              {
                title: "Listas organizadas",
                desc: "Visualize todos os itens de uma vez. Edite ou remova qualquer produto com um clique.",
              },
              {
                title: "Privacidade em primeiro lugar",
                desc: "Suas listas são suas. Controle de privacidade completo nas configurações de conta.",
              },
              {
                title: "Interface intuitiva",
                desc: "Navegação simples com menu lateral sempre acessível. Qualquer pessoa usa sem tutorial.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="feat-card"
              >
                <h3 className="text-[1.1rem] font-extrabold text-[#1E3A6E] mb-2">
                  {item.title}
                </h3>

                <p className="text-[0.9rem] text-[#6B84AC] leading-7">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      {!isAuthenticated && (
        <section className="bg-gradient-to-br from-[#1E3A6E] to-[#2563EB] py-20 px-6 text-center relative overflow-hidden">
          <div
            className="blob-bg"
            style={{
              width: "350px",
              height: "350px",
              background: "#60A5FA",
              top: "-100px",
              left: "-80px",
              opacity: 0.2,
            }}
          />

          <div
            className="blob-bg"
            style={{
              width: "280px",
              height: "280px",
              background: "#93C5FD",
              bottom: "-60px",
              right: "-60px",
              opacity: 0.15,
            }}
          />

          <div className="relative z-10 max-w-[540px] mx-auto">
            <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-black text-white mb-4">
              Pronto para nunca mais esquecer nada?
            </h2>

            <p className="text-[#BFDBFE] text-base mb-8 leading-7">
              Crie sua lista agora. É grátis, rápido e você começa em menos de 1
              minuto.
            </p>

            <Link
              href="/login"
              className="inline-flex items-center justify-center bg-white text-[#2563EB] font-black px-10 py-4 rounded-[14px] text-[1.05rem] transition-all hover:-translate-y-1 hover:shadow-2xl"
            >
              Começar grátis →
            </Link>
          </div>
        </section>
      )}

      {/* ===== FOOTER ===== */}
      <footer className="bg-[#1E3A6E] py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
            >
              <rect
                width="32"
                height="32"
                rx="10"
                fill="#60A5FA"
              />
              <rect
                x="8"
                y="10"
                width="16"
                height="2.5"
                rx="1.25"
                fill="white"
              />
              <rect
                x="8"
                y="15"
                width="12"
                height="2.5"
                rx="1.25"
                fill="white"
              />
              <rect
                x="8"
                y="20"
                width="9"
                height="2.5"
                rx="1.25"
                fill="white"
              />
            </svg>

            <span className="text-[1.15rem] font-black text-[#93C5FD]">
              ByList
            </span>
          </div>

          <p className="text-[0.85rem] text-[#60A5FA]">
            ©ByList — Lista de compras inteligente
          </p>

          {/* <div className="flex gap-5 text-[0.85rem] font-bold text-[#60A5FA]">
            <Link href="#">Privacidade</Link>
            <Link href="#">Termos</Link>
            <Link href="#">Contato</Link>
          </div> */}
        </div>
      </footer>
    </main>
  );
}

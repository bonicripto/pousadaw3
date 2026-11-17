import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import img1 from "@/assets/w3-1.jpg";
import img2 from "@/assets/w3-2.jpg";
import img3 from "@/assets/w3-3.jpg";
import img4 from "@/assets/w3-4.jpg";

const TITLE = "Pousada W3 — Caculé, Bahia";
const DESC =
  "Hotel Pousada W3 — hospedagem na Praça Cosme Santos Pereira, no centro de Caculé, Bahia. Reserve direto pelo WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WA = "https://wa.me/5577974001918";
const wa = (t: string) => `${WA}?text=${encodeURIComponent(t)}`;
const WA_PATH =
  "M12 2a10 10 0 00-8.6 15.1L2 22l5.1-1.3A10 10 0 1012 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.300c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5s.8 1.9.8 2c.1.1.1.3 0 .5l-.4.6-.4.5c-.1.1-.3.3-.1.6.1.3.7 1.2 1.6 1.9 1.1.9 2 1.1 2.3 1.3.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.3.6.4 0 .1 0 .4-.2.9z";
const WaIcon = ({ s = 18 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d={WA_PATH} /></svg>
);
const Check = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>
);
const Pin = ({ s = 15, w = 2 }: { s?: number; w?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w}><path d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></svg>
);
const ext = { target: "_blank", rel: "noopener" } as const;

function fmtBR(d: Date) {
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}
function maskDate(v: string) {
  const n = v.replace(/\D/g, "").slice(0, 8);
  if (n.length > 4) return `${n.slice(0, 2)}/${n.slice(2, 4)}/${n.slice(4)}`;
  if (n.length > 2) return `${n.slice(0, 2)}/${n.slice(2)}`;
  return n;
}
function parseBR(v: string) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v || "");
  if (!m) return null;
  const [, dd, mm, yy] = m.map(Number) as number[];
  const d = new Date(yy!, mm! - 1, dd!, 12);
  if (d.getDate() !== dd || d.getMonth() !== mm! - 1 || d.getFullYear() !== yy) return null;
  return d;
}

const DEFAULT_MSG = "Reserva direta com a pousada, sem intermediários — a confirmação é feita na conversa.";

function Brand({ label }: { label: string }) {
  return (
    <a className="brand" href="#topo" aria-label={label}>
      <span className="brand-mark">W3</span>
      <span className="brand-text"><strong>POUSADA W3</strong><span>CACULÉ · BAHIA</span></span>
    </a>
  );
}

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [ci, setCi] = useState("");
  const [co, setCo] = useState("");
  const [guests, setGuests] = useState("2");
  const [msg, setMsg] = useState(DEFAULT_MSG);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", on, { passive: true });
    on();
    setCi(fmtBR(new Date()));
    setCo(fmtBR(new Date(Date.now() + 86400000)));
    return () => window.removeEventListener("scroll", on);
  }, []);

  const onCiChange = () => {
    const d = parseBR(ci);
    if (!d) return;
    const out = parseBR(co);
    if (!out || out <= d) {
      const next = new Date(d);
      next.setDate(next.getDate() + 1);
      setCo(fmtBR(next));
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const dIn = parseBR(ci), dOut = parseBR(co);
    if (!dIn || !dOut || dOut <= dIn) {
      setMsg("Confira as datas: use o formato dia/mês/ano e deixe a saída depois da chegada.");
      document.getElementById(dIn ? "checkout" : "checkin")?.focus();
      return;
    }
    setMsg(DEFAULT_MSG);
    const n = Math.round((+dOut - +dIn) / 86400000);
    const text = `Olá! Quero consultar disponibilidade na Pousada W3.\nChegada: ${ci}\nSaída: ${co} (${n}${n === 1 ? " diária" : " diárias"})\nHóspedes: ${guests}`;
    window.open(wa(text), "_blank", "noopener");
  };

  const close = () => setMenu(false);
  const darkBorder = { borderColor: "rgba(240,233,219,.18)" };
  const faq = [
    ["Como faço uma reserva?", "Pelo WhatsApp (77) 97400-1918 ou pelo telefone. Escolha as datas no formulário no topo desta página que a mensagem já vai pronta — a pousada confirma a disponibilidade e o valor na conversa."],
    ["Quanto custa a diária?", "A W3 tem perfil de preço moderado para a região. O valor exato depende das datas e do número de hóspedes, e é informado na hora da consulta pelo WhatsApp."],
    ["A pousada tem restaurante?", "Sim, há restaurante no local. Para cardápio e horários do dia, confirme pelo WhatsApp antes de ir."],
    ["Onde exatamente fica a pousada?", "Na Praça Cosme Santos Pereira, nº 120A, no centro de Caculé/BA — a praça principal da cidade, com comércio e serviços ao redor."],
  ];

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="bar">
          <Brand label="Pousada W3 — início" />
          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#a-pousada">A Pousada</a>
            <a href="#quartos">Quartos</a>
            <a href="#restaurante">Restaurante</a>
            <a href="#cacule">Caculé</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className="header-actions">
            <a className="btn btn-ghost-light" href="tel:+5577974001918">77 97400-1918</a>
            <a className="btn btn-taupe" href="#quartos">Reservar</a>
            <button className="menu-btn" aria-label="Abrir menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>
        <nav className={`mobile-nav${menu ? " open" : ""}`} aria-label="Menu móvel">
          <a href="#a-pousada" onClick={close}>A Pousada</a>
          <a href="#quartos" onClick={close}>Quartos e reservas</a>
          <a href="#restaurante" onClick={close}>Restaurante</a>
          <a href="#cacule" onClick={close}>Caculé</a>
          <a href="#contato" onClick={close}>Contato e localização</a>
          <a href="tel:+5577974001918" onClick={close}>Ligar: (77) 97400-1918</a>
        </nav>
      </header>

      <main id="topo">
        <div className="hero">
          <div className="hero-media">
            <img src={img1} alt="Vista aérea de Caculé, Bahia, com os telhados da cidade e a lagoa em primeiro plano" />
          </div>
          <div className="hero-inner">
            <p className="hero-eyebrow">Hotel Pousada W3 · Caculé — BA</p>
            <h1>Pousada W3,<br />no coração<br />de <em>Caculé</em></h1>
            <p className="hero-sub">Hospedagem na Praça Cosme Santos Pereira, bem no centro da cidade — para quem vem a trabalho, a passeio ou de passagem pelo sudoeste baiano.</p>
            <div className="hero-meta">
              <span><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg> 5,0 no Facebook</span>
              <span><Pin /> Praça Cosme Santos Pereira, 120A</span>
              <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h10" /></svg> Restaurante no local</span>
            </div>

            <form className="booking" onSubmit={submit}>
              <div className="booking-grid">
                <div className="booking-field">
                  <label htmlFor="checkin">Chegada</label>
                  <input type="text" id="checkin" inputMode="numeric" autoComplete="off" placeholder="DD/MM/AAAA" aria-describedby="dateHint" required value={ci} onChange={(e) => setCi(maskDate(e.target.value))} onBlur={onCiChange} />
                </div>
                <div className="booking-field">
                  <label htmlFor="checkout">Saída</label>
                  <input type="text" id="checkout" inputMode="numeric" autoComplete="off" placeholder="DD/MM/AAAA" required value={co} onChange={(e) => setCo(maskDate(e.target.value))} />
                </div>
                <div className="booking-field">
                  <label htmlFor="guests">Hóspedes</label>
                  <select id="guests" value={guests} onChange={(e) => setGuests(e.target.value)}>
                    <option value="1">1 hóspede</option>
                    <option value="2">2 hóspedes</option>
                    <option value="3">3 hóspedes</option>
                    <option value="4">4 hóspedes</option>
                    <option value="5+">5 ou mais</option>
                  </select>
                </div>
              </div>
              <div className="booking-actions">
                <button type="submit" className="btn btn-taupe">Consultar disponibilidade</button>
                <a className="btn btn-wa" href={wa("Olá! Quero informações sobre hospedagem na Pousada W3.")} {...ext}><WaIcon /> WhatsApp direto</a>
              </div>
              <p className="booking-note" id="dateHint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l1.8 3.8L18 7.3l-3 2.8.8 4.1L12 12.2 8.2 14.2 9 10.1 6 7.3l4.2-.5z" /></svg>
                <span>{msg}</span>
              </p>
            </form>
          </div>
        </div>

        <div className="benefits">
          <div className="wrap benefits-row">
            <h2>Vale a pena reservar direto com a pousada.</h2>
            <div className="benefit-cards">
              <div className="benefit">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.5 8.5 0 01-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1121 11.5z" /></svg>
                <strong>Atendimento direto</strong>
                <span>Você fala com a própria pousada no WhatsApp, sem robôs e sem taxas de plataforma.</span>
              </div>
              <div className="benefit">
                <Pin s={26} w={1.6} />
                <strong>Na praça central</strong>
                <span>Praça Cosme Santos Pereira, 120A — comércio, serviços e a vida da cidade a poucos passos.</span>
              </div>
              <div className="benefit">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M5 3v7a2 2 0 002 2h0a2 2 0 002-2V3M7 3v18M17 3c-1.7 0-3 2.2-3 5 0 2 1 3 3 3v10M17 3v8" /></svg>
                <strong>Restaurante no local</strong>
                <span>A pousada conta com restaurante — refeição resolvida sem sair de onde você está hospedado.</span>
              </div>
              <div className="benefit">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M12 3v18M16.5 6.5c-.8-1-2.5-1.5-4.5-1.5-2.8 0-5 1.3-5 3.2 0 4.4 9.6 2.4 9.6 6.6 0 1.9-2.2 3.2-5.1 3.2-2 0-3.9-.6-4.9-1.7" /></svg>
                <strong>Preço moderado</strong>
                <span>Hospedagem de perfil econômico na região, com o valor da diária confirmado na reserva.</span>
              </div>
            </div>
          </div>
        </div>

        <section id="a-pousada">
          <div className="wrap about-grid">
            <figure className="about-photo" style={{ margin: 0 }}>
              <img src={img2} alt="Letreiro Eu Amo Caculé à beira da lagoa, em Caculé, Bahia" loading="lazy" />
              <figcaption>Lagoa de Caculé — a poucos minutos da pousada</figcaption>
            </figure>
            <div>
              <p className="kicker">A pousada</p>
              <div className="section-head" style={{ marginBottom: 18 }}>
                <h2>Uma pousada de cidade pequena, <em>do jeito que Caculé é</em></h2>
                <p>A Hotel Pousada W3 fica na praça principal de Caculé, no sudoeste da Bahia. É a hospedagem de quem conhece a cidade: endereço fácil de achar, atendimento de gente da terra e o movimento da praça logo ali na frente.</p>
              </div>
              <p style={{ color: "var(--ink-2)", margin: 0 }}>Caculé é ponto de passagem e de negócios para toda a microrregião — Guanambi, Caetité, Brumado e Licínio de Almeida estão a uma viagem curta. A W3 recebe quem vem trabalhar, visitar a família ou conhecer o sertão baiano com calma.</p>
              <ul className="fact-list">
                <li><span>Endereço</span><span>Praça Cosme Santos Pereira, 120A</span></li>
                <li><span>Cidade</span><span>Caculé — BA · CEP 46300-000</span></li>
                <li><span>Telefone / WhatsApp</span><span>(77) 97400-1918</span></li>
                <li><span>Avaliação no Facebook</span><span><span className="stars" aria-hidden="true">★★★★★</span> 5,0</span></li>
                <li><span>Comunidade</span><span>+1.000 seguidores no Facebook</span></li>
                <li><span>No local</span><span>Hospedagem e restaurante</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="rooms" id="quartos">
          <div className="wrap">
            <p className="kicker">Quartos e reservas</p>
            <div className="section-head">
              <h2>Consulte o quarto <em>para as suas datas</em></h2>
              <p>As fotos e os detalhes de cada quarto estão sendo atualizados. Enquanto isso, a disponibilidade e o valor da diária são confirmados em minutos pelo WhatsApp — é só dizer as datas e quantas pessoas vêm.</p>
            </div>
            <div className="room-layout">
              <div className="room-photo">
                <img src={img3} alt="Praça em Caculé ao entardecer, com prédios e comércio iluminados" loading="lazy" />
                <span className="tag">Praça Cosme Santos Pereira — onde fica a pousada</span>
              </div>
              <div className="inquiry">
                <h3>Como funciona a reserva</h3>
                <p>Sem motor de reserva e sem cadastro: a reserva da W3 é feita na conversa, direto com a pousada.</p>
                <ul>
                  <li><Check /><span>Escolha as datas no topo da página ou chame no WhatsApp</span></li>
                  <li><Check /><span>Receba os quartos disponíveis e o valor total da estadia</span></li>
                  <li><Check /><span>Confirme na hora e chegue direto à praça, no centro de Caculé</span></li>
                </ul>
                <a className="btn btn-wa" href={wa("Olá! Quero consultar quartos e diárias na Pousada W3.")} {...ext}><WaIcon /> Consultar quartos no WhatsApp</a>
                <p className="price-note">Diárias de perfil moderado — valor exato conforme datas e número de hóspedes.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="restaurante" style={{ background: "var(--bg-2)", paddingTop: 20 }}>
          <div className="wrap rest-grid">
            <div>
              <p className="kicker">Restaurante</p>
              <div className="section-head" style={{ marginBottom: 18 }}>
                <h2>Comer bem <em>sem sair da pousada</em></h2>
                <p>A W3 também é restaurante: quem se hospeda resolve a refeição no mesmo endereço, na praça. É o tipo de praticidade que faz diferença em viagem de trabalho ou com a família.</p>
              </div>
              <p style={{ color: "var(--ink-2)", margin: "0 0 24px" }}>Cardápio e horários de funcionamento são confirmados direto com a pousada — chame no WhatsApp para saber o que está sendo servido hoje e se o restaurante está aberto para não hóspedes.</p>
              <a className="btn btn-outline" href={wa("Olá! Quero informações sobre o restaurante da Pousada W3.")} {...ext}>Perguntar sobre o restaurante</a>
            </div>
            <div className="photo">
              <img src={img4} alt="Pôr do sol sobre a caatinga do sertão baiano, com cacto em primeiro plano" loading="lazy" />
            </div>
          </div>
        </section>

        <section id="cacule" style={{ background: "var(--bg-2)", paddingTop: 10 }}>
          <div className="wrap">
            <p className="kicker">O destino</p>
            <div className="section-head">
              <h2>Caculé, <em>sudoeste da Bahia</em></h2>
              <p>Cidade de lagoa, praça e pôr do sol de sertão. A W3 fica no ponto mais central dela — da porta da pousada você já está no meio de tudo.</p>
            </div>
            <div className="gallery">
              {[
                [img1, "Vista aérea de Caculé com a lagoa", "A cidade e a lagoa", "Vista aérea do centro de Caculé"],
                [img2, "Letreiro Eu Amo Caculé à beira da lagoa", "Eu amo Caculé", "O letreiro da lagoa, cartão-postal da cidade"],
                [img4, "Pôr do sol na caatinga baiana", "Sertão baiano", "A caatinga e o fim de tarde da região"],
              ].map(([src, alt, t, s]) => (
                <a key={t} className="g-card" href="#contato">
                  <img src={src} alt={alt} loading="lazy" />
                  <span className="cap"><strong>{t}</strong><span>{s}</span></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="loc" id="contato">
          <div className="wrap">
            <p className="kicker">Localização e contato</p>
            <div className="section-head">
              <h2>Chegar é <em style={{ color: "var(--taupe)" }}>fácil</em></h2>
              <p>Estamos na praça principal de Caculé. Salve o endereço, chame no WhatsApp ou abra a rota — como preferir.</p>
            </div>
            <div className="loc-grid">
              <div className="loc-card">
                <h3>Endereço</h3>
                <p><strong>Hotel Pousada W3</strong></p>
                <p>Praça Cosme Santos Pereira, 120A<br />Centro — Caculé/BA · CEP 46300-000</p>
                <a className="btn btn-light" href="https://www.google.com/maps/search/?api=1&query=-14.497196,-42.223757" {...ext}>Abrir rota no mapa</a>
              </div>
              <div className="loc-card">
                <h3>Fale com a pousada</h3>
                <p>Telefone e WhatsApp: <strong>(77) 97400-1918</strong></p>
                <p>Acompanhe a pousada: <strong>@pousadaw3</strong> no Facebook — mais de 1.000 seguidores da cidade e da região.</p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <a className="btn btn-wa" href={WA} {...ext}>WhatsApp</a>
                  <a className="btn btn-dark-ghost" href="https://facebook.com/pousadaw3" {...ext}>Facebook da pousada</a>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 64 }}>
              <h3 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: 30, margin: "0 0 8px" }}>Perguntas frequentes</h3>
              <div className="faq-list">
                {faq.map(([q, a]) => (
                  <details key={q} style={darkBorder}>
                    <summary style={{ color: "#f0e9db" }}>{q}</summary>
                    <p style={{ color: "#c9bfa9" }}>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <Brand label="Pousada W3" />
            <nav className="foot-links" aria-label="Rodapé">
              <a href="#a-pousada">A Pousada</a>
              <a href="#quartos">Quartos</a>
              <a href="#restaurante">Restaurante</a>
              <a href="#contato">Contato</a>
              <a href="https://facebook.com/pousadaw3" {...ext}>Facebook</a>
            </nav>
          </div>
          <div className="foot-note">
            <span>Hotel Pousada W3 · Praça Cosme Santos Pereira, 120A · Caculé/BA · (77) 97400-1918</span>
            <span>Fotos de Caculé: vista aérea, lagoa e praça da cidade.</span>
          </div>
        </div>
      </footer>

      <a className="wa-float" href={wa("Olá! Quero informações sobre a Pousada W3.")} {...ext} aria-label="Falar com a Pousada W3 no WhatsApp"><WaIcon s={29} /></a>
    </>
  );
}

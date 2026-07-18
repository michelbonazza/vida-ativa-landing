"use client";

import { useEffect, useState } from "react";

const whatsapp = "https://wa.me/5555999094012?text=Ol%C3%A1%21%20Vi%20o%20site%20da%20Vida%20Ativa%20e%20quero%20conhecer%20os%20planos.";

const modalities = [
  ["01", "Musculação", "Treino personalizado, equipamentos completos e professores por perto.", "Força • Saúde • Evolução"],
  ["02", "Aulas em grupo", "Dança, Legs on Fire, Power Arms e HardCore para treinar com energia.", "Energia • Diversão • Grupo"],
  ["03", "Personal", "Acompanhamento individual para transformar objetivo em rotina segura.", "Foco • Técnica • Resultado"],
  ["04", "Suplementos", "Praticidade para completar sua rotina, com benefício para alunos Master.", "Rotina • Praticidade • Benefício"],
];

const faqs = [
  ["Nunca treinei. Posso começar?", "Sim. Você recebe orientação e treino adaptado ao seu momento, objetivo e rotina. Não precisa chegar sabendo."],
  ["O treino é personalizado?", "Sim. O Plano Master inclui treino personalizado e avaliações físicas para acompanhar sua evolução."],
  ["Posso fazer aulas em grupo?", "Sim. A grade inclui dança, Legs on Fire, Power Arms e HardCore em diferentes dias da semana."],
  ["Como conheço a academia?", "Fale com a equipe pelo WhatsApp. Você recebe as condições atuais e combina sua primeira visita."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>

      <header>
        <a className="brand" href="#inicio" aria-label="Vida Ativa — início">
          <img src="/images/logo-vida-ativa.png" alt="" />
          <span><b>Vida Ativa</b><small>Academia</small></span>
        </a>
        <button className="menu" aria-label="Abrir menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><i/><i/></button>
        <nav className={menuOpen ? "open" : ""}>
          <a href="#modalidades" onClick={closeMenu}>Modalidades</a>
          <a href="#estrutura" onClick={closeMenu}>Estrutura</a>
          <a href="#horarios" onClick={closeMenu}>Horários</a>
          <a href="#plano" onClick={closeMenu}>Plano</a>
          <a href="#contato" onClick={closeMenu}>Contato</a>
          <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Falar no WhatsApp</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-inner" id="conteudo">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow"><i/> Academia em Horizontina</p>
            <h1>Seu ritmo.<br/>Seu treino.<br/><em>Sua vida ativa.</em></h1>
            <p className="lead">Mais de 20 anos ajudando pessoas da região a ganhar força, saúde e disposição com acompanhamento de verdade.</p>
            <div className="actions">
              <a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">Quero começar agora</a>
              <a className="text-link" href="#modalidades">Ver modalidades <span>+</span></a>
            </div>
            <div className="proof">
              <div><strong>+20</strong><span>anos transformando vidas</span></div>
              <div><strong>6</strong><span>dias por semana</span></div>
              <div><strong>4</strong><span>formas de cuidar de você</span></div>
            </div>
          </div>
          <div className="hero-visual" data-reveal>
            <div className="hero-photo"><img src="/images/treino-acompanhado.jpg" alt="Professor orientando aluno durante exercício na Vida Ativa"/></div>
            <div className="float top"><i/><span><small>Você não treina sozinho</small><b>Professor por perto</b></span></div>
            <div className="float bottom"><b>+ energia</b><small>para sua rotina</small></div>
          </div>
        </div>
      </section>

      <div className="strip"><span>Treino personalizado</span><i/><span>Avaliação física</span><i/><span>Aulas em grupo</span><i/><span>Comunidade local</span></div>

      <section className="section modalities" id="modalidades">
        <div className="section-head" data-reveal>
          <div><p className="eyebrow dark"><i/> Escolha seu movimento</p><h2>Um lugar para cada objetivo.</h2></div>
          <p>Comece do seu jeito. Nossa equipe encontra a atividade certa e transforma meta em rotina.</p>
        </div>
        <div className="modality-grid">
          {modalities.map(([number, title, text, tag]) => (
            <article className="modality-card" key={title} data-reveal>
              <div><span>{number}</span><b>+</b></div>
              <h3>{title}</h3><p>{text}</p><small>{tag}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="section experience" id="estrutura">
        <div className="experience-grid">
          <div className="experience-photo" data-reveal>
            <img src="/images/aulas-em-grupo.jpg" alt="Turma reunida após aula em grupo na Vida Ativa"/>
            <span><b>Gente de verdade.</b><small>Evolução de verdade.</small></span>
          </div>
          <div data-reveal>
            <p className="eyebrow dark"><i/> Mais que equipamento</p>
            <h2>Ambiente que faz você querer voltar.</h2>
            <p className="big-copy">Academia boa não é só máquina. É orientação, acolhimento e gente que comemora sua constância.</p>
            <div className="benefits">
              <div><b>01</b><span><strong>Orientação segura</strong>Professores presentes para ensinar e ajustar.</span></div>
              <div><b>02</b><span><strong>Treino que cabe na rotina</strong>Horários amplos e acesso seis dias por semana.</span></div>
              <div><b>03</b><span><strong>Resultados acompanhados</strong>Avaliações físicas para enxergar evolução.</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section schedule" id="horarios">
        <div className="section-head" data-reveal>
          <div><p className="eyebrow"><i/> Organize sua semana</p><h2>Horários para entrar em movimento.</h2></div>
          <p>Musculação de segunda a sábado. Aulas coletivas entre manhã e noite.</p>
        </div>
        <div className="schedule-grid">
          <div className="opening" data-reveal>
            <p>Horário da musculação</p><div><strong>06h</strong><span>até</span><strong>21h</strong></div><small>Segunda a quinta</small>
            <ul><li><span>Sexta</span><b>06h — 19h30</b></li><li><span>Sábado</span><b>09h — 11h / 14h — 16h</b></li><li><span>Feriados</span><b>16h — 19h</b></li></ul>
          </div>
          <div className="classes" data-reveal>
            <div className="class-head"><span>Dia</span><span>Manhã</span><span>Tarde</span><span>Noite</span></div>
            <div><b>Seg</b><span>Dança · 7h30</span><span>Dança · 17h30</span><span>Legs on Fire · 18h30</span></div>
            <div><b>Ter</b><span>—</span><span>—</span><span>Power Arms · 18h30</span></div>
            <div><b>Qua</b><span>Dança · 7h30</span><span>Dança · 17h30</span><span>HardCore · 18h30</span></div>
            <div><b>Qui</b><span>—</span><span>—</span><span>Legs on Fire · 18h30</span></div>
            <div><b>Sex</b><span>Dança · 7h30</span><span>—</span><span>Dança · 18h15</span></div>
            <small>Grade observada em julho de 2026. Confirme alterações pelo WhatsApp.</small>
          </div>
        </div>
      </section>

      <section className="section plan" id="plano">
        <div className="plan-shell" data-reveal>
          <div className="plan-main"><p className="eyebrow"><i/> Plano mais completo</p><h2>Master</h2><p>Mais liberdade para treinar. Mais recursos para evoluir.</p><div className="price"><sup>R$</sup><b>135</b><span>,00<small>por mês</small></span></div><small>Valor observado em julho de 2026. Consulte condições atuais.</small></div>
          <div className="plan-benefits"><ul><li><span>01</span>Treino personalizado</li><li><span>02</span>Avaliações físicas inclusas</li><li><span>03</span>Ginástica, funcional, localizada e dança</li><li><span>04</span>Acesso ilimitado, seis dias por semana</li><li><span>05</span>Três acessos mensais para convidados</li><li><span>06</span>Descontos em parceiros e suplementos</li></ul><a className="button light" href={whatsapp} target="_blank" rel="noreferrer">Quero conhecer o Master</a></div>
        </div>
      </section>

      <section className="section community">
        <div className="community-grid">
          <div data-reveal><p className="eyebrow dark"><i/> Vida Ativa por dentro</p><h2>Treino aproxima. Comunidade impulsiona.</h2><p>A melhor rotina é aquela que você mantém. Amigos, equipe e aulas deixam cada passo mais leve.</p><a className="text-link dark-link" href="https://www.instagram.com/academiavidaativahz/" target="_blank" rel="noreferrer">Ver Instagram <span>+</span></a></div>
          <div className="community-photos" data-reveal><img src="/images/comunidade-vida-ativa.jpg" alt="Alunos reunidos na academia"/><img src="/images/campanha-amigos.jpg" alt="Campanha Dia do Amigo Vida Ativa"/></div>
        </div>
      </section>

      <section className="section faq">
        <div className="faq-grid">
          <div data-reveal><p className="eyebrow dark"><i/> Dúvidas comuns</p><h2>Começar pode ser simples.</h2><p>Informação certa tira insegurança do caminho. O resto, a equipe ensina.</p></div>
          <div data-reveal>{faqs.map(([question, answer], index) => <div className={openFaq === index ? "faq-item active" : "faq-item"} key={question}><button aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span><i>+</i></button><div><p>{answer}</p></div></div>)}</div>
        </div>
      </section>

      <section className="contact" id="contato">
        <div data-reveal><p className="eyebrow"><i/> Seu próximo passo</p><h2>Uma conversa.<br/>Um treino.<br/><em>Uma nova rotina.</em></h2></div>
        <div className="contact-card" data-reveal><p>Fale com nossa equipe, conheça os planos e combine sua visita.</p><a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">Chamar no WhatsApp</a><div><a href="tel:+5555999094012"><small>Telefone</small><b>(55) 99909-4012</b></a><a href="https://maps.google.com/?q=Rua+Uruguai+1241+Horizontina+RS" target="_blank" rel="noreferrer"><small>Endereço</small><b>Rua Uruguai, 1241 · Centro · Horizontina/RS</b></a></div></div>
      </section>

      <footer><a className="brand" href="#inicio"><img src="/images/logo-vida-ativa.png" alt=""/><span><b>Vida Ativa</b><small>Academia</small></span></a><p>+20 anos transformando vidas na região.</p><div><a href="https://www.instagram.com/academiavidaativahz/" target="_blank" rel="noreferrer">Instagram</a><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></div></footer>
      <a className="mobile-cta" href={whatsapp} target="_blank" rel="noreferrer">Falar no WhatsApp</a>
    </main>
  );
}

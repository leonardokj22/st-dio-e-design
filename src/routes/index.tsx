import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowRight, CalendarDays, Clock3, Heart, Menu, MessageCircle, Scissors, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { StudioBooking } from "@/components/studio-booking";
import { categories, filterServices, type Category, type Service } from "@/lib/studio-demo";
import hair from "@/assets/studio-hair.asset.json";
import nails from "@/assets/studio-nails.asset.json";
import beauty from "@/assets/studio-beauty.asset.json";

const images = { hair: hair.url, nails: nails.url, beauty: beauty.url };
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Serviços e agendamento | stúdio e design" },
    { name: "description", content: "Descubra cuidados para cabelo, unhas e beleza no stúdio e design. Escolha um serviço e experimente a jornada de agendamento." },
    { property: "og:title", content: "stúdio e design — Seu momento de cuidado" },
    { property: "og:description", content: "Cabelo, unhas e estética: encontre seu próximo cuidado e escolha um horário em nossa experiência demonstrativa." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Brand() { return <span className="brand"><span className="brand-name">stúdio e design<span aria-hidden="true">.</span></span><span className="brand-subtitle">Beleza em sua essência</span></span>; }

function Index() {
  const [category, setCategory] = useState<Category>("Todos os serviços");
  const [selected, setSelected] = useState<Service | null>(null);
  const [overlay, setOverlay] = useState<"gallery" | "contact" | "menu" | null>(null);
  const catalog = useRef<HTMLElement>(null);
  function goToServices() { setOverlay(null); catalog.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }
  return <>
    <header className="studio-header"><div className="studio-container header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Navegação principal"><Button variant="ghost" className="nav-active" onClick={goToServices}>Serviços</Button><Button variant="ghost" onClick={() => setOverlay("gallery")}>Nossos resultados</Button><Button variant="ghost" onClick={() => setOverlay("contact")}>Fale com a gente</Button></nav>
      <div className="header-actions"><Button onClick={goToServices}><CalendarDays /> Agendar horário</Button></div>
      <Button variant="ghost" size="icon" className="mobile-menu" aria-label="Abrir menu" onClick={() => setOverlay("menu")}><Menu /></Button>
    </div></header>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <img src={hair.url} className="hero-image" alt="Cabelo longo com ondas e brilho em um ambiente de salão" fetchPriority="high" />
        <div className="hero-content studio-container"><div className="hero-copy">
          <span className="eyebrow">SEU TEMPO. SUA BELEZA. SEU MOMENTO.</span>
          <h1 id="hero-title">stúdio e design<br /><em>Beleza que é sua.</em></h1>
          <p>Um novo visual ou uma pausa para se cuidar. Encontre o cuidado que combina com você.</p>
          <div className="hero-buttons"><Button size="lg" onClick={goToServices}>Escolher meu cuidado <ArrowRight /></Button><Button variant="ghost" onClick={() => setOverlay("gallery")}>Conheça os resultados <ArrowRight /></Button></div>
          <span className="hero-note"><Heart size={13} /> Cuidado nos detalhes. Beleza na sua essência.</span>
        </div></div>
      </section>
      <div className="values-band"><div className="studio-container values-inner"><span className="value-item"><Sparkles /> Beleza que respeita sua identidade</span><span className="value-item"><Scissors /> Cuidado em cada detalhe</span><span className="value-item"><CalendarDays /> Seu próximo momento de autocuidado</span></div></div>
      <section ref={catalog} className="studio-container services-section" aria-labelledby="services-title">
        <div className="section-heading"><div><span className="eyebrow">FEITO PARA VOCÊ</span><h2 id="services-title">Qual é o seu cuidado de hoje?</h2><p>Escolha um serviço. O próximo momento é todo seu.</p></div><span className="catalog-note"><ShieldCheck size={14} /> Experiência demonstrativa</span></div>
        <div className="category-filters" role="group" aria-label="Filtrar serviços por categoria">{categories.map((item) => <Button variant="filter" key={item} data-active={category === item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item === "Cabelo" && <Scissors />}{item === "Unhas" && <Heart />}{item === "Beleza e estética" && <Sparkles />}{item}</Button>)}</div>
        <div className="service-grid">{filterServices(category).map((service) => <article key={service.id} className="service-card">
          <div className="service-card-image"><img src={images[service.image]} alt={service.image === "hair" ? "Resultado ilustrativo de cabelo com ondas e brilho" : service.image === "nails" ? "Manicure ilustrativa com esmaltação rosé" : "Retrato ilustrativo de cuidado facial e sobrancelhas"} className={`image-${service.image}`} loading="lazy" /><span className="category-tag">{service.category}</span></div>
          <div className="service-card-body"><h3>{service.name}</h3><p>{service.description}</p><div className="service-card-bottom"><span className="duration"><Clock3 size={13} /> {service.duration} min</span><Button variant="ghost" aria-label={`Conhecer ${service.name}`} onClick={() => setSelected(service)}>Quero esse cuidado <ArrowRight /></Button></div></div>
        </article>)}</div>
      </section>
    </main>
    <footer className="studio-footer"><div className="studio-container footer-inner"><Brand /><p>Imagens ilustrativas · Horários de exemplo · Nenhuma reserva real</p><span className="text-xs text-muted-foreground">Feito para cuidar de você.</span></div></footer>
    {selected && <StudioBooking key={selected.id} service={selected} image={images[selected.image]} onClose={() => setSelected(null)} />}
    <Dialog open={overlay !== null} onOpenChange={(open) => { if (!open) setOverlay(null); }}><DialogContent className={overlay === "gallery" ? "gallery-dialog" : ""}>
      {overlay === "gallery" ? <><span className="eyebrow">BELEZA NOS DETALHES</span><DialogTitle>Inspirações para seu próximo cuidado</DialogTitle><DialogDescription>Imagens ilustrativas de cabelo, unhas e beleza. Não representam trabalhos reais do salão.</DialogDescription><div className="gallery-grid">{([{ image: "hair", name: "Movimento e brilho" }, { image: "nails", name: "Delicadeza em cada detalhe" }, { image: "beauty", name: "Sua beleza natural" }] as const).map((item) => <figure key={item.image}><img src={images[item.image]} alt={item.name} className={`image-${item.image}`} /><figcaption>{item.name}</figcaption></figure>)}</div><Button onClick={goToServices}>Escolher um serviço <ArrowRight /></Button></> : overlay === "contact" ? <><MessageCircle className="text-primary" /><DialogTitle>Vamos conversar?</DialogTitle><DialogDescription>O contato por WhatsApp será disponibilizado na próxima etapa. Por enquanto, você pode conhecer os serviços e experimentar a escolha de um horário, sem enviar seus dados.</DialogDescription><Button onClick={goToServices}>Conhecer os serviços <ArrowRight /></Button></> : <><DialogTitle>stúdio e design</DialogTitle><DialogDescription>Seu próximo momento de cuidado.</DialogDescription><Button variant="ghost" onClick={goToServices}>Serviços</Button><Button variant="ghost" onClick={() => setOverlay("gallery")}>Nossos resultados</Button><Button variant="ghost" onClick={() => setOverlay("contact")}>Fale com a gente</Button><Button onClick={goToServices}><CalendarDays /> Agendar horário</Button></>}
    </DialogContent></Dialog>
  </>;
}

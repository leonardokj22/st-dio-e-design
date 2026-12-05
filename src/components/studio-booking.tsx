import { useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock3, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { demoDates, demoSlots, isValidIntent, type Service } from "@/lib/studio-demo";

export function StudioBooking({ service, image, onClose }: { service: Service; image: string; onClose: () => void }) {
  const [step, setStep] = useState<"detail" | "booking" | "confirmed">("detail");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [error, setError] = useState("");
  const chosenDate = demoDates.find((item) => item.id === date);
  return <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}><DialogContent className="booking-dialog">
    {step === "detail" ? <>
      <img src={image} alt={service.name} className={`detail-image image-${service.image}`} />
      <span className="eyebrow">{service.category}</span>
      <DialogTitle>{service.name}</DialogTitle>
      <DialogDescription>{service.description}</DialogDescription>
      <div className="detail-duration"><Clock3 size={16} /> Aproximadamente {service.duration} minutos</div>
      <Button size="lg" onClick={() => setStep("booking")}>Escolher meu horário <ArrowRight /></Button>
      <p className="demo-note">Agendamento demonstrativo · sem reserva real</p>
    </> : step === "booking" ? <>
      <Button variant="ghost" size="sm" className="back-control" onClick={() => setStep("detail")}><ArrowLeft /> Voltar ao serviço</Button>
      <span className="eyebrow">UM MOMENTO PARA VOCÊ</span>
      <DialogTitle>Escolha seu horário</DialogTitle>
      <DialogDescription>{service.name} · {service.duration} min</DialogDescription>
      <form onSubmit={(event) => { event.preventDefault(); if (!isValidIntent(name, whatsapp, date, time)) { setError("Selecione uma data e um horário. Informe seu nome e WhatsApp com DDD (10 ou 11 dígitos)."); return; } setError(""); setStep("confirmed"); }} className="booking-form">
        <fieldset><legend><CalendarDays size={17} /> Dezembro de 2026</legend><div className="date-grid">{demoDates.map((item) => <Button key={item.id} type="button" variant="slot" className="date-option" data-active={date === item.id} aria-pressed={date === item.id} aria-label={item.label} onClick={() => { setDate(item.id); setTime(""); }}><span>{item.weekday}</span><strong>{item.day}</strong></Button>)}</div></fieldset>
        <fieldset><legend><Clock3 size={17} /> Horários disponíveis</legend><div className="time-grid">{demoSlots.map((slot) => <Button key={slot} type="button" variant="slot" data-active={time === slot} aria-pressed={time === slot} disabled={!date} onClick={() => setTime(slot)}>{slot}</Button>)}</div></fieldset>
        <label htmlFor="booking-name">Seu nome<Input id="booking-name" autoComplete="name" placeholder="Como podemos chamar você?" value={name} onChange={(event) => setName(event.target.value)} required /></label>
        <label htmlFor="booking-whatsapp">WhatsApp com DDD<Input id="booking-whatsapp" type="tel" autoComplete="tel" placeholder="(11) 99999-9999" value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} required /></label>
        {error && <p role="alert" className="text-destructive text-sm">{error}</p>}
        <p className="demo-notice"><ShieldCheck size={18} /> Datas e horários de exemplo. Nenhum dado será enviado ao salão.</p>
        <Button type="submit" size="lg" className="w-full">Confirmar intenção de agendamento <ArrowRight /></Button>
      </form>
    </> : <div className="confirmation">
      <span className="confirmation-icon"><Check /></span>
      <span className="eyebrow">DEMONSTRAÇÃO CONCLUÍDA</span>
      <DialogTitle>Seu momento está escolhido!</DialogTitle>
      <DialogDescription>{name.trim()}, esta é uma confirmação demonstrativa. Nenhum horário foi reservado e nenhuma mensagem foi enviada.</DialogDescription>
      <dl className="booking-summary"><div><dt>Serviço</dt><dd>{service.name}</dd></div><div><dt>Data</dt><dd>{chosenDate?.label}</dd></div><div><dt>Horário</dt><dd>{time} · São Paulo</dd></div><div><dt>WhatsApp</dt><dd>{whatsapp}</dd></div></dl>
      <Button size="lg" onClick={onClose}>Voltar aos serviços <ArrowRight /></Button>
    </div>}
  </DialogContent></Dialog>;
}
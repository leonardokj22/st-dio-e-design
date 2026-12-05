export const categories = ["Todos os serviços", "Cabelo", "Unhas", "Beleza e estética"] as const;
export type Category = (typeof categories)[number];
export type Service = { id: string; name: string; category: Exclude<Category, "Todos os serviços">; duration: number; description: string; image: "hair" | "nails" | "beauty" };
export const services: Service[] = [
  { id: "corte", name: "Corte & finalização", category: "Cabelo", duration: 60, description: "Um corte que valoriza seus traços, com lavagem e finalização para realçar a beleza dos seus fios.", image: "hair" },
  { id: "manicure", name: "Manicure & cuidado", category: "Unhas", duration: 45, description: "Cuidado com as cutículas, formato e esmaltação. Um momento de atenção aos detalhes, do começo ao fim.", image: "nails" },
  { id: "sobrancelhas", name: "Design de sobrancelhas", category: "Beleza e estética", duration: 30, description: "Design personalizado que respeita o formato do seu rosto e destaca a expressão do seu olhar.", image: "beauty" },
  { id: "hidratacao", name: "Hidratação & brilho", category: "Cabelo", duration: 45, description: "Um ritual de hidratação para recuperar a maciez, o movimento e o brilho natural dos cabelos.", image: "hair" },
  { id: "pedicure", name: "Pedicure & bem-estar", category: "Unhas", duration: 45, description: "Cuidado delicado para os pés, com preparação das unhas e esmaltação à sua escolha.", image: "nails" },
  { id: "pele", name: "Limpeza de pele", category: "Beleza e estética", duration: 60, description: "Cuidado facial com limpeza e hidratação para deixar a pele fresca, macia e renovada.", image: "beauty" },
];
export const demoDates = [
  { id: "2026-12-07", day: "07", weekday: "SEG", label: "7 de dezembro de 2026" },
  { id: "2026-12-08", day: "08", weekday: "TER", label: "8 de dezembro de 2026" },
  { id: "2026-12-09", day: "09", weekday: "QUA", label: "9 de dezembro de 2026" },
  { id: "2026-12-10", day: "10", weekday: "QUI", label: "10 de dezembro de 2026" },
  { id: "2026-12-11", day: "11", weekday: "SEX", label: "11 de dezembro de 2026" },
];
export const demoSlots = ["09:00", "10:30", "14:00", "15:30"];
export function filterServices(category: Category) {
  return category === "Todos os serviços" ? services : services.filter((service) => service.category === category);
}
export function isValidIntent(name: string, whatsapp: string, date: string, time: string) {
  return name.trim().length >= 2 && /^\d{10,11}$/.test(whatsapp.replace(/\D/g, "")) && demoDates.some((item) => item.id === date) && demoSlots.includes(time);
}
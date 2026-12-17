
export interface GuideInput { aqi: number; sensitive?: boolean; activity?: string }
export interface Decision { id: string; level: string; reason: string }
export function category(aqi: number): string {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy for sensitive groups";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very unhealthy";
  return "Hazardous";
}
export function guide(input: GuideInput) {
  const aqi = Number(input.aqi);
  if (!Number.isFinite(aqi) || aqi < 0 || aqi > 500) throw new Error("aqi must be between 0 and 500");
  const sensitive = Boolean(input.sensitive);
  const activity = String(input.activity || "walk");
  const eff = sensitive ? aqi + 25 : aqi; // sensitive groups act one band earlier
  const d: Decision[] = [
    { id: "ventilate", level: eff <= 50 ? "go" : eff <= 150 ? "caution" : "avoid",
      reason: eff <= 50 ? "Outdoor air is clean; open windows freely." : eff <= 150 ? "Ventilate briefly at cleaner hours, then close." : "Keep windows closed; outdoor air would worsen indoor air." },
    { id: "filter", level: eff <= 50 ? "caution" : "go",
      reason: eff <= 50 ? "Filtering is optional today." : "Run a HEPA filter in the room you use most." },
    { id: "exercise", level: eff <= 100 ? "go" : eff <= 150 ? "caution" : "avoid",
      reason: eff <= 100 ? `Outdoor ${activity} is fine for most people.` : eff <= 150 ? `Shorten the ${activity}, lower intensity, avoid busy roads.` : `Move the ${activity} indoors today.` },
    { id: "mask", level: eff <= 100 ? "caution" : "go",
      reason: eff <= 100 ? "Mask optional outdoors." : "Wear a well-fitted mask outdoors, especially near traffic." },
  ];
  return { date: "2026-12-17", aqi, category: category(aqi), sensitive, activity, decisions: d,
    summary: `${category(aqi)} air (AQI ${aqi})${sensitive ? ", sensitive profile" : ""}: ` + d.map((x) => `${x.id}=${x.level}`).join(", ") };
}
export const DEMO: GuideInput = { aqi: 132, sensitive: true, activity: "run" };
export function graficoSVG(): string {
  const rows = [30, 80, 132, 185].map((aqi, i) => {
    const g = guide({ aqi, sensitive: false });
    const go = g.decisions.filter((x) => x.level === "go").length;
    const y = 90 + i * 76;
    return `<text x="40" y="${y}" font-size="17" fill="#a9b7c9">AQI ${aqi} — ${g.category}</text><rect x="40" y="${y + 10}" width="560" height="22" rx="11" fill="#ffffff22"/><rect x="40" y="${y + 10}" width="${go * 140}" height="22" rx="11" fill="#6ee7b7"/><text x="620" y="${y + 28}" font-size="20" font-weight="bold" fill="#6ee7b7">${go}/4 go</text>`;
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" font-family="sans-serif">\n<rect width="800" height="420" fill="#070b14"/><text x="40" y="48" font-size="26" font-weight="bold" fill="#e8eef7">ARA 1021 — decisions that say go, by AQI</text>\n${rows}\n</svg>\n`;
}

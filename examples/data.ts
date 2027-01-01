/** Sample data for Quayside, an invented product. Every name and amount is fictional. */
export type Boat = { name: string; owner: string; length: number; draught: number };
export type Berth = { id: string; pontoon: "A" | "B" | "C"; side: "north" | "south"; maxLength: number; depth: number; state: "occupied" | "free" | "arriving" | "closed"; boat?: Boat; until?: string };

const boats: [string, string, number, number][] = [
  ["Kittiwake", "R. Osei", 6.8, 0.9], ["Little Auk", "Morwenna Pike", 5.9, 0.7], ["Tansy", "J. Halloran", 7.2, 1.1], ["Bold Venture", "Desmond Achterberg", 7.6, 1.2], ["Pipit", "Ines Carvalho", 6.1, 0.8], ["Second Wind", "The Farrows", 7.4, 1.3], ["Marram", "Yusuf Demir", 6.5, 1.0],
  ["Isla Grey", "Catriona Bell", 9.8, 1.6], ["Wandering Star", "Tomasz Wilk", 11.2, 1.9], ["Fulmar", "P. Lindqvist", 8.9, 1.4], ["Thistledown", "Agnes Moreau", 10.4, 1.7], ["Northern Lass", "Saltmere Sea School", 11.6, 2.0], ["Curlew", "Bea Whitlock", 9.1, 1.5], ["Corrigan", "Liam Corrigan", 10.9, 1.8],
  ["Halcyon", "Halden Freight", 14.2, 2.4], ["Sable Isle", "Noor Rahimi", 13.1, 2.2], ["Meridian", "G. Abernathy", 14.6, 2.5], ["Vesper", "Oluwaseun Ade", 12.8, 2.1],
];

const spec = { A: { maxLength: 8, depth: 1.8 }, B: { maxLength: 12, depth: 2.4 }, C: { maxLength: 15, depth: 3.2 } };
// One character per berth: o occupied, f free, r arriving today, d left this morning, x closed for repair.
const layout: Record<"A" | "B" | "C", [string, string]> = { A: ["odfoorof", "ofooxofo"], B: ["doofoofo", "oroofooo"], C: ["ofoor", "oofoo"] };
const arrivals: Boat[] = [
  { name: "Sanderling", owner: "Hugh Tranter", length: 7.1, draught: 1.1 },
  { name: "Aurelie", owner: "Mireille Stassen", length: 10.7, draught: 1.8 },
  { name: "Marguerite", owner: "Anselm Voss", length: 13.9, draught: 2.1 },
];

const toBoat = ([name, owner, length, draught]: (typeof boats)[number]): Boat => ({ name, owner, length, draught });
const departed: Boat[] = [];

export const berths: Berth[] = (["A", "B", "C"] as const).flatMap((pontoon) => {
  const pool = boats.filter(([, , length]) => length <= spec[pontoon].maxLength && length > (pontoon === "A" ? 0 : pontoon === "B" ? 8 : 12));
  let taken = 0;
  return layout[pontoon].flatMap((row, side) =>
    [...row].map((mark, index): Berth => {
      const base = { id: `${pontoon}${side * row.length + index + 1}`, pontoon, side: side ? ("south" as const) : ("north" as const), ...spec[pontoon] };
      if (mark === "f") return { ...base, state: "free" };
      if (mark === "d") { departed.push(toBoat(pool[taken++ % pool.length]!)); return { ...base, state: "free" }; }
      if (mark === "x") return { ...base, state: "closed" };
      if (mark === "r") return { ...base, state: "arriving", boat: arrivals["ABC".indexOf(pontoon)]!, until: "17 May" };
      const pick = pool[taken++ % pool.length]!;
      const repeat = taken > pool.length ? ` ${["II", "III"][Math.floor((taken - 1) / pool.length) - 1]}` : "";
      return { ...base, state: "occupied", boat: { name: pick[0] + repeat, owner: pick[1], length: pick[2], draught: pick[3] }, until: ["Season", "Season", "21 May", "Season", "2 June"][index % 5] };
    }),
  );
});

export const fits = (berth: Berth, length: number, draught: number) => berth.state === "free" && berth.maxLength >= length && berth.depth >= draught + 0.3;

/** Depth over the entrance sill today, in metres. High water is at 07:10. */
export const depthAt = (hour: number) => 3.9 + 2.1 * Math.cos((2 * Math.PI * (hour - 7.17)) / 12.42);
export const tide = Array.from({ length: 73 }, (_, index) => ({ x: 6 + index * 0.25, y: depthAt(6 + index * 0.25) }));
export const now = 10 + 40 / 60;
export const clock = (hour: number) => {
  const minutes = Math.round(hour * 60);
  return `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
};
/** The times between 06:00 and midnight when a boat needing `depth` can't cross the sill. */
export function shutWindows(depth: number) {
  const windows: { from: number; to: number }[] = [];
  let open = true;
  for (let minute = 6 * 60; minute <= 24 * 60; minute++) {
    const hour = minute / 60;
    const shut = depthAt(hour) < depth;
    if (shut && open) windows.push({ from: hour, to: hour });
    else if (shut) windows.at(-1)!.to = hour;
    open = !shut;
  }
  return windows;
}

export type Movement = { time: number; boat: Boat; kind: "arrival" | "departure"; berth: string; status: "expected" | "done" };
const berthFor = (boat: Boat) => berths.find((berth) => berth.boat === boat)!.id;
const [littleAuk, islaGrey] = departed as [Boat, Boat];
export const movements: Movement[] = [
  { time: 7.5, boat: islaGrey, kind: "departure", berth: "B1", status: "done" },
  { time: 9.25, boat: littleAuk, kind: "departure", berth: "A2", status: "done" },
  { time: 11.25, boat: arrivals[0]!, kind: "arrival", berth: berthFor(arrivals[0]!), status: "expected" },
  { time: 13.5, boat: arrivals[2]!, kind: "arrival", berth: berthFor(arrivals[2]!), status: "expected" },
  { time: 16.75, boat: arrivals[1]!, kind: "arrival", berth: berthFor(arrivals[1]!), status: "expected" },
];

export type InvoiceStatus = "overdue" | "due" | "paid" | "draft";
export type Invoice = { id: string; customer: string; boat: string; amount: number; issued: string; due: string; status: InvoiceStatus; reminded?: string; lines: [string, number][] };
const day = (offset: number) => new Date(Date.UTC(2026, 4, 14 + offset)).toISOString().slice(0, 10);
export const formatDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
export const formatMoney = (amount: number) => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(amount);
const pattern: InvoiceStatus[] = ["paid", "due", "paid", "overdue", "paid", "due", "paid", "draft", "paid", "due", "overdue", "paid"];

export const invoices: Invoice[] = Array.from({ length: 38 }, (_, index) => {
  const [boat, customer, length] = boats[(index * 7 + 14) % boats.length]!;
  const status = pattern[index % pattern.length]!;
  const nights = 2 + ((index * 5) % 9);
  const mooring = Math.round(length * 2.85 * nights * 100) / 100;
  const power = Math.round((6.4 + ((index * 37) % 53) * 0.83) * 100) / 100;
  const lines: [string, number][] = [[`Mooring, ${nights} nights at ${length} m`, mooring], ["Shore power, metered", power]];
  if (index % 4 === 1) lines.push(["Lift and pressure wash", 218]);
  const due = status === "overdue" ? -4 - (index % 17) : status === "paid" ? -20 + (index % 15) : 3 + (index % 19);
  return { id: `QS-${2291 - index}`, customer, boat, amount: lines.reduce((sum, [, value]) => sum + value, 0), issued: day(due - 14), due: day(due), status, reminded: status === "overdue" && index % 2 ? day(-3) : undefined, lines };
}).sort((a, b) => a.due.localeCompare(b.due));

// Verified WGS84-projected coordinates & 2026 PSL franchise fee data (as of Dec 28, 2026)

export const PAKISTAN_OUTLINE_VIEWPORT =
  "M 137.9,621.3 L 166.7,624.1 L 213.4,618.0 L 261.0,610.9 L 297.6,610.0 L 338.2,610.0 L 355.7,636.8 L 370.7,641.5 L 374.8,674.5 L 403.3,691.0 L 431.7,660.4 L 504.9,658.0 L 523.2,646.2 L 485.8,594.4 L 458.9,548.7 L 480.5,507.2 L 523.2,488.4 L 563.8,443.6 L 618.7,401.2 L 641.0,375.3 L 662.2,341.4 L 664.2,317.8 L 674.4,298.9 L 663.4,280.1 L 677.6,267.8 L 649.2,255.1 L 645.1,226.8 L 637.8,184.4 L 671.5,167.9 L 732.5,172.7 L 750.8,135.0 L 791.4,127.9 L 760.9,97.3 L 720.3,66.6 L 663.4,61.9 L 626.8,71.3 L 571.9,74.6 L 539.4,94.9 L 535.4,132.6 L 525.2,165.6 L 523.2,198.6 L 476.4,210.4 L 476.4,241.0 L 450.0,278.7 L 448.0,314.0 L 380.9,336.6 L 332.1,356.4 L 324.0,401.2 L 234.6,417.7 L 151.3,401.2 L 107.8,422.4 L 179.7,479.0 L 185.8,521.4 L 202.1,542.6 L 169.6,570.8 Z";

export interface PslCityPin {
  city: string;
  team: string;
  annualFeePkrCr: number;
  isNew2026: boolean;
  x: number;
  y: number;
  dx: number;
  dy: number;
  anchor: "start" | "end";
}

export const PSL_CITY_PINS: PslCityPin[] = [
  { city: "Rawalpindi", team: "Rawalpindiz", annualFeePkrCr: 245, isNew2026: true, x: 601, y: 226, dx: -16, dy: 20, anchor: "end" },
  { city: "Multan", team: "Multan Sultans", annualFeePkrCr: 200, isNew2026: true, x: 540, y: 387, dx: -14, dy: 5, anchor: "end" },
  { city: "Hyderabad", team: "Hyderabad Kingsmen", annualFeePkrCr: 175, isNew2026: true, x: 412, y: 611, dx: 16, dy: -6, anchor: "start" },
  { city: "Sialkot", team: "Sialkot (Jan '26)", annualFeePkrCr: 185, isNew2026: true, x: 662, y: 277, dx: 16, dy: -4, anchor: "start" },
  { city: "Lahore", team: "Lahore Qalandars", annualFeePkrCr: 67, isNew2026: false, x: 656, y: 323, dx: 16, dy: 10, anchor: "start" },
  { city: "Karachi", team: "Karachi Kings", annualFeePkrCr: 64, isNew2026: false, x: 357, y: 636, dx: -16, dy: 16, anchor: "end" },
  { city: "Peshawar", team: "Peshawar Zalmi", annualFeePkrCr: 49, isNew2026: false, x: 540, y: 205, dx: -16, dy: -4, anchor: "end" },
  { city: "Islamabad", team: "Islamabad United", annualFeePkrCr: 48, isNew2026: false, x: 602, y: 220, dx: 16, dy: -12, anchor: "start" },
  { city: "Quetta", team: "Quetta Gladiators", annualFeePkrCr: 34, isNew2026: false, x: 356, y: 386, dx: -16, dy: 4, anchor: "end" },
];

export interface GlobalHub {
  id: string;
  label: string;
  league: string;
  sublabel: string;
  x: number;
  y: number;
  color: "ipl" | "psl" | "liv";
}

export const GLOBAL_HUBS: GlobalHub[] = [
  { id: "mumbai", label: "MUMBAI", league: "IPL HQ", sublabel: "$20.6B Empire", x: 1316, y: 493, color: "ipl" },
  { id: "lahore", label: "LAHORE", league: "PSL HQ", sublabel: "8 Teams · $260M", x: 1324, y: 414, color: "psl" },
  { id: "london", label: "LONDON", league: "THE HUNDRED", sublabel: "4 / 8 IPL-Owned", x: 959, y: 288, color: "ipl" },
  { id: "cape_town", label: "CAPE TOWN", league: "SA20", sublabel: "6 / 6 IPL-Owned", x: 1050, y: 828, color: "ipl" },
  { id: "dubai", label: "DUBAI", league: "ILT20", sublabel: "IPL Group Footprint", x: 1230, y: 454, color: "ipl" },
  { id: "new_york", label: "NEW YORK", league: "MLC", sublabel: "MI / KKR / CSK", x: 598, y: 356, color: "ipl" },
  { id: "port_of_spain", label: "CARIBBEAN", league: "CPL", sublabel: "TKR / Royals", x: 659, y: 546, color: "ipl" },
  { id: "riyadh", label: "RIYADH", league: "LIV GOLF MODEL", sublabel: "Upfront Loss-Leader Playbook", x: 1188, y: 457, color: "liv" },
];

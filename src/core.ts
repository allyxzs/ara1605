// ARA 1605 Acids and Bases Lab — titration simulator.
// Strong acid + strong base exactly; weak acid (given Ka) with the usual
// textbook approximations, labelled as such in the output.
export interface Input {
  acid_volume_ml: number; acid_molarity: number; base_molarity: number;
  max_base_ml?: number; step_ml?: number; ka?: number;
}
export interface Point { base_ml: number; ph: number; }
export interface Result {
  reference_date: string; kind: string; equivalence_ml: number;
  equivalence_ph: number; half_equivalence_ph: number | null;
  suggested_indicator: string; curve: Point[]; assumptions: string;
}

const r2 = (x: number) => Math.round(x * 100) / 100;

function phAt(input: Input, vbMl: number): number {
  const Va = input.acid_volume_ml / 1000, Vb = vbMl / 1000;
  const Ca = input.acid_molarity, Cb = input.base_molarity;
  const V = Va + Vb, na = Ca * Va, nb = Cb * Vb;
  if (!input.ka) { // strong acid, strong base: exact charge balance shortcut
    const excess = (na - nb) / V;
    if (Math.abs(excess) < 1e-12) return 7;
    return excess > 0 ? -Math.log10(excess) : 14 + Math.log10(-excess);
  }
  const Ka = input.ka, Kw = 1e-14;
  if (vbMl === 0) return -Math.log10(Math.sqrt(Ka * Ca));
  if (nb < na) { // buffer region: Henderson-Hasselbalch
    return -Math.log10(Ka) + Math.log10(nb / (na - nb));
  }
  if (Math.abs(nb - na) < 1e-12) { // equivalence: conjugate base hydrolysis
    const c = na / V, Kb = Kw / Ka;
    return 14 + Math.log10(Math.sqrt(Kb * c));
  }
  const oh = (nb - na) / V; // excess strong base dominates
  return 14 + Math.log10(oh);
}

export function analyze(input: Input): Result {
  const { acid_volume_ml: Va, acid_molarity: Ca, base_molarity: Cb } = input;
  if (!(Va > 0 && Ca > 0 && Cb > 0)) throw new Error("volumes and molarities must be > 0");
  if (input.ka !== undefined && !(input.ka > 0 && input.ka < 1)) throw new Error("ka must be between 0 and 1");
  const eqMl = (Ca * Va) / Cb;
  const maxMl = input.max_base_ml ?? Math.ceil(eqMl * 2);
  const step = input.step_ml ?? Math.max(1, Math.round(maxMl / 20));
  if (!(maxMl > 0 && step > 0)) throw new Error("max_base_ml and step_ml must be > 0");
  const curve: Point[] = [];
  for (let v = 0; v <= maxMl + 1e-9; v += step)
    curve.push({ base_ml: r2(v), ph: r2(phAt(input, v)) });
  const eqPh = phAt(input, eqMl);
  const indicator = eqPh < 6 ? "methyl orange (changes ~3.1-4.4)"
    : eqPh > 8 ? "phenolphthalein (changes ~8.2-10.0)"
    : "bromothymol blue (changes ~6.0-7.6)";
  return {
    reference_date: "2026-12-18",
    kind: input.ka ? "weak acid titrated with strong base" : "strong acid titrated with strong base",
    equivalence_ml: r2(eqMl),
    equivalence_ph: r2(eqPh),
    half_equivalence_ph: input.ka ? r2(phAt(input, eqMl / 2)) : null,
    suggested_indicator: indicator,
    curve,
    assumptions: "25 C, Kw=1.0e-14, activities = concentrations" +
      (input.ka ? "; weak-acid regions use textbook approximations (sqrt(Ka*C), Henderson-Hasselbalch, hydrolysis), so values near the start/end of the buffer region are approximate." : "; strong/strong curve is exact under these assumptions."),
  };
}

export function demoResult(): Result {
  return analyze({ acid_volume_ml: 25, acid_molarity: 0.1, base_molarity: 0.1, ka: 1.8e-5 });
}

export function chartSVG(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="845" height="360" viewBox="0 0 845 360"><rect width="845" height="360" fill="#0a101c"/><text x="36" y="44" font-family="sans-serif" font-size="22" font-weight="bold" fill="#ffffff">Demo titration pH (acetic acid)</text><rect x="70" y="244.32" width="62" height="55.68" rx="8" fill="#34d399"/><text x="101" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">0mL</text><text x="101" y="236.32" text-anchor="middle" font-size="13" fill="#ffffff">2.9</text><rect x="175" y="211.68" width="62" height="88.32" rx="8" fill="#34d399"/><text x="206" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">10mL</text><text x="206" y="203.68" text-anchor="middle" font-size="13" fill="#ffffff">4.6</text><rect x="280" y="198.24" width="62" height="101.76" rx="8" fill="#34d399"/><text x="311" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">20mL</text><text x="311" y="190.24" text-anchor="middle" font-size="13" fill="#ffffff">5.3</text><rect x="385" y="132.96" width="62" height="167.04" rx="8" fill="#34d399"/><text x="416" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">25mL</text><text x="416" y="124.96" text-anchor="middle" font-size="13" fill="#ffffff">8.7</text><rect x="490" y="69.60" width="62" height="230.40" rx="8" fill="#34d399"/><text x="521" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">30mL</text><text x="521" y="61.60" text-anchor="middle" font-size="13" fill="#ffffff">12</text><rect x="595" y="61.92" width="62" height="238.08" rx="8" fill="#34d399"/><text x="626" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">40mL</text><text x="626" y="53.92" text-anchor="middle" font-size="13" fill="#ffffff">12.4</text><rect x="700" y="60.00" width="62" height="240.00" rx="8" fill="#34d399"/><text x="731" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">50mL</text><text x="731" y="52.00" text-anchor="middle" font-size="13" fill="#ffffff">12.5</text></svg>
`;
}

import React, { useMemo, useState } from 'react';
import { DiagramType } from '../types';

interface SliderControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}

const SliderControl: React.FC<SliderControlProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) => (
  <label className="block space-y-1.5">
    <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
      <span>{label}</span>
      <span className="font-mono tabular-nums text-slate-900 dark:text-white">
        {Number.isInteger(step) ? value : value.toFixed(1)}
        {unit ? ` ${unit}` : ''}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
    />
  </label>
);

const QuadraticDiagram: React.FC = () => {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);

  const safeA = Math.abs(a) < 0.2 ? (a >= 0 ? 0.5 : -0.5) : a;
  const delta = b * b - 4 * safeA * c;
  const xv = -b / (2 * safeA);
  const yv = safeA * xv * xv + b * xv + c;

  const w = 360;
  const h = 220;
  const scaleX = 24;
  const scaleY = 14;
  const ox = w / 2;
  const oy = h / 2 + 12;

  const path = useMemo(() => {
    const pts: string[] = [];
    for (let px = -7.5; px <= 7.5; px += 0.2) {
      const py = safeA * px * px + b * px + c;
      const sx = ox + px * scaleX;
      const sy = oy - py * scaleY;
      if (sy >= -60 && sy <= h + 60) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`);
      }
    }
    return pts.join(' ');
  }, [safeA, b, c]);

  const vx = ox + xv * scaleX;
  const vy = oy - yv * scaleY;
  const roots = delta >= 0
    ? [(-b - Math.sqrt(delta)) / (2 * safeA), (-b + Math.sqrt(delta)) / (2 * safeA)]
    : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-3">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
          <line x1={0} y1={oy} x2={w} y2={oy} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
          <line x1={ox} y1={0} x2={ox} y2={h} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
          <path d={path} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
          {roots.map((r, i) => {
            const rx = ox + r * scaleX;
            if (rx < 0 || rx > w) return null;
            return <circle key={i} cx={rx} cy={oy} r="4.5" fill="#059669" />;
          })}
          {vx >= 0 && vx <= w && vy >= 0 && vy <= h && (
            <circle cx={vx} cy={vy} r="5" fill="#dc2626" />
          )}
          <text x={w - 14} y={oy - 6} className="fill-slate-400 text-[10px]">x</text>
          <text x={ox + 6} y={12} className="fill-slate-400 text-[10px]">y</text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <SliderControl label="Coeficiente a" value={a} min={-2} max={2} step={0.5} onChange={(v) => setA(v === 0 ? 0.5 : v)} />
        <SliderControl label="Coeficiente b" value={b} min={-6} max={6} step={1} onChange={setB} />
        <SliderControl label="Coeficiente c" value={c} min={-6} max={6} step={1} onChange={setC} />
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
          <p>Δ = {delta.toFixed(1)} · {delta > 0 ? '2 raízes reais' : delta === 0 ? '1 raiz dupla' : 'sem raízes reais'}</p>
          <p>Vértice: ({xv.toFixed(2)}, {yv.toFixed(2)}) · {safeA > 0 ? 'mínimo' : 'máximo'}</p>
        </div>
      </div>
    </div>
  );
};

const PythagorasDiagram: React.FC = () => {
  const [b, setB] = useState(4);
  const [c, setC] = useState(3);
  const a = Math.sqrt(b * b + c * c);
  const angleDeg = (Math.atan2(c, b) * 180) / Math.PI;
  const sinVal = c / a;
  const cosVal = b / a;
  const tanVal = c / b;

  const scale = 20;
  const x0 = 56;
  const y0 = 186;
  const x1 = x0 + b * scale;
  const y2 = y0 - c * scale;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-3">
        <svg viewBox="0 0 360 220" className="w-full h-auto">
          <polygon
            points={`${x0},${y0} ${x1},${y0} ${x0},${y2}`}
            className="fill-blue-500/15 stroke-blue-600 dark:stroke-blue-400"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x={x0} y={y0 - 12} width={12} height={12} fill="none" className="stroke-slate-500" strokeWidth="1.5" />
          <text x={(x0 + x1) / 2} y={y0 + 18} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-xs font-mono">
            b = {b}
          </text>
          <text x={x0 - 18} y={(y0 + y2) / 2 + 4} textAnchor="end" className="fill-slate-700 dark:fill-slate-300 text-xs font-mono">
            c = {c}
          </text>
          <text x={(x0 + x1) / 2 + 12} y={(y0 + y2) / 2 - 8} className="fill-blue-600 dark:fill-blue-400 text-xs font-bold font-mono">
            a = {a.toFixed(2)}
          </text>
          <text x={x1 - 24} y={y0 - 6} className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
            {angleDeg.toFixed(0)}°
          </text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <SliderControl label="Cateto adjacente (b)" value={b} min={2} max={12} step={1} onChange={setB} />
        <SliderControl label="Cateto oposto (c)" value={c} min={2} max={8} step={1} onChange={setC} />
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
          <p>a = √({b}² + {c}²) = {a.toFixed(2)}</p>
          <p>sen θ = {sinVal.toFixed(3)} · cos θ = {cosVal.toFixed(3)} · tan θ = {tanVal.toFixed(3)}</p>
        </div>
      </div>
    </div>
  );
};

const CircleDiagram: React.FC = () => {
  const [r, setR] = useState(5);
  const [theta, setTheta] = useState(90);

  const area = Math.PI * r * r;
  const circ = 2 * Math.PI * r;
  const sectorArea = (theta / 360) * area;

  const cx = 180;
  const cy = 110;
  const pxR = 14 + r * 7.5;
  const rad = (theta * Math.PI) / 180;
  const endX = cx + pxR * Math.cos(-rad);
  const endY = cy + pxR * Math.sin(-rad);
  const largeArc = theta > 180 ? 1 : 0;

  const sectorPath = theta >= 360
    ? `M ${cx} ${cy - pxR} A ${pxR} ${pxR} 0 1 1 ${cx - 0.01} ${cy - pxR} Z`
    : `M ${cx} ${cy} L ${cx + pxR} ${cy} A ${pxR} ${pxR} 0 ${largeArc} 0 ${endX.toFixed(1)} ${endY.toFixed(1)} Z`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-3">
        <svg viewBox="0 0 360 220" className="w-full h-auto">
          <circle cx={cx} cy={cy} r={pxR} fill="none" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
          <path d={sectorPath} className="fill-emerald-500/20 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
          <circle cx={cx} cy={cy} r="3.5" className="fill-slate-800 dark:fill-slate-200" />
          <text x={cx + pxR / 2} y={cy + 14} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-xs font-mono">
            r = {r}
          </text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <SliderControl label="Raio (r)" value={r} min={1} max={10} step={1} unit="cm" onChange={setR} />
        <SliderControl label="Ângulo do setor (θ)" value={theta} min={30} max={360} step={15} unit="°" onChange={setTheta} />
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
          <p>Comprimento: {circ.toFixed(1)} cm · Área total: {area.toFixed(1)} cm²</p>
          <p>Área do setor: {sectorArea.toFixed(1)} cm²</p>
        </div>
      </div>
    </div>
  );
};

const SpatialVolumesDiagram: React.FC = () => {
  const [solid, setSolid] = useState<'cubo' | 'cilindro' | 'cone' | 'esfera'>('cilindro');
  const [dim, setDim] = useState(3);
  const [height, setHeight] = useState(5);

  const volume = solid === 'cubo'
    ? dim ** 3
    : solid === 'cilindro'
      ? Math.PI * dim * dim * height
      : solid === 'cone'
        ? (Math.PI * dim * dim * height) / 3
        : (4 / 3) * Math.PI * dim ** 3;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col items-center gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(['cubo', 'cilindro', 'cone', 'esfera'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSolid(s)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors capitalize ${
                solid === s
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <svg viewBox="0 0 260 150" className="w-60 h-auto">
          {solid === 'cubo' && (
            <g className="stroke-blue-600 dark:stroke-blue-400 fill-blue-500/15" strokeWidth="2">
              <rect x="75" y="45" width="80" height="80" />
              <polygon points="75,45 110,20 190,20 155,45" />
              <polygon points="155,45 190,20 190,100 155,125" />
            </g>
          )}
          {solid === 'cilindro' && (
            <g className="stroke-blue-600 dark:stroke-blue-400 fill-blue-500/15" strokeWidth="2">
              <path d="M85,35 L85,115 A45,14 0 0,0 175,115 L175,35 Z" />
              <ellipse cx="130" cy="35" rx="45" ry="14" />
            </g>
          )}
          {solid === 'cone' && (
            <g className="stroke-blue-600 dark:stroke-blue-400 fill-blue-500/15" strokeWidth="2">
              <path d="M130,22 L80,118 A50,14 0 0,0 180,118 Z" />
              <ellipse cx="130" cy="118" rx="50" ry="14" fill="none" strokeDasharray="4 4" />
            </g>
          )}
          {solid === 'esfera' && (
            <g className="stroke-blue-600 dark:stroke-blue-400 fill-blue-500/15" strokeWidth="2">
              <circle cx="130" cy="75" r="52" />
              <ellipse cx="130" cy="75" rx="52" ry="16" fill="none" strokeDasharray="4 4" />
            </g>
          )}
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <SliderControl label={solid === 'cubo' ? 'Aresta (a)' : 'Raio (r)'} value={dim} min={1} max={10} step={1} unit="m" onChange={setDim} />
        {(solid === 'cilindro' || solid === 'cone') && (
          <SliderControl label="Altura (h)" value={height} min={1} max={12} step={1} unit="m" onChange={setHeight} />
        )}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
          <p className="text-sm font-bold text-slate-900 dark:text-white">Volume: {volume.toFixed(2)} m³</p>
          <p>Capacidade equivalente: {(volume * 1000).toLocaleString('pt-BR', { maximumFractionDigits: 0 })} L</p>
        </div>
      </div>
    </div>
  );
};

const KinematicsDiagram: React.FC = () => {
  const [v0, setV0] = useState(4);
  const [a, setA] = useState(2);
  const [tMax, setTMax] = useState(6);

  const sFinal = v0 * tMax + 0.5 * a * tMax * tMax;
  const vFinal = v0 + a * tMax;

  const w = 360;
  const h = 190;
  const pad = 28;

  const sPoints = useMemo(() => {
    const vals: { t: number; s: number }[] = [];
    for (let i = 0; i <= 30; i++) {
      const t = (tMax * i) / 30;
      vals.push({ t, s: v0 * t + 0.5 * a * t * t });
    }
    const maxS = Math.max(10, ...vals.map((p) => p.s));
    const minS = Math.min(0, ...vals.map((p) => p.s));
    const span = maxS - minS || 1;
    return vals
      .map((p, idx) => {
        const x = pad + (p.t / tMax) * (w - pad * 2);
        const y = h - pad - ((p.s - minS) / span) * (h - pad * 2);
        return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [v0, a, tMax]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-3">
        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 px-2">Gráfico Posição S(t)</p>
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
          <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} className="stroke-slate-300 dark:stroke-slate-700" />
          <line x1={pad} y1={pad} x2={pad} y2={h - pad} className="stroke-slate-300 dark:stroke-slate-700" />
          <path d={sPoints} fill="none" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" />
          <text x={w - pad} y={h - 8} textAnchor="end" className="fill-slate-400 text-[10px]">t ({tMax} s)</text>
          <text x={pad + 4} y={pad - 6} className="fill-slate-400 text-[10px]">S (m)</text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <SliderControl label="Velocidade inicial (v₀)" value={v0} min={0} max={20} step={1} unit="m/s" onChange={setV0} />
        <SliderControl label="Aceleração (a)" value={a} min={-4} max={6} step={0.5} unit="m/s²" onChange={setA} />
        <SliderControl label="Tempo total (t)" value={tMax} min={2} max={10} step={1} unit="s" onChange={setTMax} />
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
          <p>Posição final: {sFinal.toFixed(1)} m · Velocidade final: {vFinal.toFixed(1)} m/s</p>
          <p>Tipo: {a === 0 ? 'MU (constante)' : a > 0 ? 'MUV acelerado' : 'MUV desacelerado'}</p>
        </div>
      </div>
    </div>
  );
};

const NewtonDiagram: React.FC = () => {
  const [mass, setMass] = useState(5);
  const [force, setForce] = useState(30);
  const [mu, setMu] = useState(0.2);

  const g = 10;
  const normal = mass * g;
  const fAt = mu * normal;
  const fRes = Math.max(0, force - fAt);
  const acc = fRes / mass;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-3">
        <svg viewBox="0 0 360 190" className="w-full h-auto">
          <line x1="20" y1="130" x2="340" y2="130" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
          <rect x="140" y="76" width="80" height="54" rx="6" className="fill-blue-600/20 stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" />
          <text x="180" y="108" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold font-mono">{mass} kg</text>
          {/* Normal */}
          <line x1="180" y1="76" x2="180" y2="28" stroke="#0284c7" strokeWidth="2.5" />
          <text x="188" y="40" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono">N = {normal} N</text>
          {/* Peso */}
          <line x1="180" y1="130" x2="180" y2="174" stroke="#64748b" strokeWidth="2.5" />
          <text x="188" y="168" className="fill-slate-500 text-[11px] font-mono">P = {normal} N</text>
          {/* Força aplicada */}
          <line x1="220" y1="103" x2={Math.min(330, 220 + force * 1.4)} y2="103" stroke="#059669" strokeWidth="3" />
          <text x="232" y="92" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-mono">F = {force} N</text>
          {/* Atrito */}
          {fAt > 0 && (
            <>
              <line x1="140" y1="103" x2={Math.max(30, 140 - fAt * 1.4)} y2="103" stroke="#dc2626" strokeWidth="3" />
              <text x="42" y="92" className="fill-red-600 dark:fill-red-400 text-[11px] font-mono">Fat = {fAt.toFixed(0)} N</text>
            </>
          )}
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <SliderControl label="Massa (m)" value={mass} min={1} max={20} step={1} unit="kg" onChange={setMass} />
        <SliderControl label="Força aplicada (F)" value={force} min={0} max={80} step={5} unit="N" onChange={setForce} />
        <SliderControl label="Coeficiente de atrito (μ)" value={mu} min={0} max={0.6} step={0.1} onChange={setMu} />
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
          <p>Força resultante: {fRes.toFixed(1)} N</p>
          <p className="font-bold text-slate-900 dark:text-white">
            Aceleração: {acc.toFixed(2)} m/s² {fRes === 0 ? '(repouso)' : '(em movimento)'}
          </p>
        </div>
      </div>
    </div>
  );
};

const WaveDiagram: React.FC = () => {
  const [amp, setAmp] = useState(40);
  const [freq, setFreq] = useState(2);
  const speed = 300;
  const wavelength = speed / freq;

  const path = useMemo(() => {
    const pts: string[] = [];
    for (let x = 0; x <= 320; x += 2) {
      const y = 95 - amp * Math.sin((x / 320) * freq * 2 * Math.PI);
      pts.push(`${x === 0 ? 'M' : 'L'}${20 + x},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [amp, freq]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-3">
        <svg viewBox="0 0 360 190" className="w-full h-auto">
          <line x1="20" y1="95" x2="340" y2="95" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" />
          <path d={path} fill="none" stroke="#0891b2" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <SliderControl label="Amplitude (A)" value={amp} min={10} max={70} step={5} unit="px" onChange={setAmp} />
        <SliderControl label="Frequência (f)" value={freq} min={1} max={5} step={0.5} unit="Hz" onChange={setFreq} />
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
          <p>Período T = {(1 / freq).toFixed(2)} s · Velocidade fixa = {speed} m/s</p>
          <p>Comprimento de onda λ = {wavelength.toFixed(1)} m</p>
        </div>
      </div>
    </div>
  );
};

const SnellDiagram: React.FC = () => {
  const [n1, setN1] = useState(1.0);
  const [n2, setN2] = useState(1.5);
  const [theta1, setTheta1] = useState(40);

  const sin2 = (n1 * Math.sin((theta1 * Math.PI) / 180)) / n2;
  const isTIR = sin2 > 1;
  const theta2Deg = isTIR ? null : (Math.asin(sin2) * 180) / Math.PI;

  const cx = 180;
  const cy = 105;
  const r = 85;
  const rad1 = (theta1 * Math.PI) / 180;
  const xIn = cx - r * Math.sin(rad1);
  const yIn = cy - r * Math.cos(rad1);

  const rad2 = isTIR ? rad1 : ((theta2Deg || 0) * Math.PI) / 180;
  const xOut = isTIR ? cx + r * Math.sin(rad1) : cx + r * Math.sin(rad2);
  const yOut = isTIR ? cy - r * Math.cos(rad1) : cy + r * Math.cos(rad2);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-3">
        <svg viewBox="0 0 360 210" className="w-full h-auto">
          <rect x="0" y={cy} width="360" height={210 - cy} className="fill-sky-500/10" />
          <line x1="0" y1={cy} x2="360" y2={cy} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1={cx} y1="10" x2={cx} y2="200" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" />
          <line x1={xIn} y1={yIn} x2={cx} y2={cy} stroke="#eab308" strokeWidth="3" />
          <line x1={cx} y1={cy} x2={xOut} y2={yOut} stroke={isTIR ? '#dc2626' : '#0284c7'} strokeWidth="3" />
          <text x="12" y="24" className="fill-slate-500 text-[11px] font-mono">n₁ = {n1.toFixed(1)}</text>
          <text x="12" y={cy + 20} className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono">n₂ = {n2.toFixed(1)}</text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <SliderControl label="Índice n₁ (origem)" value={n1} min={1.0} max={2.0} step={0.1} onChange={setN1} />
        <SliderControl label="Índice n₂ (destino)" value={n2} min={1.0} max={2.0} step={0.1} onChange={setN2} />
        <SliderControl label="Ângulo de incidência (θ₁)" value={theta1} min={5} max={80} step={5} unit="°" onChange={setTheta1} />
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
          {isTIR ? (
            <p className="font-bold text-red-600 dark:text-red-400">Reflexão interna total (acima do ângulo limite)</p>
          ) : (
            <p className="font-bold text-slate-900 dark:text-white">Ângulo refratado θ₂ = {theta2Deg?.toFixed(1)}°</p>
          )}
        </div>
      </div>
    </div>
  );
};

const OhmDiagram: React.FC = () => {
  const [mode, setMode] = useState<'simples' | 'serie' | 'paralelo'>('simples');
  const [voltage, setVoltage] = useState(12);
  const [r1, setR1] = useState(6);
  const [r2, setR2] = useState(6);

  const req = mode === 'simples' ? r1 : mode === 'serie' ? r1 + r2 : (r1 * r2) / (r1 + r2);
  const current = voltage / req;
  const power = voltage * current;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
        <div className="flex justify-center gap-1.5">
          {(['simples', 'serie', 'paralelo'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors capitalize ${
                mode === m
                  ? 'bg-teal-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {m === 'serie' ? 'Série' : m === 'paralelo' ? 'Paralelo' : 'Simples'}
            </button>
          ))}
        </div>
        <svg viewBox="0 0 320 140" className="w-full h-auto">
          <rect x="40" y="25" width="240" height="90" rx="8" fill="none" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2.5" />
          <rect x="26" y="55" width="28" height="30" rx="4" className="fill-white dark:fill-slate-900 stroke-blue-600" strokeWidth="2" />
          <text x="40" y="74" textAnchor="middle" className="fill-blue-600 dark:fill-blue-400 text-[10px] font-bold font-mono">{voltage}V</text>
          <rect x="132" y="12" width="56" height="26" rx="4" className="fill-white dark:fill-slate-900 stroke-teal-600" strokeWidth="2" />
          <text x="160" y="29" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 text-[10px] font-bold font-mono">R₁={r1}Ω</text>
          {mode === 'serie' && (
            <>
              <rect x="132" y="102" width="56" height="26" rx="4" className="fill-white dark:fill-slate-900 stroke-teal-600" strokeWidth="2" />
              <text x="160" y="119" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 text-[10px] font-bold font-mono">R₂={r2}Ω</text>
            </>
          )}
          {mode === 'paralelo' && (
            <>
              <line x1="160" y1="25" x2="160" y2="115" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
              <rect x="132" y="57" width="56" height="26" rx="4" className="fill-white dark:fill-slate-900 stroke-teal-600" strokeWidth="2" />
              <text x="160" y="74" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 text-[10px] font-bold font-mono">R₂={r2}Ω</text>
            </>
          )}
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <SliderControl label="Tensão da fonte (U)" value={voltage} min={6} max={240} step={6} unit="V" onChange={setVoltage} />
        <SliderControl label="Resistor R₁" value={r1} min={2} max={20} step={1} unit="Ω" onChange={setR1} />
        {mode !== 'simples' && (
          <SliderControl label="Resistor R₂" value={r2} min={2} max={20} step={1} unit="Ω" onChange={setR2} />
        )}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
          <p>Req = {req.toFixed(2)} Ω · Corrente i = {current.toFixed(2)} A</p>
          <p className="font-bold text-slate-900 dark:text-white">Potência total: {power.toFixed(1)} W</p>
        </div>
      </div>
    </div>
  );
};

export const InteractiveDiagram: React.FC<{ type: DiagramType }> = ({ type }) => {
  const titleMap: Record<DiagramType, string> = {
    'quadratic-function': 'Simulação interativa · Função quadrática',
    'pythagoras-trig': 'Simulação interativa · Triângulo retângulo',
    'circle-geometry': 'Simulação interativa · Círculo e setor circular',
    'spatial-volumes': 'Simulação interativa · Volume de sólidos',
    'kinematics-graphs': 'Simulação interativa · Gráfico S(t)',
    'newton-forces': 'Simulação interativa · Diagrama de forças',
    'wave-properties': 'Simulação interativa · Propriedades da onda',
    'snell-refraction': 'Simulação interativa · Refração (Lei de Snell)',
    'ohm-circuit': 'Simulação interativa · Circuito e Lei de Ohm'
  };

  return (
    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">{titleMap[type]}</h4>
        <span className="text-xs text-slate-500 dark:text-slate-400">Ajuste os controles</span>
      </div>
      {type === 'quadratic-function' && <QuadraticDiagram />}
      {type === 'pythagoras-trig' && <PythagorasDiagram />}
      {type === 'circle-geometry' && <CircleDiagram />}
      {type === 'spatial-volumes' && <SpatialVolumesDiagram />}
      {type === 'kinematics-graphs' && <KinematicsDiagram />}
      {type === 'newton-forces' && <NewtonDiagram />}
      {type === 'wave-properties' && <WaveDiagram />}
      {type === 'snell-refraction' && <SnellDiagram />}
      {type === 'ohm-circuit' && <OhmDiagram />}
    </section>
  );
};

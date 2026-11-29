import { useEffect, useRef, useState } from 'react';

type IconName = 'pulse' | 'shield' | 'chevron' | 'phone' | 'copy' | 'check' | 'clock' | 'arrow' | 'alert' | 'close' | 'users' | 'external';
function Icon({ name, className = 'w-4 h-4' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    pulse: <path d="M3 12h4l3-8 4 16 3-8h4" />,
    shield: <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" /><path d="m8 12 3 3 5-6" /></>,
    chevron: <path d="m9 5 7 7-7 7" />,
    phone: <path d="m8 3 3 5-3 3c2 3 3 4 6 5l3-3 4 3c0 4-3 6-6 4C9 18 5 14 3 8 2 5 4 2 8 3Z" />,
    copy: <><rect x="8" y="8" width="12" height="13" rx="2" /><path d="M15 8V3H3v13h5" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    alert: <><path d="m12 3 10 18H2L12 3Z" /><path d="M12 9v5m0 3v.1" /></>,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    users: <><circle cx="9" cy="8" r="3" /><path d="M3 21v-4a6 6 0 0 1 12 0v4m1-16a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 5" /></>,
    external: <><path d="M14 3h7v7m0-7L10 14M10 3H3v18h18v-7" /></>,
  };
  return <svg className={`${className} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const patients = [
  { id: '482910', name: 'Maya Lin', age: 29, day: 4, birth: 'SVD', bp: '148/94', symptom: 'Persistent headache', received: 2, label: 'Preeclampsia screen', baseline: '118/76', phone: '+1 519-555-0194', values: [118, 122, 132, 148], diastolic: [76, 78, 84, 94] },
  { id: '483026', name: 'Elena Rostova', age: 33, day: 6, birth: 'C-section', bp: '141/88', symptom: 'No neurological symptoms', received: 14, label: 'Rising trend', baseline: '116/74', phone: '+1 519-555-0128', values: [116, 124, 133, 141], diastolic: [74, 78, 82, 88] },
];
type Patient = typeof patients[number];
const checklist = [
  'Ask patient to re-check BP after 5 minutes of rest',
  'Screen for severe features: blurry vision / scotomata, RUQ or epigastric pain, shortness of breath',
  'Confirm safe transport and childcare if in-person evaluation is needed',
];
function Brief({ patient, onCopy }: { patient: Patient; onCopy: (text: string) => void }) {
  const content = [
    ['S', 'Situation', `Day ${patient.day} postpartum patient logged home BP ${patient.bp} mmHg${patient.id === '482910' ? ' with persistent morning headache' : ', without neurological symptoms'}.`],
    ['B', 'Background', `${patient.age}yo G1P1, term ${patient.birth === 'SVD' ? 'uncomplicated SVD' : 'C-section'}. Discharge BP ${patient.baseline}. AHRQ Teach-Back completed.`],
    ['A', 'Assessment', 'Elevated postpartum BP; RN assessment needed to evaluate for postpartum hypertension and severe features.'],
    ['R', 'Recommendation', 'RN phone triage to screen for severe features; consider same-day OB clinic BP & lab evaluation.'],
  ];
  return <section className="rounded-xl border border-slate-200 bg-white">
    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
      <h2 className="text-sm font-semibold">SBAR clinical brief</h2>
      <button onClick={() => onCopy(content.map(x => `${x[1]}: ${x[2]}`).join('\n'))} className="flex min-h-11 items-center gap-2 text-xs font-medium text-slate-600 hover:text-teal-800 focus-visible:ring-2"><Icon name="copy" />Copy to EHR</button>
    </div>
    <div className="space-y-3 px-5 py-4">{content.map(([letter, title, text]) => <div key={letter} className="flex gap-3">
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold ${letter === 'R' ? 'bg-teal-50 text-teal-800' : 'bg-slate-100 text-slate-600'}`}>{letter}</span>
      <p className="text-sm leading-[1.55] text-slate-600"><strong className="font-semibold text-slate-800">{title}. </strong>{text}</p>
    </div>)}</div>
    <div className="px-5 pb-4 text-xs text-slate-500">Auto-generated draft · Verify before clinical use</div>
  </section>;
}
function Trajectory({ patient }: { patient: Patient }) {
  const y = (value: number) => 190 - (value - 60) * 1.36;
  return <section className="min-w-0 rounded-xl border border-slate-200 bg-white">
    <div className="flex items-center justify-between px-5 pt-5"><h2 className="text-sm font-semibold">Blood pressure trajectory</h2><span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">Last 4 readings</span></div>
    <div className="mx-5 mt-3 flex items-baseline gap-2"><span className="text-3xl font-semibold tracking-tight">{patient.bp}</span><span className="text-sm text-slate-500">mmHg</span><span className="ml-auto text-xs font-semibold text-amber-800">+{patient.values[3] - patient.values[0]} / +{patient.diastolic[3] - patient.diastolic[0]} from baseline</span></div>
    <svg viewBox="0 0 450 234" className="mt-1 w-full px-3" role="img" aria-label={`Blood pressure increased from ${patient.baseline} to ${patient.bp} over four readings. Systolic shown in teal, diastolic in slate.`}>
      <rect x="43" y="25" width="379" height="29" fill="#fef2f2" /><rect x="43" y="54" width="379" height="27" fill="#fffbeb" /><rect x="43" y="81" width="379" height="109" fill="#f0fdfa" />
      {[80, 100, 120, 140, 160, 180].map(n => <g key={n}><line x1="43" x2="422" y1={y(n)} y2={y(n)} stroke="#e2e8f0" strokeDasharray="3 4" /><text x="31" y={y(n) + 4} textAnchor="end" fontSize="12" fill="#64748b">{n}</text></g>)}
      <polyline points={patient.values.map((v, i) => `${64 + i * 110},${y(v)}`).join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.8" />
      <polyline points={patient.diastolic.map((v, i) => `${64 + i * 110},${y(v)}`).join(' ')} fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="5 4" />
      {patient.values.map((v, i) => <g key={i}><circle cx={64 + i * 110} cy={y(v)} r={i === 3 ? 6 : 4} fill={i === 3 ? '#d97706' : 'white'} stroke={i === 3 ? '#d97706' : '#0f766e'} strokeWidth="2" /><circle cx={64 + i * 110} cy={y(patient.diastolic[i])} r="3" fill="white" stroke="#64748b" strokeWidth="2" /><text x={64 + i * 110} y="216" textAnchor="middle" fontSize="12" fill="#64748b">{i === 3 ? `Day ${patient.day} · Now` : `Day ${patient.day - 3 + i}`}</text></g>)}
    </svg>
    <div className="flex flex-wrap items-center gap-4 px-5 pb-4 text-xs text-slate-600"><span className="flex items-center gap-2"><span className="h-0.5 w-4 bg-teal-700" />Systolic</span><span className="flex items-center gap-2"><span className="h-0.5 w-4 bg-slate-500" />Diastolic</span><span className="ml-auto flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-amber-200" />Urgent threshold</span></div>
  </section>;
}

const API = 'http://localhost:3000';
const digits = (s: string) => (s || '').replace(/\D/g, '').slice(-10);
const rank: Record<string, number> = { Critical: 0, Severe: 1, Urgent: 2 };
type Signal = { Id: number; PatientId: number; Severity: string; RuleTriggered: string; IsResolved: number; CreatedAt: string };
type DbPatient = { Id: number; Phone: string };

export default function App() {
  const [selected, setSelected] = useState(0);
  const [filter, setFilter] = useState('All active');
  const [resolved, setResolved] = useState<string[]>([]);
  const [checked, setChecked] = useState<Record<string, number[]>>({});
  const [roster, setRoster] = useState(false);
  const [modal, setModal] = useState('');
  const [note, setNote] = useState('');
  const [toast, setToast] = useState('');
  const [audit, setAudit] = useState('Signal ingested via TLS 1.3 · Rule RULE_HTN_AMBER_02 triggered · Preview session');
  const dialog = useRef<HTMLDivElement>(null);
  
  const [signals, setSignals] = useState<Signal[]>([]);
  const [dbPatients, setDbPatients] = useState<DbPatient[]>([]);
  const [readings, setReadings] = useState<Record<number, any[]>>({});

  useEffect(() => {
    const load = () => Promise.all([
      fetch(`${API}/api/signals`).then(r => r.json()),
      fetch(`${API}/api/patients`).then(r => r.json()),
    ]).then(async ([s, p]) => {
      setSignals(s); setDbPatients(p);
      const all = await Promise.all(p.map((x: DbPatient) => fetch(`${API}/api/patients/${x.Id}/readings`).then(r => r.json())));
      setReadings(Object.fromEntries(p.map((x: DbPatient, i: number) => [x.Id, all[i]])));
    }).catch(() => setToast('Backend unreachable'));
    load();
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, []);
  
  const live = patients.map(p => {
    const db = dbPatients.find(d => digits(d.Phone) === digits(p.phone));
    const mine = signals.filter(s => db && s.PatientId === db.Id && !s.IsResolved)
      .sort((a, b) => (rank[a.Severity] ?? 9) - (rank[b.Severity] ?? 9));
    const rs = db ? (readings[db.Id] || []).slice(0, 4).reverse() : [];
    const pad = (arr: number[], base: number) => [...Array(Math.max(0, 4 - arr.length)).fill(base), ...arr];
    const last = rs[rs.length - 1];
    return {
      ...p,
      bp: last ? `${last.Systolic}/${last.Diastolic}` : p.bp,
      values: rs.length ? pad(rs.map(r => r.Systolic), p.values[0]) : p.values,
      diastolic: rs.length ? pad(rs.map(r => r.Diastolic), p.diastolic[0]) : p.diastolic,
      signals: mine, severity: mine[0]?.Severity ?? 'Normal', rule: mine[0]?.RuleTriggered ?? '',
    };
  });
  const active = live.filter(p => p.signals.length && !resolved.includes(p.id));
  const shown = filter === 'All active' ? active : active.filter(p => p.severity === filter);
  const patient = live[selected];
  const criticalCount = active.filter(p => p.severity === 'Critical').length;
  
  const completed = checked[patient.id] || [];
  useEffect(() => {
    try { const stored = JSON.parse(localStorage.getItem('bridgcare-preview') || '{}'); setResolved(stored.resolved || []); setChecked(stored.checked || {}); } catch { /* Storage is optional. */ }
  }, []);
  useEffect(() => {
    if (!modal) return;
    const previous = document.activeElement as HTMLElement;
    const root = dialog.current;
    root?.querySelector<HTMLElement>('button')?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setModal('');
      if (event.key !== 'Tab' || !root) return;
      const elements = root.querySelectorAll<HTMLElement>('button, textarea');
      const first = elements[0], last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', keydown);
    return () => { document.removeEventListener('keydown', keydown); previous?.focus(); };
  }, [modal]);
  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(''), 4500); return () => clearTimeout(timer); }, [toast]);
  function save(nextResolved: string[], nextChecked: Record<string, number[]>) {
    try { localStorage.setItem('bridgcare-preview', JSON.stringify({ resolved: nextResolved, checked: nextChecked })); } catch { setToast('Browser storage unavailable. Changes remain in this session.'); }
  }
  function toggle(index: number) {
    const next = { ...checked, [patient.id]: completed.includes(index) ? completed.filter(i => i !== index) : [...completed, index] };
    setChecked(next); save(resolved, next);
  }
  function confirm() {
    const action = modal;
    if (action === 'Resolve signal') { const next = [...new Set([...resolved, patient.id])]; setResolved(next); save(next, checked); }
    setAudit(`${new Date().toLocaleTimeString()} · S. Jenkins, RN · ${action} · ${patient.name} · Saved locally${note ? ` · ${note}` : ''}`);
    setToast(`${action} recorded in local preview. No clinical order or call was placed.`);
    setModal(''); setNote('');
  }
  async function copy(text: string) {
    try { await navigator.clipboard.writeText(text); setToast('SBAR copied to clipboard. Review before pasting into your EHR.'); } catch { setToast('Clipboard unavailable in this browser.'); }
  }
  const open = (title: string) => { setNote(''); setModal(title); };
  return <div className="min-h-screen overflow-x-hidden bg-[#f8fafc] font-sans text-slate-900 tabular-nums">
    <header className="flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-2">
      <div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-800 text-white"><Icon name="pulse" className="h-6 w-6" /></div><span className="text-lg font-bold tracking-tight">BridgCare <span className="font-normal text-slate-500">OB Triage</span></span><span className="mx-2 hidden h-6 w-px bg-slate-200 lg:block" /><span className="hidden text-xs text-slate-600 lg:block">Grand River Hospital <span className="mx-1">/</span> Postpartum Unit</span></div>
      <div className="flex items-center gap-5"><span className="hidden items-center gap-1.5 text-xs font-medium text-teal-800 md:flex"><Icon name="shield" />PHIPA Audit Active</span><div className="flex items-center gap-2.5 border-l border-slate-200 pl-5"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold">SJ</span><div><p className="text-xs font-semibold">Sarah Jenkins, RN</p><p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-600"><span className="h-1.5 w-1.5 rounded-full bg-teal-700" />On duty</p></div></div></div>
    </header>
    <div className="flex flex-wrap items-center gap-4 border-b border-slate-200 bg-white px-6 py-4 text-sm lg:gap-8">
      <span className="mr-2 text-xs font-semibold tracking-widest text-slate-500">UNIT OVERVIEW</span>
      {[['Active roster', '15', 'Mothers'], ['Silent / normal', '13', ''], ['Active signals', `${active.length}`, ''], ['Median time-to-triage', '6m 12s', '']].map(([label, value, suffix], i) => <div key={label} className="flex items-center gap-2 border-slate-200 lg:border-l lg:pl-7">{i === 1 || i === 2 ? <span className={`h-2 w-2 rounded-full ${i === 1 ? 'bg-teal-700' : 'bg-amber-600'}`} /> : <Icon name={i === 0 ? 'users' : 'clock'} className="h-4 w-4 text-slate-500" />}<span className="text-slate-600">{label}</span><strong className={i === 2 ? 'text-amber-800' : ''}>{value}</strong><span className="text-xs text-slate-500">{suffix}</span></div>)}
      <span className="ml-auto hidden items-center gap-1.5 text-xs text-slate-500 xl:flex"><span className="h-1.5 w-1.5 rounded-full bg-teal-700" />Live monitoring</span>
    </div>
    <div className="flex flex-col md:flex-row">
      <aside className="flex shrink-0 flex-col border-b border-slate-200 bg-white md:min-h-[calc(100vh-122px)] md:w-[300px] md:border-r lg:w-[336px] xl:w-[352px]">
        <div className="px-5 pb-4 pt-6"><div className="flex items-center justify-between"><h1 className="text-base font-semibold">Incoming triage signals</h1><span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">{active.length}</span></div><p className="mt-1.5 text-xs text-slate-500">Exceptions only. Focus where it matters.</p>
          <div className="mt-5 flex gap-1 rounded-lg bg-slate-100 p-1" role="tablist" aria-label="Signal severity">{['All active', 'Critical', 'Urgent'].map(f => <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)} className={`min-h-11 flex-1 whitespace-nowrap rounded-md px-2 text-xs font-medium focus-visible:ring-2 ${filter === f ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:bg-white'}`}>{f} <span className="ml-1">{f === 'Critical' ? criticalCount : f === 'Urgent' ? active.filter(p => p.severity === 'Urgent').length : active.length}</span></button>)}</div>
        </div>
        <div className="space-y-3 px-4">{shown.map(p => <button key={p.id} onClick={() => setSelected(live.indexOf(p))} aria-pressed={patient.id === p.id} className={`w-full rounded-lg border p-4 text-left focus-visible:ring-2 ${patient.id === p.id ? 'border-amber-300 border-l-4 border-l-amber-600 bg-amber-50/80 shadow-sm' : 'border-amber-200 bg-white hover:bg-amber-50'}`}>
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-800"><Icon name="alert" className="h-3.5 w-3.5" />{p.severity} · {p.label}</div>
          <p className="mt-3 text-base font-semibold">{p.name}<span className="text-sm font-normal text-slate-600">, {p.age}y</span></p><p className="mt-1 text-xs text-slate-600">Day {p.day} postpartum <span className="mx-1">·</span> {p.birth}</p>
          <div className={`my-4 rounded-md px-3 py-3 ${patient.id === p.id ? 'border border-amber-200/80 bg-white/80' : 'bg-slate-50'}`}><p className="text-2xl font-semibold tracking-tight">{p.bp} <span className="text-xs font-normal tracking-normal text-slate-600">mmHg</span></p><p className={`mt-1.5 text-xs ${p.id === '482910' ? 'font-medium text-amber-900' : 'text-slate-600'}`}>{p.id === '482910' ? '+ ' : ''}{p.symptom}</p></div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-amber-800"><Icon name="clock" className="h-3.5 w-3.5" />Received {p.received}m ago <span className="ml-auto text-xs font-normal text-slate-600">Target &lt;15m</span></p>
          {patient.id === p.id && <div className="mt-4 border-t border-amber-200 pt-3 text-xs leading-5 text-slate-600">Source: Home PWA Check-In<br /><span className="flex items-center gap-1 text-teal-800"><Icon name="check" className="h-3.5 w-3.5" />Teach-Back Verified</span></div>}
        </button>)}
          {!shown.length && <div className="rounded-lg border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-600"><Icon name="shield" className="mx-auto mb-3 h-7 w-7 text-teal-700" />No signals here<p className="mt-2 text-xs">The queue is quiet.</p></div>}
        </div>
        <div className="mt-auto px-4 pb-5 pt-8"><div className="rounded-lg border border-teal-100 bg-teal-50/70"><button onClick={() => setRoster(!roster)} aria-expanded={roster} className="flex min-h-11 w-full items-center gap-2 px-3 py-3 text-left text-xs font-medium text-teal-900 focus-visible:ring-2"><Icon name="check" /><span>13 mothers recovering normally<span className="mt-1 block font-normal text-teal-800">{roster ? 'Collapse silent roster' : 'Silent roster · Expand to view'}</span></span><Icon name="chevron" className={`ml-auto h-3 w-3 ${roster ? '-rotate-90' : 'rotate-90'}`} /></button>{roster && <div className="border-t border-teal-100 px-4 py-3 text-sm leading-6 text-teal-900">13 normal-range check-ins. No active alerts.<p className="mt-2 text-xs">Patient identities are not loaded in this preview.</p></div>}</div><p className="mt-3 text-center text-xs text-slate-500">Normal readings never enter your queue.</p></div>
      </aside>
      <main className="min-w-0 flex-1 p-5 lg:p-6">
        <div className="mb-5 flex items-center gap-2 text-xs text-slate-500"><span>Triage workspace</span><Icon name="chevron" className="h-3 w-3" /><span className="font-medium text-slate-700">{patient.name}</span><span className="ml-auto rounded border border-slate-200 bg-white px-2 py-1 text-xs">Clinical preview · Local only</span></div>
        <section className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-5">
          <div><div className="flex flex-wrap items-center gap-2.5"><h2 className="text-2xl font-semibold tracking-tight">{patient.name}</h2><span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">MRN #{patient.id}</span><span className="text-xs text-slate-600">G1P1</span></div><p className="mt-2 text-sm text-slate-600">{patient.age} years <span className="mx-2 text-slate-300">|</span> Day {patient.day} postpartum · {patient.birth}</p><p className="mt-1 text-xs text-slate-500">Discharged Nov 24 <span className="mx-1">·</span> Baseline discharge BP: <strong className="font-medium text-slate-700">{patient.baseline} mmHg</strong></p></div>
          <button onClick={() => open('Initiate triage call')} className="flex min-h-11 items-center gap-2 rounded-lg bg-teal-800 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-900 focus-visible:ring-2 focus-visible:ring-teal-500"><Icon name="phone" /><span>Initiate triage call<span className="mt-0.5 block text-left text-xs font-normal text-teal-100">{patient.phone}</span></span><Icon name="external" className="ml-2 h-3.5 w-3.5" /></button>
        </section>
        <div className="grid min-w-0 gap-5 xl:grid-cols-[1fr_1.05fr]"><Trajectory patient={patient} /><Brief patient={patient} onCopy={copy} /></div>
        <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4"><div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-md bg-teal-50 text-teal-800"><Icon name="pulse" /></span><h2 className="text-sm font-semibold">Nurse triage & escalation protocol</h2></div><span className="hidden text-xs text-slate-500 lg:block">Go from here</span></div>
          <div className="px-5 py-4"><div className="mb-3 flex items-center gap-2"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">1</span><h3 className="text-sm font-semibold">Rapid severe-feature call checklist</h3><span className="ml-auto text-xs text-slate-500">{completed.length} of {checklist.length} complete</span></div>
            <div className="space-y-0.5">{checklist.map((text, i) => <label key={text} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-md px-1 py-2 hover:bg-slate-50"><input type="checkbox" checked={completed.includes(i)} onChange={() => toggle(i)} className="mt-0.5 h-4 w-4 shrink-0 accent-teal-800 focus-visible:ring-2" /><span className={`text-sm leading-5 ${completed.includes(i) ? 'text-teal-800' : 'text-slate-600'}`}>{text}</span></label>)}</div>
          </div>
          <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4"><div className="mb-3 flex items-center gap-2"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">2</span><h3 className="text-sm font-semibold">Disposition & next steps</h3></div>
            <div className="grid gap-2 lg:grid-cols-2"><button onClick={() => open('Schedule same-day OB triage assessment')} className="flex min-h-11 items-center justify-center gap-2 rounded-md bg-teal-800 px-3 py-2.5 text-sm font-medium text-white hover:bg-teal-900 focus-visible:ring-2">Schedule same-day OB assessment<Icon name="arrow" /></button><button onClick={() => open('Order repeat home BP in 2 hours')} className="min-h-11 rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:ring-2">Repeat home BP in 2 hours</button><button onClick={() => open('Escalate to on-call OB / direct ED handoff')} className="flex min-h-11 items-center justify-center gap-2 rounded-md border border-red-200 bg-white px-3 py-2.5 text-sm font-medium text-red-700 hover:bg-red-50 focus-visible:ring-2"><Icon name="alert" />Escalate to on-call OB / ED</button><button disabled={resolved.includes(patient.id)} onClick={() => open('Resolve signal')} className="flex min-h-11 items-center justify-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 focus-visible:ring-2 disabled:cursor-not-allowed"><Icon name="check" />{resolved.includes(patient.id) ? 'Resolved in local preview' : 'Resolve & log to audit trail'}</button></div>
          </div>
        </section>
        <footer className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-500"><Icon name="shield" className="mt-0.5 h-3.5 w-3.5" /><p className="min-w-0 font-mono">PHIPA Audit Log #9941: {audit}</p></footer>
      </main>
    </div>
    {toast && <div role="status" className="fixed bottom-6 right-6 z-50 max-w-[calc(100vw-48px)] rounded-lg bg-slate-900 px-5 py-4 text-sm text-white shadow-lg">{toast}</div>}
    {modal && <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 p-5" onClick={() => setModal('')}><div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={e => e.stopPropagation()} className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl"><div className="flex items-start justify-between gap-3"><h2 id="dialog-title" className="text-xl font-semibold">{modal}</h2><button aria-label="Close dialog" onClick={() => setModal('')} className="flex min-h-11 min-w-11 items-center justify-center rounded-md hover:bg-slate-100 focus-visible:ring-2"><Icon name="close" /></button></div><p className="mt-2 text-sm text-slate-600">{patient.name} · MRN #{patient.id} · BP {patient.bp} mmHg</p><div className="my-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-900">Preview only. This records an action on this browser. It does not place a call, schedule an appointment, send an order, contact an OB, or create a compliant clinical audit record.</div>{modal === 'Initiate triage call' && <p className="mb-4 text-sm font-semibold">Patient contact: {patient.phone}</p>}<label className="block text-sm font-medium text-slate-700">Clinical note (optional)<textarea value={note} onChange={e => setNote(e.target.value)} className="mt-2 min-h-24 w-full rounded-lg border border-slate-300 p-3 font-normal focus:outline-none focus:ring-2 focus:ring-teal-700" placeholder="Record context for this preview action…" /></label><div className="mt-5 flex justify-end gap-3"><button onClick={() => setModal('')} className="min-h-11 rounded-lg border border-slate-300 px-4 text-sm font-medium focus-visible:ring-2">Cancel</button><button onClick={confirm} className="min-h-11 rounded-lg bg-teal-800 px-4 text-sm font-semibold text-white hover:bg-teal-900 focus-visible:ring-2">Record preview action</button></div></div></div>}
  </div>;
}

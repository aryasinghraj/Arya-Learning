import React, { Suspense, lazy, useCallback, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  Cpu,
  ExternalLink,
  GitBranch,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PHET_GITHUB_INVENTORY } from '../../data/phetInventory';
import { LabCategory, SimQuality, VirtualLabExperiment } from '../../types';
import { AssetIcon, AssetName } from '../ui/AssetIcon';
import { CircleArrowButton, LanguageSwitch, NotchedCard } from '../ui/DesignPrimitives';
import type { SimParams } from './SimCanvas';

const SimCanvas = lazy(() => import('./SimCanvas').then((m) => ({ default: m.SimCanvas })));

const DEFAULT_PARAMS: SimParams = {
  voltage: 6,
  resistance: 12,
  circuitMode: 'series',
  bulbCount: 2,
  switchClosed: true,
  angle: 45,
  speed: 24,
  isFiring: true,
  incidentAngle: 35,
  n1: 1.0,
  n2: 1.5,
  lengthM: 1.2,
  massKg: 1.5,
  phBase: 2.5,
  dilution: 1,
  matterState: 'liquid',
  tempK: 300,
  coefA: 0.4,
  coefB: 0,
  coefC: -2,
  cellType: 'plant',
  selectedOrganelle: 'Nucleus',
  solarIntensity: 70,
  forestCover: 60,
  eqIndex: 0,
  c1: 1,
  c2: 1,
  c3: 1
};

const CAT_ASSETS: Record<LabCategory, AssetName> = {
  Physics: 'magnet',
  Chemistry: 'flask',
  Biology: 'dna',
  Mathematics: 'ruler',
  'Earth & Environment': 'globe'
};

export const VirtualLabSection: React.FC = () => {
  const {
    profile,
    setLanguage,
    updateProfile,
    experiments,
    selectedExperimentId,
    setSelectedExperimentId,
    observations,
    addObservation,
    markExperimentDone,
    awardXP,
    assignments,
    isOnline
  } = useApp();

  const lang = profile.language;
  const [category, setCategory] = useState<LabCategory | 'All'>('All');
  const [filterByMyClass, setFilterByMyClass] = useState(false);
  const [params, setParams] = useState<SimParams>(DEFAULT_PARAMS);
  const [paused, setPaused] = useState(false);
  const [telemetry, setTelemetry] = useState('');
  const [fps, setFps] = useState(60);
  const [showHelp, setShowHelp] = useState(false);
  const [showInventory, setShowInventory] = useState(false);
  const [quizChoice, setQuizChoice] = useState<Record<string, number>>({});

  const assignedLabs = useMemo(
    () => assignments.filter((a) => a.type === 'Virtual Lab' && a.board === profile.activeBoard),
    [assignments, profile.activeBoard]
  );

  const filteredExperiments = useMemo(() => {
    return experiments.filter((exp) => {
      if (category !== 'All' && exp.category !== category) return false;
      if (filterByMyClass && !exp.classes.includes(profile.classLevel)) return false;
      if (!exp.boards.includes(profile.activeBoard)) return false;
      return true;
    });
  }, [experiments, category, filterByMyClass, profile.classLevel, profile.activeBoard]);

  const currentExp: VirtualLabExperiment | null = useMemo(
    () => experiments.find((e) => e.id === selectedExperimentId) || null,
    [experiments, selectedExperimentId]
  );

  const handleTelemetry = useCallback((text: string, measuredFps: number) => {
    setTelemetry(text);
    setFps(measuredFps);
  }, []);

  // Experiment Launch & Interactive Workspace
  if (currentExp) {
    const expObservations = observations.filter((o) => o.experimentId === currentExp.id);
    const isDone = profile.completedExperiments.includes(currentExp.id);

    const recordRow = () => {
      addObservation({
        id: `obs-${Date.now()}`,
        experimentId: currentExp.id,
        timestamp: new Date().toLocaleTimeString(),
        parameters: { mode: profile.qualityMode },
        measuredOutput: telemetry || 'Recorded state',
        note: currentExp.name[lang]
      });
      awardXP(10, 2);
    };

    const currentAmps = (params.voltage / Math.max(0.5, params.resistance)).toFixed(2);
    const powerWatts = ((params.voltage * params.voltage) / Math.max(0.5, params.resistance)).toFixed(1);

    return (
      <div className="space-y-4 pb-28 md:pb-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setSelectedExperimentId(null);
                setPaused(false);
              }}
              className="h-11 w-11 rounded-full bg-white shadow-sm flex items-center justify-center"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold">{currentExp.name[lang]}</h1>
              <div className="text-[11px] font-medium text-[#6E6D7A]">
                {currentExp.category} · {fps} FPS · {profile.qualityMode}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitch language={lang} onChange={setLanguage} />
            <button
              type="button"
              onClick={() => setShowHelp((v) => !v)}
              className="h-11 w-11 rounded-full bg-white shadow-sm flex items-center justify-center"
              aria-label="Instructions"
            >
              <HelpCircle className="h-5 w-5" />
            </button>
          </div>
        </div>

        {showHelp && (
          <div className="rounded-[24px] bg-[#FFF1A8] p-4 shadow-soft space-y-1.5 text-xs">
            <div className="font-extrabold">{currentExp.learningObjective[lang]}</div>
            <ol className="list-decimal list-inside space-y-0.5">
              {currentExp.instructions[lang].map((ins, i) => (
                <li key={i}>{ins}</li>
              ))}
            </ol>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 space-y-3.5">
            <div className="rounded-[26px] bg-white p-3.5 shadow-soft">
              <Suspense
                fallback={
                  <div className="h-[260px] rounded-[20px] bg-[#F1F2F5] flex items-center justify-center text-xs font-bold text-[#6E6D7A]">
                    {lang === 'hi' ? 'सिमुलेशन लोड हो रहा है...' : 'Loading simulation...'}
                  </div>
                }
              >
                <SimCanvas
                  engineId={currentExp.engineId}
                  params={params}
                  quality={profile.qualityMode}
                  paused={paused}
                  onSelectOrganelle={(org) => setParams((p) => ({ ...p, selectedOrganelle: org }))}
                  onTelemetry={handleTelemetry}
                />
              </Suspense>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaused((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#0C0910] text-white px-4 py-1.5 text-xs font-bold"
                >
                  {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                  {paused ? (lang === 'hi' ? 'चलाएँ' : 'Resume') : (lang === 'hi' ? 'रोकें' : 'Pause')}
                </button>
              </div>

              <div className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold shadow-sm">
                <Cpu className="h-3.5 w-3.5 text-[#0C0910]" />
                <select
                  value={profile.qualityMode}
                  onChange={(e) => updateProfile({ qualityMode: e.target.value as SimQuality })}
                  className="bg-transparent font-bold focus:outline-none"
                >
                  <option value="high">High</option>
                  <option value="balanced">Balanced</option>
                  <option value="performance">4GB RAM Mode</option>
                </select>
              </div>
            </div>

            {/* Sliders */}
            <div className="rounded-[24px] bg-white p-4 shadow-soft space-y-3">
              {currentExp.engineId === 'ohms_law' && (
                <>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-[#6E6D7A]">Voltage</span>
                      <span className="font-extrabold">{params.voltage} V</span>
                    </div>
                    <input type="range" min={1} max={12} step={0.5} value={params.voltage} onChange={(e) => setParams((p) => ({ ...p, voltage: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-[#6E6D7A]">Resistance</span>
                      <span className="font-extrabold">{params.resistance} Ω</span>
                    </div>
                    <input type="range" min={1} max={20} step={0.5} value={params.resistance} onChange={(e) => setParams((p) => ({ ...p, resistance: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" />
                  </div>
                </>
              )}

              {currentExp.engineId === 'circuit_builder' && (
                <>
                  <div className="flex gap-2">
                    {(['series', 'parallel'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setParams((p) => ({ ...p, circuitMode: m }))}
                        className={`flex-1 rounded-full py-2 text-xs font-bold capitalize ${
                          params.circuitMode === m ? 'bg-[#0C0910] text-white' : 'bg-[#F1F2F5]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setParams((p) => ({ ...p, switchClosed: !p.switchClosed }))}
                      className={`flex-1 rounded-full py-2 text-xs font-extrabold ${
                        params.switchClosed ? 'bg-[#FFF1A8]' : 'bg-[#F1F2F5]'
                      }`}
                    >
                      {params.switchClosed ? 'Switch ON' : 'Switch OFF'}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs font-bold">
                    <label>Bulbs: {params.bulbCount}<input type="range" min={1} max={3} value={params.bulbCount} onChange={(e) => setParams((p) => ({ ...p, bulbCount: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                    <label>Voltage: {params.voltage} V<input type="range" min={3} max={24} value={params.voltage} onChange={(e) => setParams((p) => ({ ...p, voltage: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                  </div>
                </>
              )}

              {currentExp.engineId === 'projectile_motion' && (
                <div className="grid grid-cols-2 gap-3 text-xs font-bold">
                  <label>Angle: {params.angle}°<input type="range" min={15} max={85} value={params.angle} onChange={(e) => setParams((p) => ({ ...p, angle: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                  <label>Speed: {params.speed} m/s<input type="range" min={10} max={35} value={params.speed} onChange={(e) => setParams((p) => ({ ...p, speed: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                </div>
              )}

              {currentExp.engineId === 'refraction_optics' && (
                <div className="space-y-2 text-xs font-bold">
                  <label className="block">Incident Angle: {params.incidentAngle}°<input type="range" min={5} max={80} value={params.incidentAngle} onChange={(e) => setParams((p) => ({ ...p, incidentAngle: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                  <div className="grid grid-cols-2 gap-2">
                    <select value={params.n1} onChange={(e) => setParams((p) => ({ ...p, n1: Number(e.target.value) }))} className="rounded-xl bg-[#F1F2F5] p-2">
                      <option value={1.0}>Medium 1: Air (1.0)</option>
                      <option value={1.33}>Medium 1: Water (1.33)</option>
                      <option value={1.5}>Medium 1: Glass (1.5)</option>
                    </select>
                    <select value={params.n2} onChange={(e) => setParams((p) => ({ ...p, n2: Number(e.target.value) }))} className="rounded-xl bg-[#F1F2F5] p-2">
                      <option value={1.0}>Medium 2: Air (1.0)</option>
                      <option value={1.33}>Medium 2: Water (1.33)</option>
                      <option value={1.5}>Medium 2: Glass (1.5)</option>
                    </select>
                  </div>
                </div>
              )}

              {currentExp.engineId === 'pendulum_shm' && (
                <div className="grid grid-cols-2 gap-3 text-xs font-bold">
                  <label>Length: {params.lengthM} m<input type="range" min={0.5} max={2.4} step={0.1} value={params.lengthM} onChange={(e) => setParams((p) => ({ ...p, lengthM: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                  <label>Mass: {params.massKg} kg<input type="range" min={0.5} max={3} step={0.5} value={params.massKg} onChange={(e) => setParams((p) => ({ ...p, massKg: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                </div>
              )}

              {currentExp.engineId === 'ph_scale' && (
                <div className="grid grid-cols-2 gap-3 text-xs font-bold">
                  <select value={params.phBase} onChange={(e) => setParams((p) => ({ ...p, phBase: Number(e.target.value) }))} className="rounded-xl bg-[#F1F2F5] p-2">
                    <option value={1.2}>Battery Acid (pH 1.2)</option>
                    <option value={2.5}>Lemon Juice (pH 2.5)</option>
                    <option value={7.0}>Pure Water (pH 7.0)</option>
                    <option value={10.0}>Soap (pH 10.0)</option>
                    <option value={13.0}>Drain Cleaner (pH 13.0)</option>
                  </select>
                  <label>Dilution: {params.dilution}x<input type="range" min={0} max={10} value={params.dilution} onChange={(e) => setParams((p) => ({ ...p, dilution: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                </div>
              )}

              {currentExp.engineId === 'states_of_matter' && (
                <div className="space-y-2 text-xs font-bold">
                  <div className="flex gap-2">
                    {(['solid', 'liquid', 'gas'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setParams((p) => ({ ...p, matterState: st, tempK: st === 'solid' ? 120 : st === 'liquid' ? 300 : 520 }))}
                        className={`flex-1 rounded-full py-1.5 capitalize ${params.matterState === st ? 'bg-[#0C0910] text-white' : 'bg-[#F1F2F5]'}`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <label className="block">Temp: {params.tempK} K<input type="range" min={50} max={650} value={params.tempK} onChange={(e) => setParams((p) => ({ ...p, tempK: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                </div>
              )}

              {currentExp.engineId === 'equation_balancer' && (
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  {(['c1', 'c2', 'c3'] as const).map((k, idx) => (
                    <div key={k} className="flex items-center gap-2 rounded-full bg-[#F1F2F5] px-3 py-1">
                      <span>C{idx + 1}</span>
                      <button type="button" onClick={() => setParams((p) => ({ ...p, [k]: Math.max(1, p[k] - 1) }))}>-</button>
                      <span>{params[k]}</span>
                      <button type="button" onClick={() => setParams((p) => ({ ...p, [k]: Math.min(6, p[k] + 1) }))}>+</button>
                    </div>
                  ))}
                </div>
              )}

              {currentExp.engineId === 'cell_explorer' && (
                <div className="flex gap-2 text-xs font-bold">
                  {(['plant', 'animal'] as const).map((ct) => (
                    <button
                      key={ct}
                      type="button"
                      onClick={() => setParams((p) => ({ ...p, cellType: ct }))}
                      className={`flex-1 rounded-full py-2 capitalize ${params.cellType === ct ? 'bg-[#0C0910] text-white' : 'bg-[#F1F2F5]'}`}
                    >
                      {ct} Cell
                    </button>
                  ))}
                </div>
              )}

              {currentExp.engineId === 'quadratic_grapher' && (
                <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                  <label>a={params.coefA}<input type="range" min={-2} max={2} step={0.2} value={params.coefA} onChange={(e) => setParams((p) => ({ ...p, coefA: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                  <label>b={params.coefB}<input type="range" min={-5} max={5} step={0.5} value={params.coefB} onChange={(e) => setParams((p) => ({ ...p, coefB: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                  <label>c={params.coefC}<input type="range" min={-5} max={5} step={0.5} value={params.coefC} onChange={(e) => setParams((p) => ({ ...p, coefC: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                </div>
              )}

              {currentExp.engineId === 'water_cycle' && (
                <div className="grid grid-cols-2 gap-3 text-xs font-bold">
                  <label>Solar: {params.solarIntensity}%<input type="range" min={20} max={100} value={params.solarIntensity} onChange={(e) => setParams((p) => ({ ...p, solarIntensity: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                  <label>Forest: {params.forestCover}%<input type="range" min={10} max={100} value={params.forestCover} onChange={(e) => setParams((p) => ({ ...p, forestCover: Number(e.target.value) }))} className="w-full accent-[#EA9BFB]" /></label>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Results, Observation Table, Concept & Conclusion */}
          <div className="lg:col-span-5 space-y-3.5">
            {currentExp.engineId === 'ohms_law' ? (
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[24px] bg-[#EA9BFB] p-4 text-center shadow-soft">
                  <div className="text-2xl font-extrabold">{currentAmps} A</div>
                  <div className="text-xs font-medium text-[#0C0910]/70">{lang === 'hi' ? 'धारा' : 'Current'}</div>
                </div>
                <div className="rounded-[24px] bg-[#FFF1A8] p-4 text-center shadow-soft">
                  <div className="text-2xl font-extrabold">{powerWatts} W</div>
                  <div className="text-xs font-medium text-[#0C0910]/70">{lang === 'hi' ? 'शक्ति' : 'Power'}</div>
                </div>
              </div>
            ) : (
              <div className="rounded-[24px] bg-[#EA9BFB] p-4 text-center shadow-soft">
                <div className="text-xs font-bold text-[#0C0910]/70">{lang === 'hi' ? 'लाइव परिणाम' : 'Live Result'}</div>
                <div className="text-sm font-extrabold mt-0.5">{telemetry || 'Running'}</div>
              </div>
            )}

            <div className="rounded-[24px] bg-white p-4 shadow-soft space-y-2.5">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span>{lang === 'hi' ? 'अवलोकन तालिका' : 'Observation Table'}</span>
                <span className="text-[#6E6D7A]">{expObservations.length}</span>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#F1F2F5]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#CDB8F0]/35 font-extrabold">
                    <tr>
                      <th className="py-2 px-3">#</th>
                      <th className="py-2 px-3">{lang === 'hi' ? 'समय' : 'Time'}</th>
                      <th className="py-2 px-3">{lang === 'hi' ? 'पाठ्यांक' : 'Reading'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expObservations.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="py-4 px-3 text-center text-[#6E6D7A]">
                          {lang === 'hi' ? 'पाठ्यांक सहेजने हेतु "+ Record" दबाएँ।' : 'Click "+ Record" to log observations.'}
                        </td>
                      </tr>
                    ) : (
                      expObservations.slice(0, 6).map((row, idx) => (
                        <tr key={row.id} className="border-t border-[#F1F2F5]">
                          <td className="py-2 px-3 font-bold">{idx + 1}</td>
                          <td className="py-2 px-3 text-[#6E6D7A]">{row.timestamp}</td>
                          <td className="py-2 px-3 font-semibold">{row.measuredOutput}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setParams(DEFAULT_PARAMS)}
                className="rounded-full border-[1.8px] border-[#0C0910] bg-white py-3 text-xs font-extrabold flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="h-3.5 w-3.5" /> {lang === 'hi' ? 'रीसेट' : 'Reset'}
              </button>
              <button
                type="button"
                onClick={recordRow}
                className="rounded-full bg-[#0C0910] py-3 text-xs font-extrabold text-white shadow-pill"
              >
                + Record
              </button>
            </div>

            <div className="rounded-[24px] bg-white p-4 shadow-soft space-y-2 text-xs">
              <div className="font-extrabold">{lang === 'hi' ? 'वैज्ञानिक सिद्धांत एवं निष्कर्ष' : 'Scientific Concept & Conclusion'}</div>
              <p className="text-[#6E6D7A]">{currentExp.principle[lang]}</p>
              <p className="font-semibold text-[#0C0910]">{currentExp.conclusion[lang]}</p>
              <div className="rounded-2xl bg-[#F1F2F5] p-3 text-[11px] text-[#6E6D7A]">
                <div className="font-bold text-[#0C0910] flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" /> {currentExp.license}
                </div>
                <div>{currentExp.attribution}</div>
              </div>
              {currentExp.externalUrl && (
                <a
                  href={currentExp.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#0C0910] underline"
                >
                  {isOnline
                    ? lang === 'hi' ? 'आधिकारिक PhET सिमुलेशन लिंक' : 'Official PhET External Link'
                    : lang === 'hi' ? 'बाहरी PhET हेतु इंटरनेट आवश्यक' : 'Online needed for external PhET'}{' '}
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

            <div className="rounded-[24px] bg-white p-4 shadow-soft space-y-2.5">
              {currentExp.quiz.map((q) => (
                <div key={q.id} className="space-y-1.5">
                  <div className="text-xs font-extrabold">{q.question[lang]}</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {q.options[lang].map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setQuizChoice((p) => ({ ...p, [q.id]: idx }))}
                        className={`rounded-xl px-2.5 py-1.5 text-left text-[11px] font-bold ${
                          quizChoice[q.id] !== undefined
                            ? idx === q.correctIndex
                              ? 'bg-emerald-100'
                              : quizChoice[q.id] === idx
                              ? 'bg-rose-100'
                              : 'bg-[#F1F2F5]'
                            : 'bg-[#F1F2F5]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => markExperimentDone(currentExp.id)}
                disabled={isDone}
                className={`w-full rounded-full py-2.5 text-xs font-extrabold flex items-center justify-center gap-1.5 ${
                  isDone ? 'bg-emerald-100 text-emerald-900' : 'bg-[#EA9BFB] text-[#0C0910]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isDone
                  ? lang === 'hi' ? 'प्रयोग सहेजा गया (+75 XP)' : 'Practical Saved (+75 XP)'
                  : lang === 'hi' ? 'प्रयोग प्रगति सहेजें (+75 XP)' : 'Save Experiment Progress (+75 XP)'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Virtual Lab Home & Catalogue
  const categoryCards: { cat: LabCategory; sub: string; bg: string }[] = [
    { cat: 'Physics', sub: lang === 'hi' ? 'परिपथ, प्रकाशिकी' : 'Circuits, optics', bg: '#CDB8F0' },
    { cat: 'Chemistry', sub: lang === 'hi' ? 'pH, अवस्थाएँ' : 'pH, reactions', bg: '#FFD4E2' },
    { cat: 'Biology', sub: lang === 'hi' ? 'कोशिका, आनुवंशिकी' : 'Cells, organelles', bg: '#FFF1A8' },
    { cat: 'Mathematics', sub: lang === 'hi' ? 'ग्राफ, फलन' : 'Graphs, functions', bg: '#EA9BFB' },
    { cat: 'Earth & Environment', sub: lang === 'hi' ? 'जल चक्र' : 'Water cycle', bg: '#CDB8F0' }
  ];

  return (
    <div className="space-y-5 pb-28 md:pb-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-extrabold text-[#0C0910]">
          {lang === 'hi' ? 'वर्चुअल लैब' : 'Virtual Lab'}
        </h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowInventory(true)}
            className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold shadow-sm inline-flex items-center gap-1"
          >
            <GitBranch className="h-3.5 w-3.5" /> PhET GitHub Inventory
          </button>
          <LanguageSwitch language={lang} onChange={setLanguage} />
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative pt-1 pb-2">
        <div className="absolute inset-x-4 top-0 bottom-0 rounded-[28px] bg-[#BCECD8] opacity-70" />
        <section className="relative bg-striped-banner rounded-[28px] p-5 sm:p-6 shadow-soft flex items-center justify-between">
          <div className="z-10 max-w-[60%]">
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight text-white">
              {lang === 'hi' ? 'प्रयोग करके' : 'Learn by'}
              <br />
              <span className="inline-block bg-[#FFF1A8] text-[#0C0910] px-2.5 py-0.5 rounded-lg my-1">
                {lang === 'hi' ? 'सीखें' : 'Experimenting'}
              </span>
            </h2>
            <p className="text-xs text-white/95 font-medium mt-1">
              {lang === 'hi'
                ? 'मोबाइल व डेस्कटॉप के लिए हल्के इंटरैक्टिव मॉडल'
                : 'Lightweight HTML5 Canvas Models · Offline Ready'}
            </p>
            <button
              type="button"
              onClick={() => setSelectedExperimentId(experiments[0]?.id || null)}
              className="mt-3.5 rounded-full bg-[#0C0910] px-6 py-2 text-xs font-bold text-white shadow"
            >
              {lang === 'hi' ? 'प्रयोग खोलें' : 'Explore'}
            </button>
          </div>
          <div className="z-10 shrink-0">
            <AssetIcon name="flask" alt="Virtual Lab Flask" className="w-28 h-28 sm:w-36 sm:h-36 object-contain drop-shadow-lg" eager />
          </div>
        </section>
      </div>

      {/* Teacher-Assigned Virtual Labs */}
      {assignedLabs.length > 0 && (
        <div className="space-y-2">
          <div className="text-sm font-extrabold">
            {lang === 'hi' ? 'शिक्षक द्वारा निर्दिष्ट प्रयोग' : 'Teacher-Assigned Practicals'}
          </div>
          {assignedLabs.map((asg) => (
            <div
              key={asg.id}
              onClick={() => asg.experimentId && setSelectedExperimentId(asg.experimentId)}
              className="cursor-pointer rounded-[24px] bg-[#FFF1A8] p-3.5 shadow-soft flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="h-11 w-11 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <AssetIcon name="bulb" className="w-7 h-7 object-contain" />
                </span>
                <div>
                  <div className="text-sm font-extrabold">{asg.title}</div>
                  <div className="text-xs text-[#0C0910]/70">
                    {asg.board} · Cl {asg.classLevel} · Due {asg.dueDate}
                  </div>
                </div>
              </div>
              <CircleArrowButton size="sm" />
            </div>
          ))}
        </div>
      )}

      {/* Categories */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-base font-extrabold">{lang === 'hi' ? 'श्रेणियाँ' : 'Categories'}</h3>
          <button
            type="button"
            onClick={() => setFilterByMyClass((v) => !v)}
            className="text-xs font-bold text-[#6E6D7A] underline"
          >
            {filterByMyClass
              ? lang === 'hi' ? `केवल कक्षा ${profile.classLevel}` : `Class ${profile.classLevel} Only`
              : lang === 'hi' ? 'सभी कक्षाएँ (8–12)' : 'All Classes (8–12)'}
          </button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {categoryCards.map((c) => (
            <NotchedCard
              key={c.cat}
              bgColor={c.bg}
              asset={CAT_ASSETS[c.cat]}
              onClick={() => setCategory(category === c.cat ? 'All' : c.cat)}
              className={category === c.cat ? 'ring-2 ring-[#0C0910]' : ''}
            >
              <div className="text-sm font-extrabold">{c.cat === 'Mathematics' ? 'Maths' : c.cat}</div>
              <div className="text-[11px] font-medium text-[#0C0910]/65 mt-0.5">{c.sub}</div>
            </NotchedCard>
          ))}
        </div>
      </div>

      {/* Experiments List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredExperiments.map((exp) => (
          <div
            key={exp.id}
            onClick={() => setSelectedExperimentId(exp.id)}
            className="cursor-pointer rounded-[24px] bg-white p-4 shadow-soft flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <span className="h-12 w-12 rounded-2xl bg-[#F1F2F5] flex items-center justify-center">
                <AssetIcon name={CAT_ASSETS[exp.category]} className="w-8 h-8 object-contain" />
              </span>
              <div>
                <div className="text-sm font-extrabold">{exp.name[lang]}</div>
                <div className="text-[11px] text-[#6E6D7A]">
                  {exp.category} · {exp.offlineCapable ? 'Offline Canvas' : 'Online'}
                </div>
              </div>
            </div>
            <CircleArrowButton size="sm" />
          </div>
        ))}
      </div>

      {/* PhET GitHub Inventory & Licensing Audit Modal */}
      {showInventory && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-3xl rounded-[32px] bg-white shadow-pill overflow-hidden flex flex-col max-h-[88vh]">
            <div className="px-5 py-4 border-b border-[#F1F2F5] flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold">PhET GitHub Inventory (github.com/phetsims)</h3>
                <p className="text-[11px] text-[#6E6D7A]">
                  Regular PhET simulations use CC BY-NC 4.0; sim source uses GPLv3; common SceneryStack uses MIT.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowInventory(false)}
                className="h-9 w-9 rounded-full bg-[#F1F2F5] flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-y-auto p-5">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F1F2F5] font-extrabold">
                  <tr>
                    <th className="py-2 px-3">Repository</th>
                    <th className="py-2 px-3">Kind</th>
                    <th className="py-2 px-3">License</th>
                    <th className="py-2 px-3">HTML5 / Mobile</th>
                    <th className="py-2 px-3">Integration Decision</th>
                  </tr>
                </thead>
                <tbody>
                  {PHET_GITHUB_INVENTORY.map((item) => (
                    <tr key={item.repo} className="border-t border-[#F1F2F5]">
                      <td className="py-2.5 px-3 font-extrabold">
                        <a href={item.url} target="_blank" rel="noreferrer" className="underline">
                          {item.repo}
                        </a>
                      </td>
                      <td className="py-2.5 px-3">{item.kind}</td>
                      <td className="py-2.5 px-3">{item.license}</td>
                      <td className="py-2.5 px-3">{item.html5Ready && item.mobileSuitable ? 'Yes' : 'No'}</td>
                      <td className="py-2.5 px-3 text-[#6E6D7A]">{item.integrationDecision}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

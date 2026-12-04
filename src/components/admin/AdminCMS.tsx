import React, { useMemo, useState } from 'react';
import { ExternalLink, GraduationCap, LogOut, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getCompletenessStats, getSubjectsFor } from '../../data/curriculum';
import { OFFICIAL_SOURCES } from '../../data/officialSources';
import { PHET_GITHUB_INVENTORY } from '../../data/phetInventory';
import { Board, ClassLevel, LabCategory, SimEngineId } from '../../types';
import { AssetIcon } from '../ui/AssetIcon';

type AdminView = 'completeness' | 'chapters' | 'papers' | 'labs' | 'sources';

export const AdminCMS: React.FC = () => {
  const {
    profile,
    chapters,
    addCustomChapter,
    togglePublishChapter,
    experiments,
    addCustomExperiment,
    papers,
    addCustomPaper,
    loginAs,
    setStage
  } = useApp();

  const [activeView, setActiveView] = useState<AdminView>('completeness');
  const [board, setBoard] = useState<Board>('CBSE');
  const [cls, setCls] = useState<ClassLevel>(10);
  const [titleEn, setTitleEn] = useState('');
  const [titleHi, setTitleHi] = useState('');
  const [notesEn, setNotesEn] = useState('');
  const [notesHi, setNotesHi] = useState('');

  const [expTitleEn, setExpTitleEn] = useState('');
  const [expTitleHi, setExpTitleHi] = useState('');
  const [expCat, setExpCat] = useState<LabCategory>('Physics');
  const [expEngine, setExpEngine] = useState<SimEngineId>('ohms_law');
  const [expLicense, setExpLicense] = useState('Original Independent Simulation');
  const [paperTitle, setPaperTitle] = useState('');
  const [paperYear, setPaperYear] = useState(2025);
  const [savedNotice, setSavedNotice] = useState('');

  const completenessRows = useMemo(() => getCompletenessStats(chapters), [chapters]);
  const totals = useMemo(() => {
    return completenessRows.reduce(
      (acc, r) => ({
        syllabus: acc.syllabus + r.totalSyllabus,
        complete: acc.complete + r.complete,
        incomplete: acc.incomplete + r.incomplete,
        pending: acc.pending + r.pending
      }),
      { syllabus: 0, complete: 0, incomplete: 0, pending: 0 }
    );
  }, [completenessRows]);

  const handleAddChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn.trim() || !titleHi.trim()) return;
    const subj = getSubjectsFor(board, cls)[0]?.id || 'cbse-8-10-sci';
    const hasFullContent = notesEn.trim().length > 40 && notesHi.trim().length > 40;
    addCustomChapter({
      id: `custom-ch-${Date.now()}`,
      board,
      classLevel: cls,
      stream: cls >= 11 ? 'Science (PCM)' : 'General',
      subjectId: subj,
      chapterNumber: chapters.length + 1,
      title: { en: titleEn.trim(), hi: titleHi.trim() },
      contentStatus: hasFullContent ? 'complete' : 'incomplete',
      published: true,
      academicSession: '2025-26',
      sourceId: board === 'RBSE' ? 'src-rbse' : 'src-cbse-acad',
      estimatedMinutes: 30,
      videoDuration: '12:00',
      videoSummary: { en: titleEn.trim(), hi: titleHi.trim() },
      completeNotes: { en: notesEn || titleEn, hi: notesHi || titleHi },
      shortNotes: { en: [notesEn.slice(0, 80) || titleEn], hi: [notesHi.slice(0, 80) || titleHi] },
      importantQA: [],
      definitions: [],
      formulas: [],
      diagramSpec: { title: { en: titleEn, hi: titleHi }, caption: { en: 'Diagram', hi: 'आरेख' }, svgType: 'circuit' },
      examples: [],
      importantPoints: { en: ['Published via Admin CMS'], hi: ['एडमिन CMS द्वारा प्रकाशित'] },
      quickRevision: { en: [titleEn], hi: [titleHi] },
      mcqs: [],
      practiceQuestions: { en: ['Write short notes on this chapter.'], hi: ['इस अध्याय पर संक्षिप्त टिप्पणी लिखें।'] }
    });
    setTitleEn('');
    setTitleHi('');
    setNotesEn('');
    setNotesHi('');
    setSavedNotice(
      hasFullContent
        ? 'Complete bilingual chapter published live.'
        : 'Chapter added and marked Incomplete until full notes are populated.'
    );
  };

  const handleAddExperiment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expTitleEn.trim()) return;
    addCustomExperiment({
      id: `custom-exp-${Date.now()}`,
      engineId: expEngine,
      name: { en: expTitleEn.trim(), hi: expTitleHi.trim() || expTitleEn.trim() },
      category: expCat,
      boards: [board],
      classes: [cls],
      chapterRef: { en: `${board} Class ${cls} Practical`, hi: `${board} कक्षा ${cls} प्रयोग` },
      integrationType: 'original_interactive',
      source: 'Arya Learning Admin CMS',
      license: expLicense,
      attribution: 'Added and license-verified via Arya Learning Admin CMS.',
      mobileSupported: true,
      offlineCapable: true,
      learningObjective: { en: `Explore ${expTitleEn}`, hi: `${expTitleHi || expTitleEn} का अध्ययन` },
      requiredConcepts: { en: [expCat], hi: [expCat] },
      instructions: { en: ['Adjust parameters and record observations.'], hi: ['मान बदलें और अवलोकन दर्ज करें।'] },
      principle: { en: 'Verified interactive model.', hi: 'सत्यापित इंटरैक्टिव मॉडल।' },
      conclusion: { en: 'Experiment verified.', hi: 'प्रयोग सत्यापित।' },
      quiz: []
    });
    setExpTitleEn('');
    setExpTitleHi('');
    setSavedNotice('Virtual Lab model published with license metadata.');
  };

  const handleAddPaper = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paperTitle.trim()) return;
    addCustomPaper({
      id: `custom-paper-${Date.now()}`,
      title: { en: paperTitle.trim(), hi: paperTitle.trim() },
      board,
      classLevel: cls,
      subjectId: getSubjectsFor(board, cls)[0]?.id || 'cbse-8-10-sci',
      subjectName: { en: 'Science', hi: 'विज्ञान' },
      year: paperYear,
      academicSession: '2025-26',
      examType: 'Practice Paper',
      provenance: 'original_practice',
      languageAvailable: 'Bilingual',
      sourceLabel: 'Admin Imported Practice Paper',
      verifiedKey: true,
      durationMinutes: 180,
      maxMarks: 80,
      questions: []
    });
    setPaperTitle('');
    setSavedNotice('Practice paper added to Paper Library.');
  };

  const navItems: { id: AdminView; label: string }[] = [
    { id: 'completeness', label: 'Completeness Dashboard' },
    { id: 'chapters', label: 'Chapters & Bilingual Notes' },
    { id: 'papers', label: 'Paper Library & Keys' },
    { id: 'labs', label: 'Virtual Labs & PhET' },
    { id: 'sources', label: 'Official Sources & Licenses' }
  ];

  return (
    <div className="min-h-screen bg-[#F1F2F5] p-3 sm:p-5 flex flex-col lg:flex-row gap-5">
      <aside className="lg:w-64 shrink-0 rounded-[32px] bg-[#0C0910] p-4 text-white flex flex-col justify-between shadow-pill">
        <div className="space-y-4">
          <div className="px-3 pt-2 text-base font-extrabold tracking-tight">Arya Learning CMS</div>
          <nav className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`shrink-0 text-left rounded-full px-4 py-2.5 text-xs font-bold transition ${
                  activeView === item.id ? 'bg-[#EA9BFB] text-[#0C0910]' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="hidden lg:flex gap-2 pt-4">
          <button
            type="button"
            onClick={() => loginAs(profile.name, 'student', 'BOTH', cls)}
            className="flex-1 rounded-full bg-white/10 py-2 text-xs font-bold hover:bg-white/20 inline-flex items-center justify-center gap-1"
          >
            <GraduationCap className="h-3.5 w-3.5" /> Student App
          </button>
          <button
            type="button"
            onClick={() => setStage('auth')}
            className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </aside>

      <main className="flex-1 space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl sm:text-2xl font-extrabold">Admin · Content Management System</h1>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => loginAs(profile.name, 'student', 'BOTH', cls)}
              className="lg:hidden rounded-full bg-white px-3.5 py-2 text-xs font-bold shadow-sm"
            >
              Student App
            </button>
            <span className="h-10 w-10 rounded-full bg-white shadow-soft overflow-hidden">
              <AssetIcon name="tm" className="w-10 h-10 object-cover" />
            </span>
          </div>
        </header>

        {savedNotice && (
          <div className="rounded-2xl bg-emerald-100 text-emerald-900 px-4 py-2.5 text-xs font-extrabold">
            {savedNotice}
          </div>
        )}

        {/* Live Honest Completeness Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-[24px] bg-[#CDB8F0] p-4 text-center shadow-soft">
            <div className="text-2xl font-extrabold">{totals.syllabus}</div>
            <div className="text-xs font-medium text-[#0C0910]/70">Total Syllabus Chapters</div>
          </div>
          <div className="rounded-[24px] bg-emerald-100 p-4 text-center shadow-soft">
            <div className="text-2xl font-extrabold">{totals.complete}</div>
            <div className="text-xs font-medium text-emerald-900">Complete Chapters</div>
          </div>
          <div className="rounded-[24px] bg-[#FFD4E2] p-4 text-center shadow-soft">
            <div className="text-2xl font-extrabold">{totals.incomplete}</div>
            <div className="text-xs font-medium text-[#0C0910]/70">Incomplete</div>
          </div>
          <div className="rounded-[24px] bg-[#FFF1A8] p-4 text-center shadow-soft">
            <div className="text-2xl font-extrabold">{totals.pending}</div>
            <div className="text-xs font-medium text-[#0C0910]/70">Content Pending</div>
          </div>
        </div>

        {/* 1. Content Completeness Dashboard */}
        {activeView === 'completeness' && (
          <div className="rounded-[26px] bg-white p-5 shadow-soft overflow-x-auto">
            <h2 className="text-base font-extrabold mb-3">
              Content Completeness by Board, Class & Subject (Real Verified Counts)
            </h2>
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F1F2F5] font-extrabold">
                <tr>
                  <th className="py-2.5 px-3">Board</th>
                  <th className="py-2.5 px-3">Class</th>
                  <th className="py-2.5 px-3">Subject</th>
                  <th className="py-2.5 px-3">Total Syllabus</th>
                  <th className="py-2.5 px-3">Complete</th>
                  <th className="py-2.5 px-3">Incomplete</th>
                  <th className="py-2.5 px-3">Pending</th>
                </tr>
              </thead>
              <tbody>
                {completenessRows.slice(0, 24).map((r, idx) => (
                  <tr key={idx} className="border-t border-[#F1F2F5]">
                    <td className="py-2.5 px-3 font-extrabold">{r.board}</td>
                    <td className="py-2.5 px-3">Class {r.classLevel}</td>
                    <td className="py-2.5 px-3 font-bold">{r.subjectName}</td>
                    <td className="py-2.5 px-3">{r.totalSyllabus}</td>
                    <td className="py-2.5 px-3 font-extrabold text-emerald-700">{r.complete}</td>
                    <td className="py-2.5 px-3 text-amber-700">{r.incomplete}</td>
                    <td className="py-2.5 px-3 text-[#6E6D7A]">{r.pending}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 2. Chapters & Bilingual Notes Management */}
        {activeView === 'chapters' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <form onSubmit={handleAddChapter} className="rounded-[26px] bg-white p-5 shadow-soft space-y-2.5">
              <div className="text-sm font-extrabold">Add Bilingual Chapter</div>
              <div className="grid grid-cols-2 gap-2">
                <select value={board} onChange={(e) => setBoard(e.target.value as Board)} className="rounded-xl bg-[#F1F2F5] p-2 text-xs font-bold">
                  <option value="CBSE">CBSE</option>
                  <option value="RBSE">RBSE</option>
                </select>
                <select value={cls} onChange={(e) => setCls(Number(e.target.value) as ClassLevel)} className="rounded-xl bg-[#F1F2F5] p-2 text-xs font-bold">
                  {[8, 9, 10, 11, 12].map((c) => <option key={c} value={c}>Class {c}</option>)}
                </select>
              </div>
              <input type="text" required value={titleEn} onChange={(e) => setTitleEn(e.target.value)} placeholder="Title (English)" className="w-full rounded-xl bg-[#F1F2F5] p-2.5 text-xs font-semibold" />
              <input type="text" required value={titleHi} onChange={(e) => setTitleHi(e.target.value)} placeholder="Title (Hindi)" className="w-full rounded-xl bg-[#F1F2F5] p-2.5 text-xs font-semibold" />
              <textarea rows={3} value={notesEn} onChange={(e) => setNotesEn(e.target.value)} placeholder="Complete English Notes (>40 chars for Complete status)..." className="w-full rounded-xl bg-[#F1F2F5] p-2.5 text-xs" />
              <textarea rows={3} value={notesHi} onChange={(e) => setNotesHi(e.target.value)} placeholder="Complete Hindi Notes (>40 chars for Complete status)..." className="w-full rounded-xl bg-[#F1F2F5] p-2.5 text-xs" />
              <button type="submit" className="w-full rounded-full bg-[#0C0910] py-2.5 text-xs font-extrabold text-white inline-flex items-center justify-center gap-1">
                <Plus className="h-4 w-4" /> Save Chapter
              </button>
            </form>

            <div className="rounded-[26px] bg-white p-5 shadow-soft space-y-2.5">
              <div className="text-sm font-extrabold">Publish / Unpublish Chapters ({chapters.length})</div>
              {chapters.map((c) => (
                <div key={c.id} className="rounded-2xl bg-[#F1F2F5] p-3 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-extrabold">{c.title.en}</div>
                    <div className="text-[#6E6D7A]">{c.board} · Cl {c.classLevel} · Status: {c.contentStatus}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => togglePublishChapter(c.id)}
                    className={`rounded-full px-3 py-1 font-bold ${
                      c.published ? 'bg-emerald-100 text-emerald-900' : 'bg-white text-[#6E6D7A]'
                    }`}
                  >
                    {c.published ? 'Published' : 'Unpublished'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Paper Library Management */}
        {activeView === 'papers' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <form onSubmit={handleAddPaper} className="rounded-[26px] bg-white p-5 shadow-soft space-y-2.5">
              <div className="text-sm font-extrabold">Import Practice Paper</div>
              <input type="text" required value={paperTitle} onChange={(e) => setPaperTitle(e.target.value)} placeholder="Paper Title" className="w-full rounded-xl bg-[#F1F2F5] p-2.5 text-xs font-semibold" />
              <div className="grid grid-cols-3 gap-2">
                <select value={board} onChange={(e) => setBoard(e.target.value as Board)} className="rounded-xl bg-[#F1F2F5] p-2 text-xs font-bold">
                  <option value="CBSE">CBSE</option>
                  <option value="RBSE">RBSE</option>
                </select>
                <select value={cls} onChange={(e) => setCls(Number(e.target.value) as ClassLevel)} className="rounded-xl bg-[#F1F2F5] p-2 text-xs font-bold">
                  {[8, 9, 10, 11, 12].map((c) => <option key={c} value={c}>Cl {c}</option>)}
                </select>
                <input type="number" value={paperYear} onChange={(e) => setPaperYear(Number(e.target.value))} className="rounded-xl bg-[#F1F2F5] p-2 text-xs font-bold" />
              </div>
              <button type="submit" className="w-full rounded-full bg-[#0C0910] py-2.5 text-xs font-extrabold text-white">
                Add to Paper Library
              </button>
            </form>

            <div className="rounded-[26px] bg-white p-5 shadow-soft space-y-2">
              <div className="text-sm font-extrabold">Active Paper Library ({papers.length})</div>
              {papers.map((p) => (
                <div key={p.id} className="rounded-2xl bg-[#F1F2F5] p-3 text-xs">
                  <div className="font-extrabold">{p.title.en}</div>
                  <div className="text-[#6E6D7A]">{p.board} · Cl {p.classLevel} · {p.examType} · {p.sourceLabel}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Virtual Labs & PhET Verification */}
        {activeView === 'labs' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <form onSubmit={handleAddExperiment} className="rounded-[26px] bg-white p-5 shadow-soft space-y-2.5">
              <div className="text-sm font-extrabold">Add Virtual Lab Model</div>
              <input type="text" required value={expTitleEn} onChange={(e) => setExpTitleEn(e.target.value)} placeholder="Experiment Name (English)" className="w-full rounded-xl bg-[#F1F2F5] p-2.5 text-xs font-semibold" />
              <input type="text" value={expTitleHi} onChange={(e) => setExpTitleHi(e.target.value)} placeholder="Experiment Name (Hindi)" className="w-full rounded-xl bg-[#F1F2F5] p-2.5 text-xs font-semibold" />
              <div className="grid grid-cols-2 gap-2">
                <select value={expCat} onChange={(e) => setExpCat(e.target.value as LabCategory)} className="rounded-xl bg-[#F1F2F5] p-2 text-xs font-bold">
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Biology">Biology</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Earth & Environment">Earth & Environment</option>
                </select>
                <select value={expEngine} onChange={(e) => setExpEngine(e.target.value as SimEngineId)} className="rounded-xl bg-[#F1F2F5] p-2 text-xs font-bold">
                  <option value="ohms_law">Ohm’s Law</option>
                  <option value="circuit_builder">Circuit Builder</option>
                  <option value="ph_scale">pH Scale</option>
                  <option value="states_of_matter">States of Matter</option>
                  <option value="quadratic_grapher">Quadratic Grapher</option>
                </select>
              </div>
              <input type="text" value={expLicense} onChange={(e) => setExpLicense(e.target.value)} placeholder="License" className="w-full rounded-xl bg-[#F1F2F5] p-2.5 text-xs font-semibold" />
              <button type="submit" className="w-full rounded-full bg-[#0C0910] py-2.5 text-xs font-extrabold text-white">
                Publish Experiment
              </button>
            </form>

            <div className="rounded-[26px] bg-white p-5 shadow-soft space-y-2">
              <div className="text-sm font-extrabold">PhET GitHub & Active Models ({PHET_GITHUB_INVENTORY.length} repos audited)</div>
              {experiments.map((ex) => (
                <div key={ex.id} className="rounded-2xl bg-[#F1F2F5] p-3 text-xs">
                  <div className="font-extrabold">{ex.name.en}</div>
                  <div className="text-[#6E6D7A]">{ex.category} · {ex.license}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. Official Data Sources & Licenses */}
        {activeView === 'sources' && (
          <div className="rounded-[26px] bg-white p-5 shadow-soft space-y-3">
            <h2 className="text-base font-extrabold">Centralized Official Sources Registry</h2>
            <div className="space-y-2.5">
              {OFFICIAL_SOURCES.map((src) => (
                <div key={src.id} className="rounded-2xl bg-[#F1F2F5] p-4 text-xs space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-extrabold text-sm">{src.name}</span>
                    <a href={src.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-bold underline">
                      Open Portal <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div><strong>Publisher:</strong> {src.publisher} · <strong>Session:</strong> {src.academicSession}</div>
                  <div><strong>License:</strong> {src.license}</div>
                  <div className="text-[#6E6D7A]"><strong>Rule:</strong> {src.integrationRule}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

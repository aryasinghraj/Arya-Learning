import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, Clock, Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { HISTORICAL_PATTERNS, generateAIModelPaper } from '../../data/examsData';
import { ClassLevel, ExamPaper, ExamType } from '../../types';
import { AssetIcon, AssetName } from '../ui/AssetIcon';
import { BlackPillCTA, CircleArrowButton, LanguageSwitch } from '../ui/DesignPrimitives';

const PAPER_BG = ['#CDB8F0', '#FFF1A8', '#FFD4E2', '#FFFFFF', '#FFFFFF', '#EA9BFB'];

export const ExamsSection: React.FC = () => {
  const {
    profile,
    setLanguage,
    setActiveBoard,
    updateProfile,
    papers,
    addCustomPaper,
    examPresetType,
    setExamPresetType,
    awardXP
  } = useApp();
  const lang = profile.language;

  const [examTypeFilter, setExamTypeFilter] = useState<string>(examPresetType || 'All');
  const [classFilter, setClassFilter] = useState<'All' | ClassLevel>('All');
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [showGenerator, setShowGenerator] = useState(false);
  const [activePaper, setActivePaper] = useState<ExamPaper | null>(null);
  const [previewPaper, setPreviewPaper] = useState<ExamPaper | null>(null);
  const [showAnswerKeyInPreview, setShowAnswerKeyInPreview] = useState(true);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (examPresetType && examPresetType !== 'All') {
      setExamTypeFilter(examPresetType);
      setExamPresetType('All');
    }
  }, [examPresetType, setExamPresetType]);

  const filteredPapers = useMemo(() => {
    return papers.filter((p) => {
      if (p.board !== profile.activeBoard) return false;
      if (classFilter !== 'All' && p.classLevel !== classFilter) return false;
      if (examTypeFilter !== 'All' && p.examType !== examTypeFilter) return false;
      if (yearFilter !== 'All' && String(p.year) !== yearFilter) return false;
      return true;
    });
  }, [papers, profile.activeBoard, classFilter, examTypeFilter, yearFilter]);

  const handleGenerateAI = () => {
    const generated = generateAIModelPaper(
      profile.activeBoard,
      profile.classLevel,
      profile.activeBoard === 'RBSE' ? 'RBSE Science & Mathematics' : 'Science & Mathematics'
    );
    addCustomPaper(generated);
    setActivePaper(generated);
    setShowGenerator(false);
    setAnswers({});
    setSubmitted(false);
  };

  const downloadPaperSheet = (paper: ExamPaper) => {
    if (paper.provenance === 'official_external' && paper.officialPortalUrl) {
      window.open(paper.officialPortalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const lines = [
      `${paper.title[lang]}`,
      `Board: ${paper.board} | Class: ${paper.classLevel} | Year: ${paper.year} | Max Marks: ${paper.maxMarks} | Duration: ${paper.durationMinutes} min`,
      `Provenance: ${paper.sourceLabel}`,
      '------------------------------------------------------------',
      ...paper.questions.flatMap((q, i) => [
        `Q${i + 1} (${q.marks}M) [${q.topic}]: ${q.question[lang]}`,
        ...(q.options ? q.options[lang].map((o, oi) => `   (${String.fromCharCode(65 + oi)}) ${o}`) : []),
        `   Verified Solution: ${q.solution[lang]}`,
        ''
      ])
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${paper.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Interactive Mock Test / Paper Runner
  if (activePaper) {
    const score = activePaper.questions.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? q.marks : 0),
      0
    );
    const totalMarks = activePaper.questions.reduce((acc, q) => acc + q.marks, 0);

    return (
      <div className="space-y-4 pb-28 md:pb-8">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActivePaper(null)}
              className="h-11 w-11 rounded-full bg-white shadow-sm flex items-center justify-center"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold">{activePaper.title[lang]}</h1>
              <div className="text-[11px] font-medium text-[#6E6D7A]">
                {activePaper.board} · {lang === 'hi' ? 'कक्षा' : 'Class'} {activePaper.classLevel} · {activePaper.maxMarks}{' '}
                {lang === 'hi' ? 'अंक' : 'Marks'}
              </div>
            </div>
          </div>
          <LanguageSwitch language={lang} onChange={setLanguage} />
        </div>

        <div className="rounded-[20px] bg-striped-yellow px-4 py-3 text-xs font-bold text-[#0C0910]">
          {activePaper.provenance === 'ai_generated'
            ? lang === 'hi'
              ? 'यह AI अभ्यास पेपर है (आधिकारिक बोर्ड पेपर नहीं)। परीक्षा में प्रश्नों के आने की गारंटी नहीं है।'
              : 'AI-Generated Practice Paper (not an official board paper). Questions are for practice only.'
            : activePaper.sourceLabel}
        </div>

        <div className="space-y-3">
          {activePaper.questions.map((q, idx) => (
            <div key={q.id} className="rounded-[24px] bg-white p-5 shadow-soft space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-[#6E6D7A]">
                <span>{q.section} · {q.topic}</span>
                <span className="rounded-full bg-[#FFF1A8] px-2.5 py-0.5 text-[#0C0910]">{q.marks}M</span>
              </div>
              <div className="text-sm font-extrabold">
                Q{idx + 1}. {q.question[lang]}
              </div>
              {q.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options[lang].map((opt, oi) => {
                    const chosen = answers[q.id] === oi;
                    let cls = chosen ? 'bg-[#CDB8F0] ring-2 ring-[#0C0910]' : 'bg-[#F1F2F5]';
                    if (submitted) {
                      if (oi === q.correctIndex) cls = 'bg-emerald-100 ring-2 ring-emerald-500';
                      else if (chosen) cls = 'bg-rose-100 ring-2 ring-rose-500';
                    }
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: oi }))}
                        className={`rounded-2xl px-3.5 py-2.5 text-left text-xs font-bold transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {submitted && (
                <div className="rounded-2xl bg-[#F1F2F5] p-3 text-xs">
                  <strong>{lang === 'hi' ? 'सत्यापित समाधान:' : 'Verified Solution:'}</strong> {q.solution[lang]}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="rounded-[24px] bg-white p-4 shadow-soft flex items-center justify-between">
          {submitted ? (
            <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-700">
              <CheckCircle2 className="h-5 w-5" />
              {lang === 'hi' ? 'स्कोर:' : 'Score:'} {score} / {totalMarks} (+40 XP)
            </div>
          ) : (
            <div className="text-xs font-semibold text-[#6E6D7A] flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {activePaper.durationMinutes} min
            </div>
          )}
          {!submitted && (
            <button
              type="button"
              onClick={() => {
                setSubmitted(true);
                awardXP(40, 15);
              }}
              className="rounded-full bg-[#0C0910] px-6 py-2.5 text-xs font-bold text-white"
            >
              {lang === 'hi' ? 'सबमिट करें' : 'Submit & View Key'}
            </button>
          )}
        </div>
      </div>
    );
  }

  // AI Model Paper Generator (Pure Language)
  if (showGenerator) {
    return (
      <div className="space-y-4 pb-28 md:pb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowGenerator(false)}
              className="h-11 w-11 rounded-full bg-white shadow-sm flex items-center justify-center"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h1 className="text-xl font-extrabold">
              {lang === 'hi' ? 'AI मॉडल पेपर जनरेटर' : 'AI Practice Paper Generator'}
            </h1>
          </div>
          <LanguageSwitch language={lang} onChange={setLanguage} />
        </div>

        <div className="rounded-[24px] bg-striped-banner p-5 shadow-soft space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0C0910] px-3 py-1 text-[10px] font-bold text-white">
            <AssetIcon name="robot" className="w-4 h-4 object-contain" />
            {lang === 'hi' ? 'AI द्वारा निर्मित अभ्यास पेपर' : 'AI-GENERATED PRACTICE PAPER'}
          </span>
          <div className="text-lg font-extrabold text-[#0C0910]">
            {lang === 'hi' ? 'ऐतिहासिक पैटर्न आधारित अभ्यास पेपर बनाएँ' : 'Create a Historical-Pattern Practice Paper'}
          </div>
          <div className="text-xs font-medium text-[#0C0910]/80">
            {profile.activeBoard} · {lang === 'hi' ? 'कक्षा' : 'Class'} {profile.classLevel}
          </div>
        </div>

        <div className="rounded-[24px] bg-striped-lavender p-4 shadow-soft space-y-2">
          <div className="text-sm font-extrabold">
            {lang === 'hi' ? 'पैटर्न विश्लेषण' : 'Pattern Analysis'}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {HISTORICAL_PATTERNS[profile.activeBoard].map((pat, i) => (
              <div key={i} className="rounded-xl bg-white/85 px-3 py-2 text-xs font-bold flex justify-between">
                <span>{pat.topic}</span>
                <span>{pat.weightage}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-full bg-striped-yellow px-4 py-2.5 text-center text-xs font-bold text-[#0C0910]">
          {lang === 'hi'
            ? 'चेतावनी: यह अभ्यास पेपर है। परीक्षा में इसके प्रश्न आने की कोई गारंटी नहीं है।'
            : 'Notice: AI-generated papers are for practice only and are never guaranteed to appear in board exams.'}
        </div>

        <BlackPillCTA
          label={lang === 'hi' ? 'अभ्यास पेपर बनाएँ' : 'Generate Practice Paper'}
          onClick={handleGenerateAI}
        />
      </div>
    );
  }

  const examTypes: ('All' | ExamType)[] = [
    'All',
    'Previous Year Board',
    'Official Sample Paper',
    'Model Paper',
    'Half-Yearly',
    'Quarterly',
    'Pre-Board',
    'Question Bank',
    'Practice Paper'
  ];

  return (
    <div className="space-y-4 pb-28 md:pb-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0C0910]">
            {lang === 'hi' ? 'परीक्षा एवं प्रश्न पत्र पुस्तकालय' : 'Paper Library & Mock Exams'}
          </h1>
          <p className="text-xs text-[#6E6D7A] font-medium">
            {lang === 'hi'
              ? 'आधिकारिक बोर्ड लिंक, अभ्यास पेपर और PDF पूर्वावलोकन'
              : 'Official board portals, original practice papers & printable PDF preview'}
          </p>
        </div>
        <LanguageSwitch language={lang} onChange={setLanguage} />
      </div>

      {/* Filters */}
      <div className="rounded-[24px] bg-white p-4 shadow-soft space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {(['CBSE', 'RBSE'] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setActiveBoard(b)}
              className={`rounded-full px-4 py-1.5 text-xs font-extrabold ${
                profile.activeBoard === b ? 'bg-[#0C0910] text-white' : 'bg-[#F1F2F5] text-[#0C0910]'
              }`}
            >
              {b}
            </button>
          ))}
          <select
            value={classFilter}
            onChange={(e) => {
              const val = e.target.value;
              if (val === 'All') setClassFilter('All');
              else {
                const clsNum = Number(val) as ClassLevel;
                setClassFilter(clsNum);
                updateProfile({ classLevel: clsNum });
              }
            }}
            className="rounded-full bg-[#F1F2F5] px-3.5 py-1.5 text-xs font-bold"
          >
            <option value="All">{lang === 'hi' ? 'सभी कक्षाएँ (8–12)' : 'All Classes (8–12)'}</option>
            {[8, 9, 10, 11, 12].map((c) => (
              <option key={c} value={c}>
                {lang === 'hi' ? `कक्षा ${c}` : `Class ${c}`}
              </option>
            ))}
          </select>
          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            className="rounded-full bg-[#F1F2F5] px-3.5 py-1.5 text-xs font-bold"
          >
            <option value="All">{lang === 'hi' ? 'सभी वर्ष' : 'All Years'}</option>
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
          </select>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {examTypes.map((et) => (
            <button
              key={et}
              type="button"
              onClick={() => setExamTypeFilter(et)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                examTypeFilter === et ? 'bg-[#EA9BFB] text-[#0C0910]' : 'bg-[#F1F2F5] text-[#6E6D7A]'
              }`}
            >
              {et}
            </button>
          ))}
        </div>
      </div>

      {/* AI Generator Banner */}
      <div
        onClick={() => setShowGenerator(true)}
        className="cursor-pointer rounded-[26px] bg-striped-banner p-4 shadow-soft flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3">
          <span className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-sm">
            <AssetIcon name="robot" className="w-8 h-8 object-contain" />
          </span>
          <div>
            <div className="text-sm font-extrabold">
              {lang === 'hi' ? 'AI अभ्यास पेपर जनरेटर' : 'AI Practice Paper Generator'}
            </div>
            <div className="text-xs font-medium text-[#0C0910]/75">
              {lang === 'hi' ? 'ऐतिहासिक आवृत्ति पैटर्न विश्लेषण' : 'Historical pattern & weightage practice'}
            </div>
          </div>
        </div>
        <CircleArrowButton />
      </div>

      {/* Paper Cards */}
      <div className="space-y-3">
        {filteredPapers.map((paper, idx) => {
          const bg = PAPER_BG[idx % PAPER_BG.length];
          const iconAsset: AssetName = paper.examType === 'Pre-Board' ? 'cap' : 'doc';
          return (
            <div
              key={paper.id}
              className="rounded-[28px] p-4 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{ backgroundColor: bg }}
            >
              <div className="flex items-center gap-3.5">
                <span className="h-14 w-14 shrink-0 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <AssetIcon name={iconAsset} className="w-9 h-9 object-contain" />
                </span>
                <div>
                  <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
                    <span className="rounded-full bg-white px-2 py-0.5">{paper.board} · Cl {paper.classLevel}</span>
                    <span className="rounded-full bg-white px-2 py-0.5">{paper.examType}</span>
                    <span className="rounded-full bg-[#0C0910] text-white px-2 py-0.5">
                      {paper.provenance === 'official_external'
                        ? 'Official Portal'
                        : paper.provenance === 'ai_generated'
                        ? 'AI Practice'
                        : 'Arya Original'}
                    </span>
                  </div>
                  <div className="text-sm font-extrabold mt-1">{paper.title[lang]}</div>
                  <div className="text-xs font-medium text-[#0C0910]/70">
                    {paper.year} · {paper.maxMarks} Marks · {paper.durationMinutes} min · {paper.languageAvailable}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => setPreviewPaper(paper)}
                  className="rounded-full bg-white px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1 shadow-sm"
                >
                  <FileText className="h-3.5 w-3.5" /> {lang === 'hi' ? 'PDF पूर्वावलोकन' : 'PDF Preview'}
                </button>
                <button
                  type="button"
                  onClick={() => downloadPaperSheet(paper)}
                  className="rounded-full bg-white px-3 py-2 text-xs font-bold inline-flex items-center gap-1 shadow-sm"
                  title={paper.officialPortalUrl ? 'Official Portal' : 'Download'}
                >
                  {paper.officialPortalUrl ? <ExternalLink className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5" />}
                </button>
                <CircleArrowButton
                  size="sm"
                  onClick={() => {
                    setActivePaper(paper);
                    setAnswers({});
                    setSubmitted(false);
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Formatted PDF / Print Preview Modal */}
      {previewPaper && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl rounded-[32px] bg-white shadow-pill overflow-hidden flex flex-col max-h-[88vh]">
            <div className="px-5 py-4 border-b border-[#F1F2F5] flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold">{previewPaper.title[lang]}</h3>
                <p className="text-[11px] text-[#6E6D7A]">{previewPaper.sourceLabel}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-full bg-[#0C0910] text-white px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1"
                >
                  <Printer className="h-3.5 w-3.5" /> Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewPaper(null)}
                  className="h-9 w-9 rounded-full bg-[#F1F2F5] flex items-center justify-center"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-6 space-y-4 text-xs">
              <div className="rounded-2xl border border-[#0C0910] p-4 text-center space-y-1">
                <div className="text-base font-extrabold">{previewPaper.board} — Class {previewPaper.classLevel}</div>
                <div className="font-bold">{previewPaper.subjectName[lang]} ({previewPaper.academicSession})</div>
                <div className="text-[#6E6D7A]">
                  Time: {previewPaper.durationMinutes} Minutes | Max Marks: {previewPaper.maxMarks} | Type: {previewPaper.examType}
                </div>
              </div>

              {previewPaper.officialPortalUrl && (
                <div className="rounded-2xl bg-[#FFF1A8] p-3 flex items-center justify-between">
                  <span className="font-bold">Official Board PDF Hosted Externally (Copyright Respected)</span>
                  <a
                    href={previewPaper.officialPortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-extrabold underline"
                  >
                    Open Official Archive <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm">Questions Preview</span>
                <button
                  type="button"
                  onClick={() => setShowAnswerKeyInPreview((v) => !v)}
                  className="rounded-full bg-[#CDB8F0] px-3 py-1 font-bold"
                >
                  {showAnswerKeyInPreview ? 'Hide Marking Scheme' : 'Show Marking Scheme'}
                </button>
              </div>

              {previewPaper.questions.map((q, i) => (
                <div key={q.id} className="rounded-2xl bg-[#F1F2F5] p-3.5 space-y-1.5">
                  <div className="font-extrabold">
                    Q{i + 1}. ({q.marks} Mark) {q.question[lang]}
                  </div>
                  {q.options && (
                    <div className="grid grid-cols-2 gap-1 text-[#0C0910]/80">
                      {q.options[lang].map((o, oi) => (
                        <div key={oi}>({String.fromCharCode(65 + oi)}) {o}</div>
                      ))}
                    </div>
                  )}
                  {showAnswerKeyInPreview && (
                    <div className="rounded-xl bg-white p-2 font-semibold text-emerald-800">
                      Key: {q.solution[lang]}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

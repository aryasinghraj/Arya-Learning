import React, { useMemo, useState } from 'react';
import { ChevronLeft, Download, ExternalLink, FlaskConical, Play } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getSubjectsFor, getUnifiedSyllabusEntries } from '../../data/curriculum';
import { OFFICIAL_SOURCES } from '../../data/officialSources';
import { ClassLevel, StreamType } from '../../types';
import { ChapterDiagramSVG } from '../Illustrations';
import { AssetIcon, AssetName } from '../ui/AssetIcon';
import { BlackPillCTA, CircleArrowButton, LanguageSwitch, NotchedCard } from '../ui/DesignPrimitives';

type NoteSectionKey =
  | 'complete'
  | 'short'
  | 'qa'
  | 'definitions'
  | 'formulas'
  | 'diagram'
  | 'examples'
  | 'points'
  | 'revision'
  | 'mcqs'
  | 'practice'
  | 'test';

const SUBJ_ASSETS: Record<string, AssetName> = {
  'cbse-8-10-sci': 'microscope',
  'rbse-8-10-sci': 'microscope',
  'cbse-8-10-math': 'ruler',
  'rbse-8-10-math': 'ruler',
  'cbse-8-10-sst': 'globe',
  'rbse-8-10-sst': 'globe',
  'cbse-8-12-eng': 'book',
  'cbse-8-10-hin': 'notebook',
  'rbse-8-12-hin': 'notebook',
  'cbse-11-12-phy': 'magnet',
  'rbse-11-12-phy': 'magnet',
  'cbse-11-12-chem': 'flask',
  'rbse-11-12-chem': 'flask',
  'cbse-11-12-math': 'ruler',
  'rbse-11-12-math': 'ruler',
  'cbse-11-12-bio': 'dna',
  'rbse-11-12-bio': 'dna',
  'cbse-11-12-acc': 'doc',
  'rbse-11-12-acc': 'doc',
  'cbse-11-12-bst': 'target',
  'cbse-11-12-eco': 'globe',
  'rbse-11-12-eco': 'globe',
  'cbse-11-12-his': 'book',
  'rbse-11-12-his': 'book',
  'cbse-11-12-pol': 'cap'
};

const CARD_COLORS = ['#CDB8F0', '#FFF1A8', '#FFD4E2', '#EA9BFB', '#CDB8F0', '#FFF1A8'];

export const LearnSection: React.FC = () => {
  const {
    profile,
    setLanguage,
    setActiveBoard,
    updateProfile,
    chapters,
    selectedChapterId,
    setSelectedChapterId,
    markChapterDone,
    offlineChapterIds,
    toggleOfflineChapter,
    awardXP,
    setShowAITutor,
    setSelectedExperimentId,
    setActiveTab,
    learnPresetDaily10,
    setLearnPresetDaily10
  } = useApp();

  const lang = profile.language;
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [activeNoteTab, setActiveNoteTab] = useState<NoteSectionKey>('complete');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [testSubmitted, setTestSubmitted] = useState<Record<string, boolean>>({});
  const [dailyAnswers, setDailyAnswers] = useState<Record<string, number>>({});
  const [pendingNoticeId, setPendingNoticeId] = useState<string | null>(null);

  const daily10Questions = useMemo(() => {
    const classBoardMcqs = chapters
      .filter((c) => c.published && c.board === profile.activeBoard && c.classLevel === profile.classLevel)
      .flatMap((c) => c.mcqs);
    if (classBoardMcqs.length >= 10) return classBoardMcqs.slice(0, 10);
    const sameBoardMcqs = chapters
      .filter((c) => c.published && c.board === profile.activeBoard && c.classLevel !== profile.classLevel)
      .flatMap((c) => c.mcqs);
    return [...classBoardMcqs, ...sameBoardMcqs].slice(0, 10);
  }, [chapters, profile.activeBoard, profile.classLevel]);

  const subjects = useMemo(
    () => getSubjectsFor(profile.activeBoard, profile.classLevel, profile.stream),
    [profile.activeBoard, profile.classLevel, profile.stream]
  );

  const unifiedChapters = useMemo(
    () =>
      getUnifiedSyllabusEntries(
        chapters,
        profile.activeBoard,
        profile.classLevel,
        profile.stream,
        selectedSubjectId
      ),
    [chapters, profile.activeBoard, profile.classLevel, profile.stream, selectedSubjectId]
  );

  const currentChapter = useMemo(
    () => chapters.find((c) => c.id === selectedChapterId && c.published) || null,
    [chapters, selectedChapterId]
  );

  // Chapter Reader: 12 Structured Sections in Pure Selected Language
  if (currentChapter) {
    const isOfflineSaved = offlineChapterIds.includes(currentChapter.id);
    const isCompleted = profile.completedChapters.includes(currentChapter.id);
    const sourceInfo = OFFICIAL_SOURCES.find((s) => s.id === currentChapter.sourceId);

    const tabs: { key: NoteSectionKey; en: string; hi: string }[] = [
      { key: 'complete', en: 'Complete Notes', hi: 'संपूर्ण नोट्स' },
      { key: 'short', en: 'Short Notes', hi: 'संक्षिप्त नोट्स' },
      { key: 'definitions', en: 'Definitions', hi: 'परिभाषाएँ' },
      { key: 'points', en: 'Principles', hi: 'मुख्य बिंदु' },
      { key: 'formulas', en: 'Formulas & Derivations', hi: 'सूत्र व व्युत्पत्ति' },
      { key: 'examples', en: 'Solved Examples', hi: 'हल उदाहरण' },
      { key: 'diagram', en: 'Diagrams & Tables', hi: 'आरेख व तालिका' },
      { key: 'qa', en: 'Important Q&A', hi: 'महत्वपूर्ण प्रश्नोत्तर' },
      { key: 'mcqs', en: 'MCQs', hi: 'वस्तुनिष्ठ प्रश्न' },
      { key: 'practice', en: 'Practice Questions', hi: 'अभ्यास प्रश्न' },
      { key: 'revision', en: 'Quick Revision', hi: 'त्वरित दोहराव' },
      { key: 'test', en: 'Chapter Test', hi: 'अध्याय टेस्ट' }
    ];

    return (
      <div className="space-y-4 pb-28 md:pb-8">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedChapterId(null)}
              className="h-11 w-11 rounded-full bg-white shadow-sm flex items-center justify-center"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold">{currentChapter.title[lang]}</h1>
              <p className="text-[11px] font-medium text-[#6E6D7A]">
                {currentChapter.board} · {lang === 'hi' ? 'कक्षा' : 'Class'} {currentChapter.classLevel} ·{' '}
                {lang === 'hi' ? 'अध्याय' : 'Chapter'} {currentChapter.chapterNumber} · {currentChapter.academicSession}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAITutor(true)}
              className="h-11 w-11 rounded-full bg-white shadow-sm flex items-center justify-center"
              title={lang === 'hi' ? 'AI ट्यूटर' : 'AI Tutor'}
            >
              <AssetIcon name="robot" className="w-7 h-7 object-contain" />
            </button>
            <button
              type="button"
              onClick={() => toggleOfflineChapter(currentChapter.id)}
              className={`h-11 w-11 rounded-full shadow-sm flex items-center justify-center ${
                isOfflineSaved ? 'bg-[#FFF1A8]' : 'bg-white'
              }`}
              title={lang === 'hi' ? 'ऑफ़लाइन सहेजें' : 'Save Offline'}
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Pure Bilingual Language Switch */}
        <LanguageSwitch language={lang} onChange={setLanguage} fullWidth />

        {/* Video Lesson + Linked Virtual Lab Action */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-[24px] bg-white p-3.5 shadow-soft flex items-center gap-3">
            <span className="h-11 w-11 shrink-0 rounded-full bg-[#EA9BFB] flex items-center justify-center">
              <Play className="h-4 w-4 text-[#0C0910] fill-[#0C0910]" />
            </span>
            <div>
              <div className="text-xs font-extrabold">
                {lang === 'hi' ? 'वीडियो सारांश' : 'Video Overview'} · {currentChapter.videoDuration}
              </div>
              <div className="text-[11px] text-[#6E6D7A] line-clamp-1">{currentChapter.videoSummary[lang]}</div>
            </div>
          </div>

          {currentChapter.linkedLabId && (
            <button
              type="button"
              onClick={() => {
                setSelectedExperimentId(currentChapter.linkedLabId!);
                setActiveTab('lab');
              }}
              className="rounded-[24px] bg-[#FFF1A8] p-3.5 shadow-soft flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-3">
                <span className="h-11 w-11 shrink-0 rounded-full bg-white flex items-center justify-center">
                  <FlaskConical className="h-5 w-5 text-[#0C0910]" />
                </span>
                <div>
                  <div className="text-xs font-extrabold">
                    {lang === 'hi' ? 'संबंधित वर्चुअल लैब खोलें' : 'Launch Linked Virtual Lab'}
                  </div>
                  <div className="text-[11px] text-[#0C0910]/70">
                    {lang === 'hi' ? 'इंटरैक्टिव प्रयोग करें' : 'Interactive Simulation'}
                  </div>
                </div>
              </div>
              <CircleArrowButton size="sm" />
            </button>
          )}
        </div>

        {/* 12 Study Section Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveNoteTab(t.key)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                activeNoteTab === t.key ? 'bg-[#0C0910] text-white' : 'bg-white text-[#0C0910]'
              }`}
            >
              {lang === 'hi' ? t.hi : t.en}
            </button>
          ))}
        </div>

        {/* Active Study Content */}
        <div className="rounded-[26px] bg-white p-5 shadow-soft min-h-[260px] space-y-4">
          {activeNoteTab === 'complete' && (
            <div className="text-sm leading-relaxed whitespace-pre-line">{currentChapter.completeNotes[lang]}</div>
          )}

          {activeNoteTab === 'short' && (
            <div className="space-y-2.5">
              {currentChapter.shortNotes[lang].map((item, idx) => (
                <div key={idx} className="rounded-2xl bg-[#F1F2F5] px-4 py-3 text-sm font-medium">
                  • {item}
                </div>
              ))}
            </div>
          )}

          {activeNoteTab === 'definitions' && (
            <div className="space-y-2.5">
              {currentChapter.definitions.map((d, idx) => (
                <div key={idx} className="rounded-2xl bg-[#CDB8F0]/35 p-4">
                  <div className="text-sm font-extrabold">{d.term[lang]}</div>
                  <div className="text-xs mt-1">{d.meaning[lang]}</div>
                </div>
              ))}
            </div>
          )}

          {activeNoteTab === 'points' && (
            <div className="space-y-2.5">
              {currentChapter.importantPoints[lang].map((pt, idx) => (
                <div key={idx} className="rounded-2xl bg-[#FFF1A8]/65 px-4 py-3 text-sm font-semibold">
                  {pt}
                </div>
              ))}
            </div>
          )}

          {activeNoteTab === 'formulas' && (
            <div className="space-y-3">
              {currentChapter.formulas.map((f, idx) => (
                <div key={idx} className="rounded-2xl bg-striped-yellow p-4 space-y-1">
                  <div className="text-xs font-bold text-[#0C0910]/70">{f.name[lang]}</div>
                  <div className="text-lg font-extrabold">{f.expression}</div>
                  <div className="text-xs font-medium">{f.derivation[lang]}</div>
                </div>
              ))}
            </div>
          )}

          {activeNoteTab === 'examples' && (
            <div className="space-y-3">
              {currentChapter.examples.map((ex, idx) => (
                <div key={idx} className="rounded-2xl bg-striped-lavender p-4 space-y-1.5">
                  <div className="text-sm font-extrabold">{ex.title[lang]}</div>
                  <div className="text-xs font-semibold">{ex.problem[lang]}</div>
                  <div className="rounded-xl bg-white p-3 text-xs font-bold">{ex.solution[lang]}</div>
                </div>
              ))}
            </div>
          )}

          {activeNoteTab === 'diagram' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#F1F2F5] p-4">
                <div className="text-xs font-extrabold mb-2">{currentChapter.diagramSpec.title[lang]}</div>
                <ChapterDiagramSVG type={currentChapter.diagramSpec.svgType} />
                <div className="text-xs text-[#6E6D7A] mt-2">{currentChapter.diagramSpec.caption[lang]}</div>
              </div>

              {currentChapter.comparisonTable && (
                <div className="overflow-x-auto rounded-2xl border border-[#F1F2F5]">
                  <div className="bg-[#CDB8F0]/40 px-4 py-2 text-xs font-extrabold">
                    {currentChapter.comparisonTable.title[lang]}
                  </div>
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F1F2F5] font-extrabold">
                      <tr>
                        {currentChapter.comparisonTable.headers[lang].map((h, i) => (
                          <th key={i} className="py-2 px-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {currentChapter.comparisonTable.rows.map((row, ri) => (
                        <tr key={ri} className="border-t border-[#F1F2F5]">
                          {row[lang].map((cell, ci) => (
                            <td key={ci} className="py-2 px-3">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeNoteTab === 'qa' && (
            <div className="space-y-3">
              {currentChapter.importantQA.map((item, idx) => (
                <div key={idx} className="rounded-2xl bg-[#F1F2F5] p-4 space-y-1.5">
                  <div className="flex justify-between gap-2 text-sm font-extrabold">
                    <span>Q{idx + 1}. {item.q[lang]}</span>
                    <span className="shrink-0 rounded-full bg-[#FFF1A8] px-2.5 py-0.5 text-[11px]">
                      {item.kind === 'long'
                        ? lang === 'hi' ? `दीर्घ (${item.marks} अंक)` : `Long (${item.marks}M)`
                        : lang === 'hi' ? `लघु (${item.marks} अंक)` : `Short (${item.marks}M)`}
                    </span>
                  </div>
                  <p className="text-xs text-[#0C0910]/85">{item.a[lang]}</p>
                </div>
              ))}
            </div>
          )}

          {activeNoteTab === 'mcqs' && (
            <div className="space-y-3">
              {currentChapter.mcqs.map((q, qi) => {
                const chosen = mcqAnswers[q.id];
                return (
                  <div key={q.id} className="rounded-2xl bg-[#F1F2F5] p-4 space-y-2">
                    <div className="text-sm font-extrabold">{qi + 1}. {q.question[lang]}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options[lang].map((opt, oi) => {
                        let cls = 'bg-white';
                        if (chosen !== undefined) {
                          if (oi === q.correctIndex) cls = 'bg-emerald-100 ring-2 ring-emerald-500';
                          else if (chosen === oi) cls = 'bg-rose-100 ring-2 ring-rose-500';
                        }
                        return (
                          <button
                            key={oi}
                            type="button"
                            onClick={() => {
                              if (chosen === undefined && oi === q.correctIndex) awardXP(15, 2);
                              setMcqAnswers((p) => ({ ...p, [q.id]: oi }));
                            }}
                            className={`rounded-xl px-3 py-2 text-left text-xs font-bold ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {chosen !== undefined && (
                      <div className="text-xs font-semibold text-[#0C0910]/80">{q.explanation[lang]}</div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeNoteTab === 'test' && (
            <div className="space-y-3">
              <div className="rounded-2xl bg-[#CDB8F0]/35 px-4 py-3 flex items-center justify-between text-xs font-extrabold">
                <span>
                  {lang === 'hi'
                    ? `अध्याय टेस्ट (${currentChapter.mcqs.length} प्रश्न)`
                    : `Chapter Test (${currentChapter.mcqs.length} Questions)`}
                </span>
                {testSubmitted[currentChapter.id] && (
                  <span className="rounded-full bg-emerald-100 text-emerald-800 px-3 py-1">
                    {lang === 'hi' ? 'अंक:' : 'Score:'}{' '}
                    {currentChapter.mcqs.filter((q) => mcqAnswers[q.id] === q.correctIndex).length} /{' '}
                    {currentChapter.mcqs.length}
                  </span>
                )}
              </div>
              {currentChapter.mcqs.map((q, qi) => {
                const chosen = mcqAnswers[q.id];
                const isDone = !!testSubmitted[currentChapter.id];
                return (
                  <div key={q.id} className="rounded-2xl bg-[#F1F2F5] p-4 space-y-2">
                    <div className="text-sm font-extrabold">{qi + 1}. {q.question[lang]}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options[lang].map((opt, oi) => {
                        let cls = chosen === oi ? 'bg-[#CDB8F0] ring-2 ring-[#0C0910]' : 'bg-white';
                        if (isDone) {
                          if (oi === q.correctIndex) cls = 'bg-emerald-100 ring-2 ring-emerald-500';
                          else if (chosen === oi) cls = 'bg-rose-100 ring-2 ring-rose-500';
                        }
                        return (
                          <button
                            key={oi}
                            type="button"
                            disabled={isDone}
                            onClick={() => setMcqAnswers((p) => ({ ...p, [q.id]: oi }))}
                            className={`rounded-xl px-3 py-2 text-left text-xs font-bold ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {isDone && (
                      <div className="text-xs font-semibold text-[#0C0910]/80">{q.explanation[lang]}</div>
                    )}
                  </div>
                );
              })}
              <div className="flex items-center justify-end gap-2 pt-1">
                {testSubmitted[currentChapter.id] ? (
                  <button
                    type="button"
                    onClick={() => {
                      setTestSubmitted((p) => ({ ...p, [currentChapter.id]: false }));
                      setMcqAnswers((p) => {
                        const next = { ...p };
                        currentChapter.mcqs.forEach((q) => delete next[q.id]);
                        return next;
                      });
                    }}
                    className="rounded-full bg-[#F1F2F5] px-5 py-2 text-xs font-extrabold"
                  >
                    {lang === 'hi' ? 'पुनः प्रयास करें' : 'Retake Test'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const correct = currentChapter.mcqs.filter((q) => mcqAnswers[q.id] === q.correctIndex).length;
                      setTestSubmitted((p) => ({ ...p, [currentChapter.id]: true }));
                      awardXP(correct * 10 + 20, 10);
                    }}
                    className="rounded-full bg-[#0C0910] px-6 py-2.5 text-xs font-extrabold text-white"
                  >
                    {lang === 'hi' ? 'टेस्ट सबमिट करें' : 'Submit Chapter Test'}
                  </button>
                )}
              </div>
            </div>
          )}

          {activeNoteTab === 'practice' && (
            <div className="space-y-2.5">
              {currentChapter.practiceQuestions[lang].map((pq, idx) => (
                <div key={idx} className="rounded-2xl bg-[#F1F2F5] p-4 text-sm font-medium">
                  {idx + 1}. {pq}
                </div>
              ))}
            </div>
          )}

          {activeNoteTab === 'revision' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {currentChapter.quickRevision[lang].map((r, idx) => (
                <div key={idx} className="rounded-2xl bg-[#CDB8F0]/45 px-4 py-3 text-sm font-bold">
                  {r}
                </div>
              ))}
            </div>
          )}

          {sourceInfo && (
            <div className="rounded-2xl bg-[#F1F2F5] p-3 text-[11px] text-[#6E6D7A] flex flex-wrap items-center justify-between gap-2">
              <span>
                {lang === 'hi' ? 'संदर्भित पाठ्यक्रम स्रोत:' : 'Syllabus Reference:'} <strong>{sourceInfo.name}</strong> ({sourceInfo.license})
              </span>
              <a
                href={sourceInfo.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#0C0910] underline"
              >
                {lang === 'hi' ? 'आधिकारिक पोर्टल' : 'Official Portal'} <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}
        </div>

        <BlackPillCTA
          label={
            isCompleted
              ? lang === 'hi'
                ? 'अध्याय पूर्ण है (+50 XP)'
                : 'Chapter Completed (+50 XP)'
              : lang === 'hi'
              ? 'अध्याय पूर्ण चिह्नित करें (+50 XP)'
              : 'Mark Chapter Complete (+50 XP)'
          }
          onClick={() => markChapterDone(currentChapter.id)}
        />
      </div>
    );
  }

  // Study Section Explorer: Board -> Class -> (Stream for 11-12) -> Subject -> Chapter
  return (
    <div className="space-y-5 pb-28 md:pb-8">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-extrabold text-[#0C0910]">
          {lang === 'hi' ? 'अध्ययन अनुभाग' : 'Study Section'}
        </h1>
        <div className="flex items-center gap-2">
          <LanguageSwitch language={lang} onChange={setLanguage} />
          <button
            type="button"
            onClick={() => setShowAITutor(true)}
            className="h-11 w-11 rounded-full bg-white shadow-soft flex items-center justify-center"
            title={lang === 'hi' ? 'AI ट्यूटर' : 'AI Tutor'}
          >
            <AssetIcon name="robot" className="w-7 h-7 object-contain" />
          </button>
        </div>
      </div>

      {/* Step 1: Board & Step 2: Class & Stream */}
      <div className="rounded-[26px] bg-white p-4 shadow-soft space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {(['CBSE', 'RBSE'] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => {
                  setActiveBoard(b);
                  setSelectedSubjectId(null);
                  setPendingNoticeId(null);
                }}
                className={`rounded-full px-5 py-2 text-xs font-extrabold transition ${
                  profile.activeBoard === b ? 'bg-[#0C0910] text-white' : 'bg-[#F1F2F5] text-[#0C0910]'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            {([8, 9, 10, 11, 12] as ClassLevel[]).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => {
                  updateProfile({
                    classLevel: cls,
                    stream: cls >= 11 ? (profile.stream === 'General' ? 'Science (PCM)' : profile.stream) : 'General'
                  });
                  setSelectedSubjectId(null);
                  setPendingNoticeId(null);
                }}
                className={`h-8 w-8 rounded-full text-xs font-extrabold ${
                  profile.classLevel === cls ? 'bg-[#0C0910] text-white' : 'bg-[#F1F2F5] text-[#0C0910]'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
        </div>

        {profile.classLevel >= 11 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {(['Science (PCM)', 'Science (PCB)', 'Commerce', 'Humanities'] as StreamType[]).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => {
                  updateProfile({ stream: st });
                  setSelectedSubjectId(null);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                  profile.stream === st ? 'bg-[#EA9BFB] text-[#0C0910]' : 'bg-[#F1F2F5] text-[#6E6D7A]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Step 3: Subject Selection */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <div className="text-sm font-extrabold">
            {lang === 'hi'
              ? `कक्षा ${profile.classLevel} के विषय (${profile.activeBoard})`
              : `Class ${profile.classLevel} Subjects (${profile.activeBoard})`}
          </div>
          {selectedSubjectId && (
            <button
              type="button"
              onClick={() => setSelectedSubjectId(null)}
              className="text-xs font-bold text-[#6E6D7A] underline"
            >
              {lang === 'hi' ? 'सभी विषय दिखाएँ' : 'Show All Subjects'}
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {subjects.map((s, idx) => (
            <NotchedCard
              key={s.id}
              bgColor={CARD_COLORS[idx % CARD_COLORS.length]}
              asset={SUBJ_ASSETS[s.id] || 'book'}
              onClick={() => setSelectedSubjectId(selectedSubjectId === s.id ? null : s.id)}
              className={selectedSubjectId === s.id ? 'ring-2 ring-[#0C0910]' : ''}
            >
              <div className="text-sm font-extrabold">{s.name[lang]}</div>
              <div className="text-xs font-medium text-[#0C0910]/65 mt-0.5">
                {s.totalSyllabusChapters} {lang === 'hi' ? 'अध्याय' : 'chapters'}
              </div>
            </NotchedCard>
          ))}
        </div>
      </div>

      {/* Daily 10 Questions Banner */}
      <div
        onClick={() => setLearnPresetDaily10(!learnPresetDaily10)}
        className="cursor-pointer rounded-[24px] bg-[#EA9BFB] p-4 shadow-soft flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3">
          <span className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-sm">
            <AssetIcon name="target" className="w-8 h-8 object-contain" />
          </span>
          <div>
            <div className="text-sm font-extrabold">{lang === 'hi' ? 'दैनिक 10 प्रश्न' : 'Daily 10 Questions'}</div>
            <div className="text-xs font-medium text-[#0C0910]/75">
              {lang === 'hi' ? 'आज की अभ्यास चुनौती' : 'Today’s Practice Challenge'}
            </div>
          </div>
        </div>
        <CircleArrowButton />
      </div>

      {learnPresetDaily10 && (
        <div className="rounded-[24px] bg-white p-4 shadow-soft space-y-3">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span>
              {profile.activeBoard} · {lang === 'hi' ? `कक्षा ${profile.classLevel}` : `Class ${profile.classLevel}`} ·{' '}
              {daily10Questions.length} {lang === 'hi' ? 'प्रश्न' : 'Questions'}
            </span>
            <span className="rounded-full bg-[#FFF1A8] px-3 py-1">
              {lang === 'hi' ? 'सही:' : 'Correct:'}{' '}
              {daily10Questions.filter((q) => dailyAnswers[q.id] === q.correctIndex).length} /{' '}
              {daily10Questions.length}
            </span>
          </div>
          {daily10Questions.map((q, i) => (
            <div key={q.id} className="rounded-2xl bg-[#F1F2F5] p-3.5 space-y-2">
              <div className="text-xs font-extrabold">{i + 1}. {q.question[lang]}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options[lang].map((opt, oi) => (
                  <button
                    key={oi}
                    type="button"
                    onClick={() => {
                      if (dailyAnswers[q.id] === undefined && oi === q.correctIndex) awardXP(10, 1);
                      setDailyAnswers((p) => ({ ...p, [q.id]: oi }));
                    }}
                    className={`rounded-xl px-3 py-1.5 text-left text-xs font-bold ${
                      dailyAnswers[q.id] !== undefined
                        ? oi === q.correctIndex
                          ? 'bg-emerald-100'
                          : dailyAnswers[q.id] === oi
                          ? 'bg-rose-100'
                          : 'bg-white'
                        : 'bg-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {dailyAnswers[q.id] !== undefined && (
                <div className="text-[11px] font-semibold text-[#0C0910]/75">{q.explanation[lang]}</div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Step 4: Chapters List (Strict Complete vs Content Pending distinction) */}
      <div className="space-y-3">
        <div className="text-sm font-extrabold">
          {lang === 'hi' ? 'अध्याय सूची' : 'Chapters'} ({unifiedChapters.length})
        </div>

        {unifiedChapters.length === 0 ? (
          <div className="rounded-[24px] bg-white p-5 shadow-soft text-xs text-[#6E6D7A]">
            {lang === 'hi'
              ? 'इस संकाय/विषय के लिए अध्याय सामग्री लंबित है (Content Pending)। एडमिन CMS से नए अध्याय जोड़े जा सकते हैं।'
              : 'Chapters for this board/stream are marked Content Pending and can be published via Admin CMS.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {unifiedChapters.map((entry) => {
              const isComplete = entry.status === 'complete' && !!entry.material;
              const src = OFFICIAL_SOURCES.find((s) => s.id === entry.sourceId);
              return (
                <div key={entry.id} className="rounded-[24px] bg-white p-4 shadow-soft space-y-2.5">
                  <div
                    onClick={() => {
                      if (isComplete) setSelectedChapterId(entry.id);
                      else setPendingNoticeId(pendingNoticeId === entry.id ? null : entry.id);
                    }}
                    className="cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="h-12 w-12 shrink-0 rounded-2xl bg-[#F1F2F5] flex items-center justify-center">
                        <AssetIcon name="notebook" className="w-8 h-8 object-contain" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                          <span className="rounded-full bg-[#F1F2F5] px-2 py-0.5">
                            {entry.board} · Cl {entry.classLevel} · Ch {entry.chapterNumber}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 ${
                              isComplete ? 'bg-emerald-100 text-emerald-800' : 'bg-[#FFF1A8] text-[#0C0910]'
                            }`}
                          >
                            {isComplete
                              ? lang === 'hi' ? 'पूर्ण एवं सत्यापित' : 'Verified Complete'
                              : lang === 'hi' ? 'सामग्री लंबित' : 'Content Pending'}
                          </span>
                        </div>
                        <div className="text-sm font-extrabold mt-1">{entry.title[lang]}</div>
                      </div>
                    </div>
                    <CircleArrowButton size="sm" />
                  </div>

                  {!isComplete && pendingNoticeId === entry.id && src && (
                    <div className="rounded-2xl bg-[#FFF1A8]/65 p-3 text-xs space-y-1">
                      <div className="font-bold">
                        {lang === 'hi'
                          ? 'इस अध्याय के 12-भाग वाले नोट्स अभी तैयार किए जा रहे हैं (Content Pending)।'
                          : 'Full 12-section bilingual notes for this chapter are currently Content Pending.'}
                      </div>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-extrabold underline"
                      >
                        {lang === 'hi' ? 'आधिकारिक पाठ्यपुस्तक पोर्टल खोलें' : `View Official Reference (${src.name})`}{' '}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

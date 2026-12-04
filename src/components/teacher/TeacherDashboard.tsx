import React, { useState } from 'react';
import { GraduationCap, LogOut, Upload } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Board, ClassLevel } from '../../types';
import { AssetIcon } from '../ui/AssetIcon';
import { CircleArrowButton, HatchedProgressBar, LanguageSwitch, NotchedCard } from '../ui/DesignPrimitives';

export const TeacherDashboard: React.FC = () => {
  const {
    profile,
    setLanguage,
    loginAs,
    assignments,
    addAssignment,
    experiments,
    setStage
  } = useApp();

  const lang = profile.language;
  const [board, setBoard] = useState<Board>('RBSE');
  const [cls, setCls] = useState<ClassLevel>(10);
  const [activePanel, setActivePanel] = useState<'overview' | 'create'>('overview');
  const [title, setTitle] = useState('');
  const [asgType, setAsgType] = useState<'Notes' | 'Quiz' | 'Virtual Lab' | 'Worksheet'>('Virtual Lab');
  const [expId, setExpId] = useState(experiments[0]?.id || '');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addAssignment({
      id: `asg-${Date.now()}`,
      title: title.trim(),
      board,
      classLevel: cls,
      subjectName: board === 'RBSE' ? 'RBSE Science' : 'Science',
      dueDate: '2026-12-15',
      type: asgType,
      experimentId: asgType === 'Virtual Lab' ? expId : undefined,
      completedCount: 0,
      totalStudents: 35
    });
    setTitle('');
    setActivePanel('overview');
  };

  return (
    <div className="min-h-screen bg-[#F1F2F5] p-4 sm:p-6">
      <div className="mx-auto max-w-4xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-14 w-14 rounded-full bg-white ring-2 ring-white shadow-soft overflow-hidden">
              <AssetIcon name="tf" alt={profile.name} className="w-14 h-14 object-cover" eager />
            </span>
            <div>
              <h1 className="text-xl font-extrabold">
                {lang === 'hi' ? `नमस्ते, ${profile.name}` : `Hello, ${profile.name}`}
              </h1>
              <p className="text-xs font-medium text-[#6E6D7A]">
                {lang === 'hi' ? 'शिक्षक डैशबोर्ड · आर्य लर्निंग' : 'Teacher Dashboard · Arya Learning'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitch language={lang} onChange={setLanguage} />
            <button
              type="button"
              onClick={() => loginAs(profile.name, 'student', 'BOTH', cls)}
              className="rounded-full bg-[#FFF1A8] px-3.5 py-2 text-xs font-extrabold inline-flex items-center gap-1 shadow-sm"
            >
              <GraduationCap className="h-4 w-4" /> {lang === 'hi' ? 'छात्र दृश्य' : 'Student View'}
            </button>
            <button
              type="button"
              onClick={() => setStage('auth')}
              className="h-11 w-11 rounded-full bg-white shadow-soft flex items-center justify-center"
              title="Sign Out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {(['RBSE', 'CBSE'] as Board[]).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBoard(b)}
                className={`rounded-full px-5 py-2 text-xs font-extrabold ${
                  board === b ? 'bg-[#0C0910] text-white' : 'bg-white text-[#0C0910]'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            {([8, 9, 10, 11, 12] as ClassLevel[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCls(c)}
                className={`h-8 w-8 rounded-full text-xs font-extrabold ${
                  cls === c ? 'bg-[#0C0910] text-white' : 'bg-white text-[#0C0910]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
          <NotchedCard bgColor="#EA9BFB" asset="cap" onClick={() => setActivePanel('overview')}>
            <div className="text-sm font-extrabold">{lang === 'hi' ? 'मेरी कक्षाएँ' : 'Manage Classes'}</div>
            <div className="text-xs text-[#0C0910]/65">5 classes (8–12)</div>
          </NotchedCard>

          <NotchedCard bgColor="#CDB8F0" asset="cap" onClick={() => setActivePanel('overview')}>
            <div className="text-sm font-extrabold">{lang === 'hi' ? 'छात्र प्रबंधन' : 'Manage Students'}</div>
            <div className="text-xs text-[#0C0910]/65">128 enrolled</div>
          </NotchedCard>

          <NotchedCard bgColor="#FFF1A8" asset="doc" onClick={() => setActivePanel('create')}>
            <div className="text-sm font-extrabold">{lang === 'hi' ? 'नोट्स अपलोड' : 'Upload Notes & PDFs'}</div>
            <div className="text-xs text-[#0C0910]/65">PDF · Bilingual</div>
          </NotchedCard>

          <NotchedCard bgColor="#FFD4E2" asset="notebook" onClick={() => setActivePanel('create')}>
            <div className="text-sm font-extrabold">{lang === 'hi' ? 'टेस्ट बनाएँ' : 'Create Tests'}</div>
            <div className="text-xs text-[#0C0910]/65">MCQ · Written</div>
          </NotchedCard>

          <NotchedCard bgColor="#CDB8F0" asset="notebook" onClick={() => setActivePanel('create')}>
            <div className="text-sm font-extrabold">{lang === 'hi' ? 'असाइनमेंट' : 'Create Assignments'}</div>
            <div className="text-xs text-[#0C0910]/65">{assignments.length} active</div>
          </NotchedCard>

          <NotchedCard bgColor="#EA9BFB" asset="flask" onClick={() => setActivePanel('create')}>
            <div className="text-sm font-extrabold">{lang === 'hi' ? 'वर्चुअल लैब सौंपें' : 'Assign Virtual Labs'}</div>
            <div className="text-xs text-[#0C0910]/65">Practical tracking</div>
          </NotchedCard>
        </div>

        <div className="rounded-[26px] bg-white p-5 shadow-soft space-y-2.5">
          <div className="text-base font-extrabold">{lang === 'hi' ? 'कक्षा औसत प्रगति' : 'Track Student Progress'}</div>
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-[#6E6D7A]">{lang === 'hi' ? 'औसत पूर्णता' : 'Class Average'}</span>
            <span className="text-2xl font-extrabold">74%</span>
          </div>
          <HatchedProgressBar percent={74} />
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setActivePanel(activePanel === 'create' ? 'overview' : 'create')}
            className="rounded-full bg-[#0C0910] text-white px-5 py-2.5 text-xs font-bold inline-flex items-center gap-2"
          >
            {activePanel === 'create' ? 'View Assigned Tasks' : '+ Create Assignment / Assign Virtual Lab'}
            <CircleArrowButton size="sm" />
          </button>
        </div>

        {activePanel === 'create' ? (
          <form onSubmit={handleCreateAssignment} className="rounded-[26px] bg-white p-5 shadow-soft space-y-3">
            <div className="text-sm font-extrabold">Publish Assignment / Virtual Lab ({board} Class {cls})</div>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Assignment or Virtual Lab title..."
              className="w-full rounded-2xl bg-[#F1F2F5] px-4 py-2.5 text-xs font-semibold"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <select value={asgType} onChange={(e) => setAsgType(e.target.value as typeof asgType)} className="rounded-2xl bg-[#F1F2F5] p-2.5 text-xs font-bold">
                <option value="Virtual Lab">Assign Virtual Lab</option>
                <option value="Quiz">Create Test</option>
                <option value="Notes">Upload Notes / PDF</option>
                <option value="Worksheet">Worksheet</option>
              </select>
              {asgType === 'Virtual Lab' && (
                <select value={expId} onChange={(e) => setExpId(e.target.value)} className="rounded-2xl bg-[#F1F2F5] p-2.5 text-xs font-bold">
                  {experiments.map((ex) => (
                    <option key={ex.id} value={ex.id}>{ex.name.en}</option>
                  ))}
                </select>
              )}
            </div>
            <label className="flex items-center gap-2 rounded-2xl bg-[#CDB8F0]/35 px-4 py-2.5 text-xs font-bold cursor-pointer">
              <Upload className="h-4 w-4" />
              <span>{uploadedFileName || 'Attach PDF / Notes (optional)'}</span>
              <input type="file" accept=".pdf,.txt,.md" onChange={(e) => setUploadedFileName(e.target.files?.[0]?.name || null)} className="hidden" />
            </label>
            <button type="submit" className="w-full rounded-full bg-[#0C0910] py-3 text-xs font-extrabold text-white">
              Publish to {board} Class {cls}
            </button>
          </form>
        ) : (
          <div className="rounded-[26px] bg-white p-5 shadow-soft space-y-2.5">
            <div className="text-sm font-extrabold">Active Assignments & Virtual Lab Tracking</div>
            {assignments.map((a) => (
              <div key={a.id} className="rounded-2xl bg-[#F1F2F5] p-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-extrabold">{a.title}</div>
                  <div className="text-[#6E6D7A]">{a.board} · Cl {a.classLevel} · {a.type} · Due {a.dueDate}</div>
                </div>
                <span className="rounded-full bg-[#FFF1A8] px-3 py-1 font-extrabold">
                  {a.completedCount}/{a.totalStudents}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BoardSelection, ClassLevel, StreamType, UserRole } from '../../types';
import { getSubjectsFor } from '../../data/curriculum';
import { AssetIcon, AssetName } from '../ui/AssetIcon';
import { BlackPillCTA, LanguageSwitch, NotchedCard } from '../ui/DesignPrimitives';

const SUBJECT_ASSET_MAP: Record<string, AssetName> = {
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

const NOTCH_COLORS = ['#CDB8F0', '#FFF1A8', '#FFD4E2', '#EA9BFB', '#FFFFFF', '#FFFFFF'];

export const OnboardingFlow: React.FC = () => {
  const { stage, setStage, profile, setLanguage, loginAs } = useApp();
  const lang = profile.language;
  const [role, setRole] = useState<UserRole>('student');
  const [name, setName] = useState(profile.name || 'Jacob');
  const [email, setEmail] = useState('jacob@example.com');
  const [boardSel, setBoardSel] = useState<BoardSelection>(profile.boardSelection || 'CBSE');
  const [classLevel, setClassLevel] = useState<ClassLevel>(profile.classLevel || 10);
  const [stream, setStream] = useState<StreamType>(profile.stream || 'Science (PCM)');
  const [setupStep, setSetupStep] = useState<'board' | 'class_subjects'>('board');

  // Welcome Screen
  if (stage === 'welcome') {
    return (
      <div className="min-h-screen flex items-center justify-center p-3 sm:p-5 bg-[#F1F2F5]">
        <div className="bg-welcome-lavender w-full max-w-[410px] min-h-[750px] rounded-[38px] p-6 shadow-soft flex flex-col justify-between relative overflow-hidden border border-white/70">
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-7 rounded-full bg-[#0C0910]" />
              <span className="h-1.5 w-7 rounded-full bg-[#EA9BFB]" />
              <span className="h-1.5 w-7 rounded-full bg-[#0C0910]" />
            </div>
            <div className="flex items-center gap-2">
              <LanguageSwitch language={lang} onChange={setLanguage} />
              <button
                type="button"
                onClick={() => setStage('auth')}
                className="text-sm font-bold text-[#0C0910] hover:opacity-70 px-1.5"
              >
                {lang === 'hi' ? 'छोड़ें' : 'Skip'}
              </button>
            </div>
          </div>

          <div className="relative z-10 mt-5 flex flex-col items-center">
            <div className="relative w-full max-w-[320px] border-[2px] border-white/90 px-6 py-5 -rotate-6 bg-white/10">
              <span className="absolute -top-1.5 -left-1.5 h-3 w-3 rounded-full bg-white" />
              <span className="absolute -top-1.5 -right-1.5 h-3 w-3 rounded-full bg-white" />
              <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 rounded-full bg-white" />
              <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 rounded-full bg-white" />
              <h1 className="text-[32px] leading-[1.15] font-extrabold text-center text-[#0C0910]">
                {lang === 'hi' ? (
                  <>
                    आर्य लर्निंग में
                    <br />
                    <span className="inline-block bg-[#FFF1A8] px-4 py-0.5 mt-1">स्वागत है</span>
                  </>
                ) : (
                  <>
                    Welcome
                    <br />
                    to Arya
                    <br />
                    <span className="inline-block bg-[#FFF1A8] px-4 py-0.5 mt-1">Learning</span>
                  </>
                )}
              </h1>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2 top-[43%] text-6xl font-extrabold tracking-tighter text-transparent select-none -rotate-12 opacity-65"
            style={{ WebkitTextStroke: '2px rgba(255,255,255,0.85)' }}
          >
            ABC
          </div>

          <div className="z-10 flex justify-center -my-4">
            <AssetIcon name="rider" alt="Arya Learning Mascot" className="w-72 h-72 object-contain drop-shadow-xl" eager />
          </div>

          <div className="z-10 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStage('auth')}
              aria-label="Continue"
              className="h-14 w-14 shrink-0 rounded-full bg-[#0C0910] p-[3px] shadow-pill"
            >
              <span className="h-full w-full rounded-full border-[1.8px] border-white/90 flex items-center justify-center text-white">
                <ChevronLeft className="h-5 w-5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setStage('auth')}
              className="flex-1 flex items-center justify-between rounded-full bg-[#0C0910] p-2 pr-5 text-white shadow-pill transition-transform active:scale-[0.98]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EA9BFB]">
                <AssetIcon name="book" className="w-7 h-7 object-contain" eager />
              </span>
              <span className="text-sm font-bold tracking-wide">
                {lang === 'hi' ? 'शुरू करें' : 'Get Start'}
              </span>
              <span className="flex items-center text-white/75">
                <ChevronRight className="h-4 w-4 -mr-2.5" />
                <ChevronRight className="h-4 w-4 -mr-2.5" />
                <ChevronRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Separate Student / Teacher / Admin Login
  if (stage === 'auth') {
    const avatar: AssetName = role === 'student' ? 'glasses' : role === 'teacher' ? 'tf' : 'tm';
    const roleLabel =
      lang === 'hi'
        ? role === 'student'
          ? 'छात्र'
          : role === 'teacher'
          ? 'शिक्षक'
          : 'एडमिन'
        : role === 'student'
        ? 'Student'
        : role === 'teacher'
        ? 'Teacher'
        : 'Admin';

    return (
      <div className="min-h-screen flex items-center justify-center p-3 sm:p-5 bg-[#F1F2F5]">
        <div className="bg-welcome-lavender w-full max-w-[420px] rounded-[38px] p-6 shadow-soft flex flex-col items-center border border-white/70">
          <div className="w-full flex items-center justify-between mb-2">
            <button
              type="button"
              onClick={() => setStage('welcome')}
              className="h-10 w-10 rounded-full bg-white/80 flex items-center justify-center shadow-sm"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <LanguageSwitch language={lang} onChange={setLanguage} />
          </div>

          <AssetIcon name={avatar} alt="User Avatar" className="w-28 h-28 object-contain drop-shadow" eager />

          <h2 className="text-[28px] font-extrabold text-[#0C0910] mt-2 text-center">
            {roleLabel}{' '}
            <span className="inline-block bg-[#FFF1A8] px-3 py-0.5 rounded-xl">
              {lang === 'hi' ? 'लॉगिन' : 'Login'}
            </span>
          </h2>
          <p className="text-xs font-medium text-[#0C0910]/70 mt-1 mb-5 text-center">
            {lang === 'hi'
              ? 'आर्य लर्निंग में अपनी पढ़ाई वहीं से शुरू करें'
              : 'Pick up your learning right where you left off'}
          </p>

          <div className="w-full flex items-center gap-2 mb-5">
            {(
              [
                { id: 'student', en: 'Student', hi: 'छात्र' },
                { id: 'teacher', en: 'Teacher', hi: 'शिक्षक' },
                { id: 'admin', en: 'Admin', hi: 'एडमिन' }
              ] as { id: UserRole; en: string; hi: string }[]
            ).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRole(r.id);
                  if (r.id === 'teacher') setName('Neha');
                  else if (r.id === 'admin') setName('Arya Admin');
                  else setName('Jacob');
                }}
                className={`flex-1 rounded-full py-2 text-xs font-bold transition ${
                  role === r.id ? 'bg-[#0C0910] text-white shadow' : 'bg-white text-[#0C0910]'
                }`}
              >
                {lang === 'hi' ? r.hi : r.en}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              loginAs(name, role, boardSel, classLevel, classLevel >= 11 ? stream : 'General');
            }}
            className="w-full space-y-3"
          >
            <div className="rounded-[20px] bg-white px-4 py-2.5 shadow-sm">
              <label className="block text-[11px] font-medium text-[#6E6D7A]">
                {lang === 'hi' ? 'पूरा नाम' : 'Full Name'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-sm font-bold text-[#0C0910] focus:outline-none bg-transparent"
              />
            </div>

            <div className="rounded-[20px] bg-white px-4 py-2.5 shadow-sm">
              <label className="block text-[11px] font-medium text-[#6E6D7A]">
                {lang === 'hi' ? 'मोबाइल नंबर या ईमेल' : 'Mobile number or email'}
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-sm font-bold text-[#0C0910] focus:outline-none bg-transparent"
              />
            </div>

            <div className="rounded-[20px] bg-white px-4 py-2.5 shadow-sm">
              <label className="block text-[11px] font-medium text-[#6E6D7A]">
                {lang === 'hi' ? 'पासवर्ड' : 'Password'}
              </label>
              <input
                type="password"
                defaultValue="••••••••••"
                className="w-full text-sm font-bold text-[#0C0910] focus:outline-none bg-transparent"
              />
            </div>

            <div className="pt-1">
              <BlackPillCTA type="submit" label={lang === 'hi' ? 'लॉगिन करें' : 'Log in'} />
            </div>

            <button
              type="button"
              onClick={() => loginAs(name, role, boardSel, classLevel, classLevel >= 11 ? stream : 'General')}
              className="w-full rounded-full border-[1.8px] border-[#0C0910] bg-white py-3 text-sm font-bold text-[#0C0910]"
            >
              {lang === 'hi' ? 'Google के साथ जारी रखें' : 'Continue with Google'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Step 1: Choose Board
  if (setupStep === 'board') {
    const boardCards: { id: BoardSelection; title: string; sub: string; bg: string; asset: AssetName }[] = [
      { id: 'RBSE', title: 'RBSE', sub: lang === 'hi' ? 'राजस्थान बोर्ड' : 'Rajasthan Board (BSER)', bg: '#EA9BFB', asset: 'cap' },
      { id: 'CBSE', title: 'CBSE', sub: lang === 'hi' ? 'केंद्रीय माध्यमिक शिक्षा बोर्ड' : 'Central Board (NCERT)', bg: '#CDB8F0', asset: 'cap' },
      { id: 'BOTH', title: lang === 'hi' ? 'दोनों बोर्ड' : 'Both Boards', sub: lang === 'hi' ? 'अलग-अलग पाठ्यक्रम' : 'Separate Curricula', bg: '#FFF1A8', asset: 'book' }
    ];

    return (
      <div className="min-h-screen flex items-center justify-center p-3 sm:p-5 bg-[#F1F2F5]">
        <div className="w-full max-w-[420px] rounded-[38px] bg-[#F1F2F5] p-6 shadow-soft border border-white space-y-5">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStage('auth')}
              className="h-11 w-11 rounded-full bg-white shadow-sm flex items-center justify-center"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-extrabold">{lang === 'hi' ? 'बोर्ड चुनें' : 'Choose Board'}</h2>
            <LanguageSwitch language={lang} onChange={setLanguage} />
          </div>

          <p className="text-xs font-medium text-[#6E6D7A]">
            {lang === 'hi' ? 'चरण 1 / 2 · अपना शिक्षा बोर्ड चुनें' : 'Step 1 of 2 · Select your education board'}
          </p>

          <div className="space-y-3.5">
            {boardCards.map((b) => {
              const selected = boardSel === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBoardSel(b.id)}
                  className="w-full rounded-[24px] p-4 flex items-center justify-between shadow-soft transition-transform active:scale-[0.99]"
                  style={{ backgroundColor: b.bg }}
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <span className="h-14 w-14 rounded-full bg-white flex items-center justify-center shadow-sm">
                      <AssetIcon name={b.asset} className="w-10 h-10 object-contain" />
                    </span>
                    <div>
                      <div className="text-lg font-extrabold text-[#0C0910]">{b.title}</div>
                      <div className="text-xs font-medium text-[#0C0910]/70">{b.sub}</div>
                    </div>
                  </div>
                  <span
                    className={`h-7 w-7 rounded-full border-[3px] border-[#0C0910] flex items-center justify-center ${
                      selected ? 'bg-[#0C0910]' : 'bg-white'
                    }`}
                  >
                    {selected && <span className="h-2.5 w-2.5 rounded-full bg-white" />}
                  </span>
                </button>
              );
            })}
          </div>

          <BlackPillCTA label={lang === 'hi' ? 'आगे बढ़ें' : 'Continue'} onClick={() => setSetupStep('class_subjects')} />
        </div>
      </div>
    );
  }

  // Step 2: Class, Stream (for 11-12), and Subject Preview
  const previewBoard = boardSel === 'RBSE' ? 'RBSE' : 'CBSE';
  const effectiveStream: StreamType = classLevel >= 11 ? (stream === 'General' ? 'Science (PCM)' : stream) : 'General';
  const subjects = getSubjectsFor(previewBoard, classLevel, effectiveStream);

  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-5 bg-[#F1F2F5]">
      <div className="w-full max-w-[440px] rounded-[38px] bg-[#F1F2F5] p-6 shadow-soft border border-white space-y-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSetupStep('board')}
            className="h-11 w-11 rounded-full bg-white shadow-sm flex items-center justify-center"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h2 className="text-xl font-extrabold">{lang === 'hi' ? 'कक्षा और विषय' : 'Class & Subjects'}</h2>
          <span className="h-11 w-11 rounded-full bg-white shadow-sm flex items-center justify-center">
            <MoreVertical className="h-5 w-5" />
          </span>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-[#6E6D7A]">
            {lang === 'hi' ? `चरण 2 / 2 · ${boardSel}` : `Step 2 of 2 · ${boardSel}`}
          </p>
          <LanguageSwitch language={lang} onChange={setLanguage} />
        </div>

        <div>
          <div className="text-sm font-extrabold mb-2">{lang === 'hi' ? 'कक्षा' : 'Class'}</div>
          <div className="flex items-center justify-between gap-2">
            {([8, 9, 10, 11, 12] as ClassLevel[]).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setClassLevel(cls)}
                className={`h-11 flex-1 rounded-full text-sm font-extrabold transition ${
                  classLevel === cls ? 'bg-[#0C0910] text-white shadow' : 'bg-white text-[#0C0910]'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
        </div>

        {classLevel >= 11 && (
          <div>
            <div className="text-sm font-extrabold mb-2">{lang === 'hi' ? 'संकाय (Stream)' : 'Stream'}</div>
            <div className="grid grid-cols-2 gap-2">
              {(['Science (PCM)', 'Science (PCB)', 'Commerce', 'Humanities'] as StreamType[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStream(st)}
                  className={`rounded-full py-2 text-xs font-bold transition ${
                    effectiveStream === st ? 'bg-[#EA9BFB] text-[#0C0910] ring-2 ring-[#0C0910]' : 'bg-white text-[#0C0910]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <div className="text-sm font-extrabold mb-2.5">{lang === 'hi' ? 'विषय' : 'Subjects'}</div>
          <div className="grid grid-cols-2 gap-3">
            {subjects.slice(0, 6).map((s, idx) => (
              <NotchedCard
                key={s.id}
                bgColor={NOTCH_COLORS[idx % NOTCH_COLORS.length]}
                asset={SUBJECT_ASSET_MAP[s.id] || 'book'}
              >
                <div className="text-sm font-extrabold leading-snug">{s.name[lang]}</div>
                <div className="text-[11px] font-medium text-[#0C0910]/65 mt-0.5">
                  {s.totalSyllabusChapters} {lang === 'hi' ? 'अध्याय' : 'Chapters'}
                </div>
              </NotchedCard>
            ))}
          </div>
        </div>

        <div className="pt-2">
          <BlackPillCTA
            label={lang === 'hi' ? 'पढ़ाई शुरू करें' : 'Start Learning'}
            onClick={() => {
              loginAs(name, 'student', boardSel, classLevel, effectiveStream);
              setStage('ready');
            }}
          />
        </div>
      </div>
    </div>
  );
};

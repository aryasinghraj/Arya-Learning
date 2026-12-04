import React, { useState } from 'react';
import { WifiOff } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getSubjectsFor, getUnifiedSyllabusEntries } from '../../data/curriculum';
import { AssetIcon } from '../ui/AssetIcon';
import {
  AvatarPeerStack,
  CircleArrowButton,
  HatchedProgressBar,
  LanguageSwitch,
  NotchedCard,
  WeeklyProgressChart
} from '../ui/DesignPrimitives';

export const StudentDashboard: React.FC = () => {
  const {
    profile,
    setLanguage,
    setActiveBoard,
    setActiveTab,
    setShowLearningPlan,
    setShowAITutor,
    setShowCompetitions,
    setExamPresetType,
    setLearnPresetDaily10,
    chapters,
    setSelectedChapterId,
    isOnline
  } = useApp();
  const [showNotif, setShowNotif] = useState(false);

  const lang = profile.language;
  const subjects = getSubjectsFor(profile.activeBoard, profile.classLevel, profile.stream);
  const myChapters = getUnifiedSyllabusEntries(
    chapters,
    profile.activeBoard,
    profile.classLevel,
    profile.stream
  );
  const completeChapters = myChapters.filter((c) => c.status === 'complete');
  const continueChapter =
    chapters.find((c) => c.id === profile.lastChapterId && c.board === profile.activeBoard) ||
    completeChapters[0]?.material ||
    chapters.find((c) => c.board === profile.activeBoard) ||
    chapters[0];

  const level = Math.max(1, Math.floor(profile.xp / 250) + 1);
  const totalStudyHours = Math.round(profile.weeklyMinutes.reduce((a, b) => a + b, 0) / 60 + 22);
  const avgPercent = Math.min(
    100,
    Math.round((profile.completedChapters.length / Math.max(1, chapters.length)) * 100)
  );

  const openExamsWithFilter = (examType: string) => {
    setExamPresetType(examType);
    setActiveTab('exams');
  };

  return (
    <div className="space-y-5 pb-28 md:pb-8">
      {/* Header */}
      <header className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className="h-12 w-12 rounded-full bg-white ring-2 ring-white shadow-sm overflow-hidden"
          >
            <AssetIcon name="glasses" alt={profile.name} className="w-12 h-12 object-cover" eager />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0C0910] leading-tight">
              {lang === 'hi' ? `नमस्ते, ${profile.name}` : `Hey, ${profile.name}`}
            </h1>
            <p className="text-xs font-medium text-[#6E6D7A]">
              {lang === 'hi'
                ? `कक्षा ${profile.classLevel} · ${profile.activeBoard}`
                : `Class ${profile.classLevel} · ${profile.activeBoard}`}
              {profile.classLevel >= 11 ? ` · ${profile.stream}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 relative">
          {!isOnline && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1A8] px-2.5 py-1 text-[11px] font-bold">
              <WifiOff className="h-3 w-3" /> {lang === 'hi' ? 'ऑफ़लाइन' : 'Offline'}
            </span>
          )}
          <LanguageSwitch language={lang} onChange={setLanguage} />
          <button
            type="button"
            onClick={() => setShowNotif((v) => !v)}
            aria-label={lang === 'hi' ? 'सूचनाएँ' : 'Notifications'}
            className="relative h-11 w-11 rounded-full bg-white shadow-soft flex items-center justify-center hover:scale-105 transition"
          >
            <AssetIcon name="bell" alt="Notifications" className="w-7 h-7 object-contain" eager />
            <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-[#EA9BFB]" />
          </button>

          {showNotif && (
            <div className="absolute right-0 top-14 z-30 w-72 rounded-[24px] bg-white p-4 shadow-soft border border-[#CDB8F0]">
              <div className="text-xs font-extrabold mb-2">
                {lang === 'hi' ? 'सूचनाएँ' : 'Notifications'}
              </div>
              <div className="space-y-2 text-xs text-[#6E6D7A]">
                <div className="rounded-2xl bg-[#F1F2F5] p-2.5">
                  <strong className="text-[#0C0910]">
                    {lang === 'hi' ? 'दैनिक लक्ष्य:' : 'Daily Goal:'}
                  </strong>{' '}
                  {lang === 'hi' ? '10 अभ्यास प्रश्न और 1 प्रयोग पूरा करें।' : 'Complete 10 questions and 1 experiment.'}
                </div>
                <div className="rounded-2xl bg-[#FFF1A8]/70 p-2.5">
                  <strong className="text-[#0C0910]">
                    {lang === 'hi' ? 'लगातार अध्ययन:' : 'Active Streak:'}
                  </strong>{' '}
                  {profile.streak} {lang === 'hi' ? 'दिन' : 'days'}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Board Switcher (Separate RBSE & CBSE) */}
      {profile.boardSelection === 'BOTH' && (
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-full bg-white p-1 shadow-sm">
            {(['CBSE', 'RBSE'] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setActiveBoard(b)}
                className={`rounded-full px-4 py-1 text-xs font-extrabold transition ${
                  profile.activeBoard === b ? 'bg-[#0C0910] text-white' : 'text-[#6E6D7A]'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main 2-Column Organized Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Continue Learning Banner */}
          <div className="relative pt-1 pb-2">
            <div className="absolute inset-x-4 top-0 bottom-0 rounded-[28px] bg-[#BCECD8] opacity-70" />
            <section className="relative bg-striped-banner rounded-[28px] p-5 sm:p-6 shadow-soft flex items-center justify-between overflow-visible">
              <div className="z-10 max-w-[62%]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-white/90 mb-1">
                  {lang === 'hi' ? 'अध्ययन जारी रखें' : 'Continue Learning'}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold leading-tight text-white">
                  {continueChapter ? continueChapter.title[lang] : 'Arya Learning'}
                </h2>
                <p className="text-xs text-white/95 font-medium mt-1.5">
                  {continueChapter
                    ? `${continueChapter.board} · ${lang === 'hi' ? 'कक्षा' : 'Class'} ${continueChapter.classLevel}`
                    : ''}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (continueChapter) setSelectedChapterId(continueChapter.id);
                    setActiveTab('learn');
                  }}
                  className="mt-3.5 rounded-full bg-[#0C0910] px-6 py-2 text-xs font-bold text-white shadow hover:scale-105 transition"
                >
                  {lang === 'hi' ? 'अध्याय खोलें' : 'Resume Chapter'}
                </button>
              </div>
              <div className="z-10 -mr-2 -my-4 shrink-0">
                <AssetIcon name="winner" alt="Mastery" className="w-28 h-28 sm:w-36 sm:h-36 object-contain drop-shadow-lg" eager />
              </div>
            </section>
          </div>

          {/* 2. Daily Learning (Your Activity: Learning Units & Study Hours) */}
          <section className="rounded-[32px] bg-white p-5 shadow-soft space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#0C0910]">
                {lang === 'hi' ? 'दैनिक अध्ययन (Daily Learning)' : 'Daily Learning'}
              </h3>
              <button
                type="button"
                onClick={() => setShowLearningPlan(true)}
                className="text-xs font-bold text-[#6E6D7A] hover:text-[#0C0910]"
              >
                {lang === 'hi' ? 'लर्निंग प्लान →' : 'Learning Plan →'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="relative rounded-[26px] bg-[#CDB8F0] p-3.5 flex items-center gap-3">
                <div className="h-24 w-24 shrink-0 rounded-[20px] bg-striped-yellow flex items-center justify-center shadow-inner">
                  <AssetIcon name="book" alt="Learning Units" className="w-16 h-16 object-contain" eager />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-extrabold">{lang === 'hi' ? 'लर्निंग यूनिट्स' : 'Learning Units'}</div>
                  <div className="my-1"><AvatarPeerStack badge="30+" /></div>
                  <div className="text-2xl font-extrabold leading-none">{completeChapters.length}</div>
                  <div className="text-[11px] font-medium text-[#0C0910]/70">
                    {lang === 'hi' ? 'पूर्ण अध्याय' : 'verified chapters'}
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 rounded-tl-[24px] bg-white pt-1.5 pl-1.5">
                  <CircleArrowButton size="md" onClick={() => setShowLearningPlan(true)} />
                </div>
              </div>

              <div className="relative rounded-[26px] bg-[#FFF1A8] p-3.5 flex items-center gap-3">
                <div className="h-24 w-24 shrink-0 rounded-[20px] bg-[#DDD2F7] flex items-center justify-center shadow-inner">
                  <AssetIcon name="clock" alt="Study Hours" className="w-16 h-16 object-contain" eager />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-extrabold">{lang === 'hi' ? 'अध्ययन घंटे' : 'Study Hours'}</div>
                  <div className="my-1"><AvatarPeerStack badge="40+" /></div>
                  <div className="text-2xl font-extrabold leading-none">{totalStudyHours}</div>
                  <div className="text-[11px] font-medium text-[#0C0910]/70">
                    {lang === 'hi' ? 'घंटे' : 'hours'}
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 rounded-tl-[24px] bg-white pt-1.5 pl-1.5">
                  <CircleArrowButton size="md" onClick={() => setShowLearningPlan(true)} />
                </div>
              </div>
            </div>
          </section>

          {/* 3. My Subjects & My Chapters */}
          <section className="rounded-[28px] bg-white p-5 shadow-soft space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold">
                {lang === 'hi' ? `मेरे विषय और अध्याय (${profile.activeBoard})` : `My Subjects & Chapters (${profile.activeBoard})`}
              </h3>
              <button
                type="button"
                onClick={() => setActiveTab('learn')}
                className="text-xs font-bold text-[#0C0910]"
              >
                {lang === 'hi' ? 'सभी देखें →' : 'Open Study →'}
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {subjects.slice(0, 3).map((subj, idx) => (
                <NotchedCard
                  key={subj.id}
                  bgColor={['#CDB8F0', '#FFF1A8', '#FFD4E2'][idx % 3]}
                  asset={idx === 0 ? 'microscope' : idx === 1 ? 'ruler' : 'globe'}
                  onClick={() => setActiveTab('learn')}
                >
                  <div className="text-xs font-extrabold">{subj.name[lang]}</div>
                  <div className="text-[11px] text-[#0C0910]/65 mt-0.5">
                    {subj.totalSyllabusChapters} {lang === 'hi' ? 'अध्याय' : 'chapters'}
                  </div>
                </NotchedCard>
              ))}
            </div>
            <div className="space-y-2 pt-1">
              {myChapters.slice(0, 3).map((ch) => (
                <div
                  key={ch.id}
                  onClick={() => {
                    if (ch.material) setSelectedChapterId(ch.id);
                    setActiveTab('learn');
                  }}
                  className="cursor-pointer rounded-2xl bg-[#F1F2F5] px-3.5 py-2.5 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-extrabold">
                      {lang === 'hi' ? `अध्याय ${ch.chapterNumber}` : `Ch ${ch.chapterNumber}`}: {ch.title[lang]}
                    </div>
                    <div className="text-[11px] text-[#6E6D7A]">
                      {ch.status === 'complete'
                        ? lang === 'hi'
                          ? 'संपूर्ण नोट्स उपलब्ध'
                          : 'Complete Notes Available'
                        : lang === 'hi'
                        ? 'सामग्री लंबित'
                        : 'Content Pending'}
                    </div>
                  </div>
                  <CircleArrowButton size="sm" />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Notes, Daily 10, Exam Shortcuts, AI Tutor, Virtual Labs, Progress */}
        <div className="lg:col-span-5 space-y-4">
          {/* 4. Notes & Daily 10 Questions */}
          <div className="grid grid-cols-2 gap-3">
            <div
              onClick={() => {
                if (continueChapter) setSelectedChapterId(continueChapter.id);
                setActiveTab('learn');
              }}
              className="cursor-pointer rounded-[24px] bg-white p-4 shadow-soft space-y-2"
            >
              <AssetIcon name="notebook" className="w-9 h-9 object-contain" />
              <div className="text-sm font-extrabold">{lang === 'hi' ? 'अध्याय नोट्स' : 'Chapter Notes'}</div>
              <div className="text-[11px] text-[#6E6D7A]">
                {lang === 'hi' ? 'विस्तृत एवं संक्षिप्त नोट्स' : 'Complete & Short Notes'}
              </div>
            </div>

            <div
              onClick={() => {
                setLearnPresetDaily10(true);
                setSelectedChapterId(null);
                setActiveTab('learn');
              }}
              className="cursor-pointer rounded-[24px] bg-[#EA9BFB] p-4 shadow-soft space-y-2"
            >
              <AssetIcon name="target" className="w-9 h-9 object-contain" />
              <div className="text-sm font-extrabold">{lang === 'hi' ? 'दैनिक 10 प्रश्न' : 'Daily 10 Questions'}</div>
              <div className="text-[11px] text-[#0C0910]/75">
                {lang === 'hi' ? 'आज का त्वरित अभ्यास' : 'Daily Practice Sprint'}
              </div>
            </div>
          </div>

          {/* 5. Previous Year Papers, Sample Papers, Practice Tests */}
          <section className="rounded-[26px] bg-white p-4 shadow-soft space-y-2.5">
            <div className="text-sm font-extrabold">
              {lang === 'hi' ? 'परीक्षा एवं प्रश्न पत्र पुस्तकालय' : 'Exam & Paper Library'}
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => openExamsWithFilter('Previous Year Board')}
                className="w-full rounded-2xl bg-[#CDB8F0]/45 px-3.5 py-2.5 flex items-center justify-between text-xs font-extrabold"
              >
                <span className="flex items-center gap-2.5">
                  <AssetIcon name="doc" className="w-6 h-6 object-contain" />
                  {lang === 'hi' ? 'पिछले वर्षों के पेपर' : 'Previous Year Papers'}
                </span>
                <span>→</span>
              </button>
              <button
                type="button"
                onClick={() => openExamsWithFilter('Official Sample Paper')}
                className="w-full rounded-2xl bg-[#FFF1A8]/70 px-3.5 py-2.5 flex items-center justify-between text-xs font-extrabold"
              >
                <span className="flex items-center gap-2.5">
                  <AssetIcon name="cap" className="w-6 h-6 object-contain" />
                  {lang === 'hi' ? 'सैंपल पेपर्स' : 'Sample Papers'}
                </span>
                <span>→</span>
              </button>
              <button
                type="button"
                onClick={() => openExamsWithFilter('Pre-Board')}
                className="w-full rounded-2xl bg-[#FFD4E2]/70 px-3.5 py-2.5 flex items-center justify-between text-xs font-extrabold"
              >
                <span className="flex items-center gap-2.5">
                  <AssetIcon name="calendar" className="w-6 h-6 object-contain" />
                  {lang === 'hi' ? 'अभ्यास व मॉक टेस्ट' : 'Practice Tests'}
                </span>
                <span>→</span>
              </button>
            </div>
          </section>

          {/* 6. AI Tutor & Virtual Labs */}
          <div className="grid grid-cols-2 gap-3">
            <div
              onClick={() => setShowAITutor(true)}
              className="cursor-pointer rounded-[24px] bg-white p-4 shadow-soft space-y-1.5"
            >
              <AssetIcon name="robot" className="w-9 h-9 object-contain" />
              <div className="text-sm font-extrabold">{lang === 'hi' ? 'AI ट्यूटर' : 'AI Tutor'}</div>
              <div className="text-[11px] text-[#6E6D7A]">
                {lang === 'hi' ? 'चरणबद्ध शंका समाधान' : 'Step-by-Step Help'}
              </div>
            </div>

            <div
              onClick={() => setActiveTab('lab')}
              className="cursor-pointer rounded-[24px] bg-[#FFF1A8] p-4 shadow-soft space-y-1.5"
            >
              <AssetIcon name="flask" className="w-9 h-9 object-contain" />
              <div className="text-sm font-extrabold">{lang === 'hi' ? 'वर्चुअल लैब्स' : 'Virtual Labs'}</div>
              <div className="text-[11px] text-[#0C0910]/75">
                {lang === 'hi' ? 'इंटरैक्टिव प्रयोग' : 'Interactive Models'}
              </div>
            </div>
          </div>

          {/* 7. Progress & Achievements */}
          <section className="rounded-[26px] bg-white p-4 shadow-soft space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-sm font-extrabold">
                {lang === 'hi' ? 'प्रगति एवं उपलब्धियाँ' : 'Progress & Achievements'}
              </div>
              <button
                type="button"
                onClick={() => setShowCompetitions(true)}
                className="text-xs font-bold text-[#0C0910] underline"
              >
                {lang === 'hi' ? 'उपलब्धियाँ देखें' : 'View Badges'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-2xl bg-[#FFF1A8] p-2.5 text-center">
                <div className="flex items-center justify-center gap-1 text-sm font-extrabold">
                  <AssetIcon name="flame" className="w-4 h-4 object-contain" /> {profile.streak}
                </div>
                <div className="text-[10px] font-medium text-[#0C0910]/70">{lang === 'hi' ? 'स्ट्रिक' : 'Streak'}</div>
              </div>
              <div className="rounded-2xl bg-[#CDB8F0] p-2.5 text-center">
                <div className="flex items-center justify-center gap-1 text-sm font-extrabold">
                  <AssetIcon name="star" className="w-4 h-4 object-contain" /> {profile.xp}
                </div>
                <div className="text-[10px] font-medium text-[#0C0910]/70">XP</div>
              </div>
              <div className="rounded-2xl bg-[#FFD4E2] p-2.5 text-center">
                <div className="text-sm font-extrabold">Lv {level}</div>
                <div className="text-[10px] font-medium text-[#0C0910]/70">{lang === 'hi' ? 'स्तर' : 'Level'}</div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-[#6E6D7A]">{lang === 'hi' ? 'अध्याय पूर्णता' : 'Chapter Progress'}</span>
                <span>{avgPercent}%</span>
              </div>
              <HatchedProgressBar percent={avgPercent} />
            </div>

            <WeeklyProgressChart weeklyMinutes={profile.weeklyMinutes} selectedDay={4} />
          </section>
        </div>
      </div>
    </div>
  );
};

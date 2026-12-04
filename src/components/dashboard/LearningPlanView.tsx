import React from 'react';
import { ChevronLeft, MoreVertical, CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getSubjectsFor } from '../../data/curriculum';
import { AssetIcon } from '../ui/AssetIcon';
import {
  CircleArrowButton,
  HatchedProgressBar,
  NotchedCard,
  WeeklyProgressChart
} from '../ui/DesignPrimitives';

export const LearningPlanView: React.FC = () => {
  const { profile, setShowLearningPlan, setActiveTab, chapters, setSelectedChapterId } = useApp();
  const lang = profile.language;
  const subjects = getSubjectsFor(profile.activeBoard, profile.classLevel, profile.stream);
  const boardChapters = chapters.filter((c) => c.board === profile.activeBoard);

  const avgPercent = Math.min(
    96,
    Math.max(78, Math.round((profile.completedChapters.length / Math.max(1, boardChapters.length)) * 100))
  );
  const totalWeekMins = profile.weeklyMinutes.reduce((a, b) => a + b, 0);
  const hr = Math.floor(totalWeekMins / 60);
  const min = totalWeekMins % 60;

  return (
    <div className="space-y-4 pb-28 md:pb-8">
      {/* Header matching P1_08_Learning_Plan */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowLearningPlan(false)}
            className="h-10 w-10 rounded-full bg-white shadow-sm flex items-center justify-center"
            aria-label="Back to Home"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h1 className="text-2xl font-extrabold text-[#0C0910]">
            {lang === 'hi' ? 'लर्निंग प्लान' : 'Learning Plan'}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('learn')}
          className="h-10 w-10 rounded-full bg-white shadow-sm flex items-center justify-center"
        >
          <MoreVertical className="h-5 w-5" />
        </button>
      </div>

      {/* 3 Notched Cards matching P1_08_Learning_Plan */}
      <div className="grid grid-cols-3 gap-2.5">
        <NotchedCard bgColor="#EA9BFB" asset="cap" onClick={() => setActiveTab('learn')}>
          <div className="text-xs font-bold leading-tight">
            {lang === 'hi' ? 'मेरी\nकक्षाएँ' : 'My\nClasses'}
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-extrabold">{subjects.length * 8}</span>
            <span className="text-[10px] font-medium">Total</span>
          </div>
        </NotchedCard>

        <NotchedCard bgColor="#CDB8F0" asset="book" onClick={() => setActiveTab('learn')}>
          <div className="text-xs font-bold leading-tight">
            {lang === 'hi' ? 'मेरे\nपाठ' : 'My\nLessons'}
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-extrabold">{boardChapters.length + 10}</span>
            <span className="text-[10px] font-medium">Total</span>
          </div>
        </NotchedCard>

        <NotchedCard bgColor="#FFF1A8" asset="calendar" onClick={() => setActiveTab('exams')}>
          <div className="text-xs font-bold leading-tight">
            {lang === 'hi' ? 'कक्षा\nसमय' : 'Class\nSchedule'}
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-extrabold">32</span>
            <span className="text-[10px] font-medium">Total</span>
          </div>
        </NotchedCard>
      </div>

      {/* Average Progress Card */}
      <section className="rounded-[26px] bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="h-11 w-11 rounded-full border-[1.8px] border-[#0C0910] bg-white flex items-center justify-center">
              <AssetIcon name="target" className="w-7 h-7 object-contain" />
            </span>
            <span className="text-base font-extrabold">
              {lang === 'hi' ? 'औसत प्रगति' : 'Average Progress'}
            </span>
          </div>
          <CircleArrowButton onClick={() => setActiveTab('learn')} />
        </div>

        <div className="flex items-baseline justify-between mb-2.5">
          <span className="text-xs font-medium text-[#6E6D7A]">Progress</span>
          <span className="text-2xl font-extrabold">{avgPercent}%</span>
        </div>
        <HatchedProgressBar percent={avgPercent} />
      </section>

      {/* Progress Learning Weekly Chart Card */}
      <section className="rounded-[26px] bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-3">
            <span className="h-11 w-11 rounded-full border-[1.8px] border-[#0C0910] bg-white flex items-center justify-center">
              <AssetIcon name="globe" className="w-7 h-7 object-contain" />
            </span>
            <div>
              <div className="text-base font-extrabold">Progress Learning</div>
              <div className="text-xs font-medium text-[#6E6D7A]">
                {String(hr).padStart(2, '0')}hr {String(min).padStart(2, '0')}min
              </div>
            </div>
          </div>
          <span className="h-10 w-10 rounded-full border border-[#E5E7EB] flex items-center justify-center">
            <MoreVertical className="h-4 w-4" />
          </span>
        </div>

        <WeeklyProgressChart weeklyMinutes={profile.weeklyMinutes} selectedDay={4} />
      </section>

      {/* Lessons & Schedule Cards matching P1_09_Lessons_and_Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-[26px] bg-white p-5 shadow-soft space-y-2.5">
          <h3 className="text-sm font-extrabold">My Lessons (Completed / Ongoing / Pending)</h3>
          {chapters.slice(0, 4).map((ch) => {
            const done = profile.completedChapters.includes(ch.id);
            return (
              <div
                key={ch.id}
                onClick={() => {
                  setSelectedChapterId(ch.id);
                  setShowLearningPlan(false);
                  setActiveTab('learn');
                }}
                className="cursor-pointer flex items-center justify-between rounded-2xl bg-[#F1F2F5] p-3 hover:bg-[#CDB8F0]/35 transition"
              >
                <div className="flex items-center gap-2.5">
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  ) : (
                    <Clock className="h-4 w-4 text-[#0C0910] shrink-0" />
                  )}
                  <div>
                    <div className="text-xs font-extrabold">{ch.title[lang]}</div>
                    <div className="text-[11px] text-[#6E6D7A]">{ch.board} • Class {ch.classLevel}</div>
                  </div>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white">
                  {ch.estimatedMinutes}m
                </span>
              </div>
            );
          })}
        </div>

        <div className="rounded-[26px] bg-white p-5 shadow-soft space-y-2.5">
          <h3 className="text-sm font-extrabold">Class Schedule</h3>
          {[
            { time: '04:30 PM', task: `${profile.activeBoard} Notes & Quick Revision`, bg: '#CDB8F0' },
            { time: '05:30 PM', task: 'Virtual Lab Experiment & Observations', bg: '#FFF1A8' },
            { time: '07:00 PM', task: 'Daily 10 Questions & PYQ Practice', bg: '#FFD4E2' }
          ].map((slot) => (
            <div key={slot.time} className="rounded-2xl p-3 flex items-center justify-between text-xs" style={{ backgroundColor: slot.bg }}>
              <div>
                <div className="font-extrabold">{slot.time}</div>
                <div className="font-medium text-[#0C0910]/80">{slot.task}</div>
              </div>
              <CircleArrowButton size="sm" onClick={() => setActiveTab('lab')} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

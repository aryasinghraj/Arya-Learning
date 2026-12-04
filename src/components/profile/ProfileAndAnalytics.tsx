import React from 'react';
import { Cpu, KeyRound, LogOut, Settings, ShieldCheck, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getSubjectsFor } from '../../data/curriculum';
import { ClassLevel, SimQuality } from '../../types';
import { AssetIcon } from '../ui/AssetIcon';
import {
  CircleArrowButton,
  HatchedProgressBar,
  LanguageSwitch,
  WeeklyProgressChart
} from '../ui/DesignPrimitives';

export const ProfileAndAnalytics: React.FC = () => {
  const {
    profile,
    updateProfile,
    setLanguage,
    setStage,
    setShowCompetitions,
    loginAs,
    setActiveTab
  } = useApp();

  const lang = profile.language;
  const subjects = getSubjectsFor(profile.activeBoard, profile.classLevel);
  const level = Math.max(1, Math.floor(profile.xp / 250) + 1);

  return (
    <div className="space-y-4 pb-28 md:pb-8">
      {/* Header matching P5_06_Profile_and_Analytics */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-[#0C0910]">Profile</h1>
        <div className="flex items-center gap-2">
          <LanguageSwitch language={lang} onChange={setLanguage} />
          <button
            type="button"
            onClick={() => setStage('auth')}
            className="h-11 w-11 rounded-full bg-white shadow-soft flex items-center justify-center"
            title="Switch Account"
          >
            <Settings className="h-5 w-5 text-[#0C0910]" />
          </button>
        </div>
      </div>

      {/* Avatar Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <span className="h-16 w-16 rounded-full bg-white ring-2 ring-white shadow-soft overflow-hidden">
            <AssetIcon name="glasses" alt={profile.name} className="w-16 h-16 object-cover" />
          </span>
          <div>
            <div className="text-lg font-extrabold">{profile.name}</div>
            <div className="text-xs font-medium text-[#6E6D7A]">
              Class {profile.classLevel} · {profile.activeBoard} · Lv {level}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setShowCompetitions(true)}
            className="rounded-full bg-[#FFF1A8] px-3.5 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 shadow-sm"
          >
            <AssetIcon name="trophy" className="w-4 h-4 object-contain" /> Compete
          </button>
          <button
            type="button"
            onClick={() => loginAs(profile.name, 'teacher', profile.boardSelection, profile.classLevel)}
            className="rounded-full bg-[#CDB8F0] px-3.5 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 shadow-sm"
          >
            <Users className="h-3.5 w-3.5" /> Teacher
          </button>
          <button
            type="button"
            onClick={() => loginAs(profile.name, 'admin', profile.boardSelection, profile.classLevel)}
            className="rounded-full bg-[#FFD4E2] px-3.5 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 shadow-sm"
          >
            <ShieldCheck className="h-3.5 w-3.5" /> Admin
          </button>
        </div>
      </div>

      {/* Subject Progress Card matching P5_06 */}
      <section className="rounded-[26px] bg-white p-5 shadow-soft space-y-3.5">
        <h2 className="text-base font-extrabold">Subject Progress</h2>
        {subjects.slice(0, 3).map((s, idx) => {
          const pct = [82, 64, 71][idx] ?? 75;
          return (
            <div key={s.id} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#6E6D7A]">{s.name[lang]}</span>
                <span className="text-base font-extrabold text-[#0C0910]">{pct}%</span>
              </div>
              <HatchedProgressBar percent={pct} />
            </div>
          );
        })}
      </section>

      {/* Study Time Chart Card matching P5_06 */}
      <section className="rounded-[26px] bg-white p-5 shadow-soft">
        <h2 className="text-base font-extrabold mb-1">Study Time</h2>
        <WeeklyProgressChart weeklyMinutes={profile.weeklyMinutes} selectedDay={4} />
      </section>

      {/* 3 Colorful Metric Cards (Accuracy, Practicals, Tests) matching P5_06 */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-[22px] bg-[#CDB8F0] p-3.5 text-center shadow-soft">
          <div className="text-2xl font-extrabold">76%</div>
          <div className="text-xs font-medium text-[#0C0910]/70">Accuracy</div>
        </div>
        <div className="rounded-[22px] bg-[#FFF1A8] p-3.5 text-center shadow-soft">
          <div className="text-2xl font-extrabold">{profile.completedExperiments.length + 8}</div>
          <div className="text-xs font-medium text-[#0C0910]/70">Practicals</div>
        </div>
        <div className="rounded-[22px] bg-[#FFD4E2] p-3.5 text-center shadow-soft">
          <div className="text-2xl font-extrabold">18</div>
          <div className="text-xs font-medium text-[#0C0910]/70">Tests</div>
        </div>
      </div>

      {/* Weak vs Strong Card matching P5_06 */}
      <div
        onClick={() => setActiveTab('learn')}
        className="cursor-pointer rounded-[26px] bg-white p-4 shadow-soft flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3">
          <span className="h-12 w-12 rounded-full bg-[#F1F2F5] flex items-center justify-center">
            <AssetIcon name="target" className="w-8 h-8 object-contain" />
          </span>
          <div>
            <div className="text-sm font-extrabold">Weak: Probability</div>
            <div className="text-xs text-[#6E6D7A]">Strong: Electricity & Ohm’s Law</div>
          </div>
        </div>
        <CircleArrowButton />
      </div>

      {/* Device Performance & Optional Gemini API Key */}
      <div className="rounded-[26px] bg-white p-5 shadow-soft space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold">Device Performance & AI Settings</h2>
          <button
            type="button"
            onClick={() => setStage('auth')}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#6E6D7A]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block font-bold text-[#6E6D7A] mb-1">Class (8–12)</label>
            <select
              value={profile.classLevel}
              onChange={(e) => updateProfile({ classLevel: Number(e.target.value) as ClassLevel })}
              className="w-full rounded-xl bg-[#F1F2F5] p-2.5 font-bold"
            >
              {[8, 9, 10, 11, 12].map((c) => (
                <option key={c} value={c}>Class {c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-bold text-[#6E6D7A] mb-1 flex items-center gap-1">
              <Cpu className="h-3.5 w-3.5" /> Lab Quality
            </label>
            <select
              value={profile.qualityMode}
              onChange={(e) => updateProfile({ qualityMode: e.target.value as SimQuality })}
              className="w-full rounded-xl bg-[#F1F2F5] p-2.5 font-bold"
            >
              <option value="high">High Quality</option>
              <option value="balanced">Balanced</option>
              <option value="performance">Performance (4GB RAM)</option>
            </select>
          </div>
          <div>
            <label className="block font-bold text-[#6E6D7A] mb-1 flex items-center gap-1">
              <KeyRound className="h-3.5 w-3.5" /> Optional Gemini Key
            </label>
            <input
              type="password"
              value={profile.aiApiKey || ''}
              onChange={(e) => updateProfile({ aiApiKey: e.target.value })}
              placeholder="Optional — works offline"
              className="w-full rounded-xl bg-[#F1F2F5] p-2.5 font-bold"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Ban, Shield, Swords, UserPlus, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AssetIcon, AssetName } from '../ui/AssetIcon';
import { CircleArrowButton, HatchedProgressBar } from '../ui/DesignPrimitives';

const FRIEND_AVATARS: AssetName[] = ['braids', 'pony', 'curly', 'glasses'];

export const CompetitionsModal: React.FC = () => {
  const { showCompetitions, setShowCompetitions, profile, updateProfile, friends, updateFriendStatus, awardXP } = useApp();
  const [copied, setCopied] = useState(false);
  const [battleActive, setBattleActive] = useState(false);
  const [battleAnswered, setBattleAnswered] = useState<number | null>(null);

  if (!showCompetitions) return null;

  const level = Math.max(1, Math.floor(profile.xp / 250) + 1);
  const nextLevelXP = level * 250;
  const pct = Math.min(95, Math.max(15, Math.round((profile.xp / nextLevelXP) * 100)));
  const activeFriends = friends.filter((f) => f.status !== 'blocked');

  const leaderboard = [
    ...activeFriends
      .filter((f) => f.status === 'friend')
      .map((f, i) => ({ id: f.id, name: f.name, xp: f.xp, streak: f.streak, avatar: FRIEND_AVATARS[i % 4], isMe: false })),
    { id: profile.id, name: `${profile.name} (You)`, xp: profile.xp, streak: profile.streak, avatar: 'glasses' as AssetName, isMe: true }
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div className="w-full max-w-2xl rounded-[36px] bg-[#F1F2F5] shadow-pill overflow-hidden flex flex-col max-h-[88vh] border border-white">
        <div className="bg-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-10 w-10 rounded-full bg-[#FFF1A8] flex items-center justify-center">
              <AssetIcon name="trophy" className="w-7 h-7 object-contain" />
            </span>
            <div>
              <h2 className="text-base font-extrabold">My Progress & Competitions</h2>
              <p className="text-[11px] text-[#6E6D7A]">Safe controlled profiles • No unrestricted public chat</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowCompetitions(false)}
            className="h-9 w-9 rounded-full bg-[#F1F2F5] flex items-center justify-center"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-4">
          {/* Striped Pink Hero Card matching P5_01_XP_and_Levels */}
          <div className="rounded-[28px] bg-striped-banner p-5 shadow-soft text-center space-y-2.5">
            <div className="mx-auto h-20 w-20 rounded-full bg-white ring-4 ring-white shadow overflow-hidden">
              <AssetIcon name="glasses" className="w-20 h-20 object-cover" />
            </div>
            <div className="text-lg font-extrabold text-[#0C0910]">Level {level} · Explorer</div>
            <div className="flex justify-between text-xs font-bold text-[#0C0910]/80">
              <span>{profile.xp} / {nextLevelXP} XP</span>
              <span>{pct}%</span>
            </div>
            <HatchedProgressBar percent={pct} />
          </div>

          {/* 3 Stat Cards matching P5_01 */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-[22px] bg-[#FFF1A8] p-3 text-center shadow-soft">
              <div className="flex items-center justify-center gap-1 text-lg font-extrabold">
                <AssetIcon name="flame" className="w-5 h-5 object-contain" /> {profile.streak}
              </div>
              <div className="text-[11px] font-medium text-[#0C0910]/70">Streak</div>
            </div>
            <div className="rounded-[22px] bg-[#CDB8F0] p-3 text-center shadow-soft">
              <div className="flex items-center justify-center gap-1 text-lg font-extrabold">
                <AssetIcon name="medal" className="w-5 h-5 object-contain" /> 14
              </div>
              <div className="text-[11px] font-medium text-[#0C0910]/70">Badges</div>
            </div>
            <div className="rounded-[22px] bg-[#FFD4E2] p-3 text-center shadow-soft">
              <div className="flex items-center justify-center gap-1 text-lg font-extrabold">
                <AssetIcon name="flask" className="w-5 h-5 object-contain" /> {profile.completedExperiments.length}
              </div>
              <div className="text-[11px] font-medium text-[#0C0910]/70">Labs</div>
            </div>
          </div>

          {/* Daily Challenges matching P5_01 */}
          <div className="space-y-2">
            <h3 className="text-sm font-extrabold">Daily Challenges</h3>
            <div className="rounded-[22px] bg-white p-3.5 shadow-soft flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <AssetIcon name="notebook" className="w-8 h-8 object-contain" />
                <div>
                  <div className="font-extrabold">Solve 10 questions</div>
                  <div className="text-[#6E6D7A]">+30 XP</div>
                </div>
              </div>
              <span className="font-extrabold">7/10</span>
            </div>
            <div
              onClick={() => {
                setBattleActive((v) => !v);
                setBattleAnswered(null);
              }}
              className="cursor-pointer rounded-[22px] bg-[#FFF1A8] p-3.5 shadow-soft flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-3">
                <AssetIcon name="medal" className="w-8 h-8 object-contain" />
                <div>
                  <div className="font-extrabold flex items-center gap-1"><Swords className="h-3.5 w-3.5" /> Subject Quiz Battle</div>
                  <div className="text-[#0C0910]/70">Challenge Aarav · +25 XP</div>
                </div>
              </div>
              <CircleArrowButton size="sm" />
            </div>
          </div>

          {battleActive && (
            <div className="rounded-[22px] bg-white p-4 shadow-soft space-y-2">
              <div className="text-xs font-extrabold">Quick Duel: SI unit of Electric Potential Difference?</div>
              <div className="grid grid-cols-2 gap-2">
                {['Ampere', 'Volt', 'Ohm', 'Watt'].map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      if (battleAnswered === null && idx === 1) awardXP(25, 2);
                      setBattleAnswered(idx);
                    }}
                    className={`rounded-xl px-3 py-2 text-xs font-bold ${
                      battleAnswered !== null
                        ? idx === 1
                          ? 'bg-emerald-100'
                          : battleAnswered === idx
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
          )}

          {/* Weekly Leaderboard */}
          <div className="rounded-[24px] bg-white p-4 shadow-soft space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold">Weekly Leaderboard</h3>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText('https://aryalearning.app/invite/jacob');
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="inline-flex items-center gap-1 rounded-full bg-[#EA9BFB] px-3 py-1 text-[11px] font-bold"
              >
                <UserPlus className="h-3.5 w-3.5" /> {copied ? 'Copied!' : 'Invite Friends'}
              </button>
            </div>
            {leaderboard.map((entry, idx) => (
              <div
                key={entry.id}
                className={`flex items-center justify-between rounded-2xl px-3.5 py-2 text-xs ${
                  entry.isMe ? 'bg-[#FFF1A8] font-extrabold' : 'bg-[#F1F2F5] font-semibold'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-extrabold">#{idx + 1}</span>
                  <AssetIcon name={entry.avatar} className="w-7 h-7 rounded-full object-cover" />
                  <span>{entry.name}</span>
                </div>
                <span>{entry.xp} XP</span>
              </div>
            ))}
          </div>

          {/* Safety & Friends */}
          <div className="rounded-[24px] bg-white p-4 shadow-soft space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold">Friends & Privacy</h3>
              <button
                type="button"
                onClick={() => updateProfile({ privacyFriendsOnly: !profile.privacyFriendsOnly })}
                className="inline-flex items-center gap-1 rounded-full bg-[#F1F2F5] px-3 py-1 text-[11px] font-bold"
              >
                <Shield className="h-3.5 w-3.5 text-emerald-600" />
                {profile.privacyFriendsOnly ? 'Friends-Only: ON' : 'Standard'}
              </button>
            </div>
            {activeFriends.map((f, i) => (
              <div key={f.id} className="flex items-center justify-between rounded-2xl bg-[#F1F2F5] px-3.5 py-2 text-xs">
                <div className="flex items-center gap-2">
                  <AssetIcon name={FRIEND_AVATARS[i % 4]} className="w-7 h-7 rounded-full object-cover" />
                  <span className="font-bold">{f.name}</span>
                  <span className="text-[#6E6D7A]">({f.board} Cl {f.classLevel})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {f.status === 'pending' && (
                    <button
                      type="button"
                      onClick={() => updateFriendStatus(f.id, 'friend')}
                      className="rounded-full bg-[#0C0910] text-white px-2.5 py-1 text-[10px] font-bold"
                    >
                      Accept
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => updateFriendStatus(f.id, 'blocked')}
                    className="rounded-full bg-white p-1.5 text-rose-600"
                    title="Block"
                  >
                    <Ban className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

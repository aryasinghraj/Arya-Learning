import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  AssignmentItem,
  Board,
  BoardSelection,
  ChapterMaterial,
  ClassLevel,
  ExamPaper,
  FriendItem,
  Language,
  MainTab,
  ObservationRow,
  SimQuality,
  StreamType,
  UserProfile,
  UserRole,
  VirtualLabExperiment
} from '../types';
import { INITIAL_CHAPTERS } from '../data/curriculum';
import { CBSE9_STUBS } from '../data/cbse9Stubs';
import { VIRTUAL_LAB_EXPERIMENTS } from '../data/virtualLabs';
import { EXAM_PAPERS, INITIAL_FRIENDS } from '../data/examsData';
import { idbGet, idbSet } from '../services/offlineStore';

const CBSE9_IDS = new Set(CBSE9_STUBS.map((s) => s.id));
const CBSE9_CONTENT_FILES = [
  '/content/cbse9/science.json',
  '/content/cbse9/mathematics.json',
  '/content/cbse9/social_science.json',
  '/content/cbse9/english.json',
  '/content/cbse9/hindi.json'
];

function mergeChapters(existing: ChapterMaterial[], incoming: ChapterMaterial[]): ChapterMaterial[] {
  const map = new Map<string, ChapterMaterial>();
  existing.forEach((c) => map.set(c.id, c));
  incoming.forEach((c) => map.set(c.id, c));
  return Array.from(map.values());
}

export type OnboardingStage = 'welcome' | 'auth' | 'board_class' | 'ready';

const DEFAULT_PROFILE: UserProfile = {
  id: 'student-jacob',
  name: 'Jacob',
  role: 'student',
  boardSelection: 'BOTH',
  activeBoard: 'CBSE',
  classLevel: 10,
  stream: 'General',
  language: 'en', // Strictly English default per Section 1
  xp: 1480,
  streak: 7,
  studyMinutesToday: 75,
  weeklyMinutes: [120, 145, 195, 220, 270, 165, 130],
  completedChapters: ['cbse-10-sci-ch11'],
  completedExperiments: ['lab-ohms-law'],
  dailyQuizScore: null,
  qualityMode: 'balanced',
  privacyFriendsOnly: true
};

const DEFAULT_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'asg-1',
    title: 'Ohm’s Law Practical & Observation Table',
    board: 'CBSE',
    classLevel: 10,
    subjectName: 'Science',
    dueDate: '2026-12-08',
    type: 'Virtual Lab',
    experimentId: 'lab-ohms-law',
    completedCount: 28,
    totalStudents: 35
  },
  {
    id: 'asg-2',
    title: 'RBSE Ray Diagrams Worksheet (6 Cases)',
    board: 'RBSE',
    classLevel: 10,
    subjectName: 'RBSE Science',
    dueDate: '2026-12-10',
    type: 'Worksheet',
    completedCount: 21,
    totalStudents: 35
  }
];

interface AppContextValue {
  stage: OnboardingStage;
  setStage: (s: OnboardingStage) => void;
  activeTab: MainTab;
  setActiveTab: (t: MainTab) => void;
  showLearningPlan: boolean;
  setShowLearningPlan: (v: boolean) => void;
  showAITutor: boolean;
  setShowAITutor: (v: boolean) => void;
  showCompetitions: boolean;
  setShowCompetitions: (v: boolean) => void;
  examPresetType: string;
  setExamPresetType: (t: string) => void;
  learnPresetDaily10: boolean;
  setLearnPresetDaily10: (v: boolean) => void;
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  setLanguage: (lang: Language) => void;
  setActiveBoard: (b: Board) => void;
  loginAs: (name: string, role: UserRole, boardSel?: BoardSelection, cls?: ClassLevel, stream?: StreamType) => void;
  awardXP: (points: number, studyMinutes?: number) => void;
  markChapterDone: (chapterId: string) => void;
  markExperimentDone: (expId: string) => void;
  chapters: ChapterMaterial[];
  addCustomChapter: (ch: ChapterMaterial) => void;
  togglePublishChapter: (id: string) => void;
  experiments: VirtualLabExperiment[];
  addCustomExperiment: (exp: VirtualLabExperiment) => void;
  papers: ExamPaper[];
  addCustomPaper: (p: ExamPaper) => void;
  offlineChapterIds: string[];
  toggleOfflineChapter: (id: string) => void;
  observations: ObservationRow[];
  addObservation: (row: ObservationRow) => void;
  assignments: AssignmentItem[];
  addAssignment: (a: AssignmentItem) => void;
  friends: FriendItem[];
  updateFriendStatus: (id: string, status: FriendItem['status']) => void;
  selectedChapterId: string | null;
  setSelectedChapterId: (id: string | null) => void;
  selectedExperimentId: string | null;
  setSelectedExperimentId: (id: string | null) => void;
  isOnline: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

function detectRecommendedQuality(): SimQuality {
  const nav = navigator as Navigator & { deviceMemory?: number };
  if (nav.deviceMemory && nav.deviceMemory <= 4) return 'performance';
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) return 'balanced';
  return 'high';
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stage, setStage] = useState<OnboardingStage>('welcome');
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [showLearningPlan, setShowLearningPlan] = useState(false);
  const [showAITutor, setShowAITutor] = useState(false);
  const [showCompetitions, setShowCompetitions] = useState(false);
  const [examPresetType, setExamPresetType] = useState<string>('All');
  const [learnPresetDaily10, setLearnPresetDaily10] = useState(false);

  const [profile, setProfile] = useState<UserProfile>(() => ({
    ...DEFAULT_PROFILE,
    qualityMode: detectRecommendedQuality()
  }));
  const [chapters, setChapters] = useState<ChapterMaterial[]>(INITIAL_CHAPTERS);
  const [experiments, setExperiments] = useState<VirtualLabExperiment[]>(VIRTUAL_LAB_EXPERIMENTS);
  const [papers, setPapers] = useState<ExamPaper[]>(EXAM_PAPERS);
  const [offlineChapterIds, setOfflineChapterIds] = useState<string[]>(['cbse-10-sci-ch11']);
  const [observations, setObservations] = useState<ObservationRow[]>([]);
  const [assignments, setAssignments] = useState<AssignmentItem[]>(DEFAULT_ASSIGNMENTS);
  const [friends, setFriends] = useState<FriendItem[]>(INITIAL_FRIENDS);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [selectedExperimentId, setSelectedExperimentId] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      idbGet<UserProfile | null>('profile_v2', null),
      idbGet<string[]>('offlineChapters_v2', ['cbse-10-sci-ch11']),
      idbGet<ObservationRow[]>('observations_v2', []),
      idbGet<ChapterMaterial[]>('customChapters_v2', []),
      idbGet<VirtualLabExperiment[]>('customExperiments_v2', []),
      idbGet<ExamPaper[]>('customPapers_v2', []),
      idbGet<AssignmentItem[]>('assignments_v2', DEFAULT_ASSIGNMENTS),
      idbGet<OnboardingStage>('stage_v2', 'welcome')
    ]).then(([savedProfile, savedOffline, savedObs, customCh, customExp, customPapers, savedAsg, savedStage]) => {
      if (!active) return;
      if (savedProfile) setProfile(savedProfile);
      setOfflineChapterIds(savedOffline);
      setObservations(savedObs);
      if (customCh.length > 0) setChapters((prev) => mergeChapters(prev, customCh));
      if (customExp.length > 0) setExperiments([...VIRTUAL_LAB_EXPERIMENTS, ...customExp]);
      if (customPapers.length > 0) setPapers([...EXAM_PAPERS, ...customPapers]);
      setAssignments(savedAsg);
      setStage(savedStage);
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Lazily load all 77 verified CBSE Class 9 chapters from static JSON chunks
  useEffect(() => {
    let active = true;
    Promise.all(
      CBSE9_CONTENT_FILES.map((url) =>
        fetch(url)
          .then((res) => (res.ok ? (res.json() as Promise<ChapterMaterial[]>) : []))
          .catch(() => [] as ChapterMaterial[])
      )
    ).then((batches) => {
      if (!active) return;
      const loaded = batches.flat();
      if (loaded.length > 0) {
        setChapters((prev) => mergeChapters(prev, loaded));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    idbSet('profile_v2', profile);
  }, [profile, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    idbSet('stage_v2', stage);
  }, [stage, hydrated]);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const setLanguage = useCallback((language: Language) => {
    setProfile((prev) => ({ ...prev, language }));
  }, []);

  const setActiveBoard = useCallback((activeBoard: Board) => {
    setProfile((prev) => ({ ...prev, activeBoard }));
  }, []);

  const loginAs = useCallback(
    (
      name: string,
      role: UserRole,
      boardSel: BoardSelection = 'BOTH',
      cls: ClassLevel = 10,
      stream: StreamType = 'General'
    ) => {
      setProfile((prev) => ({
        ...prev,
        name: name.trim() || prev.name,
        role,
        boardSelection: boardSel,
        activeBoard: boardSel === 'RBSE' ? 'RBSE' : 'CBSE',
        classLevel: cls,
        stream: cls >= 11 ? (stream === 'General' ? 'Science (PCM)' : stream) : 'General'
      }));
      if (role === 'student') setStage('board_class');
      else setStage('ready');
      setActiveTab('home');
    },
    []
  );

  const awardXP = useCallback((points: number, studyMinutes = 0) => {
    setProfile((prev) => {
      const nextWeekly = [...prev.weeklyMinutes];
      nextWeekly[4] = (nextWeekly[4] ?? 270) + studyMinutes;
      return {
        ...prev,
        xp: prev.xp + points,
        studyMinutesToday: prev.studyMinutesToday + studyMinutes,
        weeklyMinutes: nextWeekly
      };
    });
  }, []);

  const markChapterDone = useCallback((chapterId: string) => {
    setProfile((prev) => {
      if (prev.completedChapters.includes(chapterId)) return prev;
      return {
        ...prev,
        completedChapters: [...prev.completedChapters, chapterId],
        xp: prev.xp + 50,
        lastChapterId: chapterId
      };
    });
  }, []);

  const markExperimentDone = useCallback((expId: string) => {
    setProfile((prev) => {
      if (prev.completedExperiments.includes(expId)) return prev;
      return {
        ...prev,
        completedExperiments: [...prev.completedExperiments, expId],
        xp: prev.xp + 75
      };
    });
  }, []);

  const toggleOfflineChapter = useCallback((id: string) => {
    setOfflineChapterIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      idbSet('offlineChapters_v2', next);
      return next;
    });
  }, []);

  const addObservation = useCallback((row: ObservationRow) => {
    setObservations((prev) => {
      const next = [row, ...prev].slice(0, 60);
      idbSet('observations_v2', next);
      return next;
    });
  }, []);

  const addCustomChapter = useCallback((ch: ChapterMaterial) => {
    setChapters((prev) => {
      const next = [...prev, ch];
      const customOnly = next.filter(
        (c) => !INITIAL_CHAPTERS.some((ic) => ic.id === c.id) && !CBSE9_IDS.has(c.id)
      );
      idbSet('customChapters_v2', customOnly);
      return next;
    });
  }, []);

  const togglePublishChapter = useCallback((id: string) => {
    setChapters((prev) => prev.map((c) => (c.id === id ? { ...c, published: !c.published } : c)));
  }, []);

  const addCustomExperiment = useCallback((exp: VirtualLabExperiment) => {
    setExperiments((prev) => {
      const next = [...prev, exp];
      const customOnly = next.filter((e) => !VIRTUAL_LAB_EXPERIMENTS.some((ie) => ie.id === e.id));
      idbSet('customExperiments_v2', customOnly);
      return next;
    });
  }, []);

  const addCustomPaper = useCallback((p: ExamPaper) => {
    setPapers((prev) => {
      const next = [p, ...prev];
      const customOnly = next.filter((x) => !EXAM_PAPERS.some((ep) => ep.id === x.id));
      idbSet('customPapers_v2', customOnly);
      return next;
    });
  }, []);

  const addAssignment = useCallback((a: AssignmentItem) => {
    setAssignments((prev) => {
      const next = [a, ...prev];
      idbSet('assignments_v2', next);
      return next;
    });
  }, []);

  const updateFriendStatus = useCallback((id: string, status: FriendItem['status']) => {
    setFriends((prev) => prev.map((f) => (f.id === id ? { ...f, status } : f)));
  }, []);

  return (
    <AppContext.Provider
      value={{
        stage,
        setStage,
        activeTab,
        setActiveTab,
        showLearningPlan,
        setShowLearningPlan,
        showAITutor,
        setShowAITutor,
        showCompetitions,
        setShowCompetitions,
        examPresetType,
        setExamPresetType,
        learnPresetDaily10,
        setLearnPresetDaily10,
        profile,
        updateProfile,
        setLanguage,
        setActiveBoard,
        loginAs,
        awardXP,
        markChapterDone,
        markExperimentDone,
        chapters,
        addCustomChapter,
        togglePublishChapter,
        experiments,
        addCustomExperiment,
        papers,
        addCustomPaper,
        offlineChapterIds,
        toggleOfflineChapter,
        observations,
        addObservation,
        assignments,
        addAssignment,
        friends,
        updateFriendStatus,
        selectedChapterId,
        setSelectedChapterId,
        selectedExperimentId,
        setSelectedExperimentId,
        isOnline
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

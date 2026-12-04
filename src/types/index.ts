export type Board = 'RBSE' | 'CBSE';
export type BoardSelection = 'RBSE' | 'CBSE' | 'BOTH';
export type ClassLevel = 8 | 9 | 10 | 11 | 12;
export type StreamType = 'General' | 'Science (PCM)' | 'Science (PCB)' | 'Commerce' | 'Humanities';
export type Language = 'en' | 'hi';
export type UserRole = 'student' | 'teacher' | 'admin';
export type MainTab = 'home' | 'learn' | 'lab' | 'exams' | 'profile';
export type SimQuality = 'high' | 'balanced' | 'performance';
export type IntegrationType = 'official_external' | 'official_embedded' | 'original_interactive';
export type ContentStatus = 'complete' | 'incomplete' | 'pending';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface BilingualList {
  en: string[];
  hi: string[];
}

export interface ChapterMCQ {
  id: string;
  question: BilingualText;
  options: BilingualList;
  correctIndex: number;
  explanation: BilingualText;
}

export interface ChapterQA {
  q: BilingualText;
  a: BilingualText;
  marks: number;
  kind: 'short' | 'long';
}

export interface ChapterTable {
  title: BilingualText;
  headers: BilingualList;
  rows: { en: string[]; hi: string[] }[];
}

export interface ChapterMaterial {
  id: string;
  board: Board;
  classLevel: ClassLevel;
  stream: StreamType;
  subjectId: string;
  chapterNumber: number;
  title: BilingualText;
  contentStatus: ContentStatus;
  published: boolean;
  academicSession: string;
  sourceId: string;
  linkedLabId?: string;
  estimatedMinutes: number;
  videoDuration: string;
  videoSummary: BilingualText;
  /** 1 & 2. Complete detailed chapter notes with topics & subtopics */
  completeNotes: BilingualText;
  /** 3. Definitions and important terminology */
  definitions: { term: BilingualText; meaning: BilingualText }[];
  /** 4. Important concepts and principles */
  importantPoints: BilingualList;
  /** 5. All relevant formulas and derivations */
  formulas: { name: BilingualText; expression: string; derivation: BilingualText }[];
  /** 6. Solved numerical examples */
  examples: { title: BilingualText; problem: BilingualText; solution: BilingualText }[];
  /** 7. Diagrams, labelled illustrations and tables */
  diagramSpec: {
    title: BilingualText;
    caption: BilingualText;
    svgType: 'circuit' | 'cell' | 'optics' | 'equation' | 'atom' | 'triangle';
  };
  comparisonTable?: ChapterTable;
  /** 8 & 9. Important Q&A + Short & Long answer questions */
  importantQA: ChapterQA[];
  /** 10. MCQs and practice exercises */
  mcqs: ChapterMCQ[];
  practiceQuestions: BilingualList;
  /** 11. Chapter summary & quick revision (Short Notes) */
  shortNotes: BilingualList;
  quickRevision: BilingualList;
}

export interface SubjectInfo {
  id: string;
  name: BilingualText;
  board: Board;
  classes: ClassLevel[];
  streams: StreamType[];
  accent: 'purple' | 'pink' | 'yellow' | 'grey';
  totalSyllabusChapters: number;
}

export interface SyllabusChapterStub {
  id: string;
  board: Board;
  classLevel: ClassLevel;
  stream: StreamType;
  subjectId: string;
  chapterNumber: number;
  title: BilingualText;
  sourceId: string;
  linkedLabId?: string;
}

export type LabCategory = 'Physics' | 'Chemistry' | 'Biology' | 'Mathematics' | 'Earth & Environment';

export type SimEngineId =
  | 'ohms_law'
  | 'circuit_builder'
  | 'projectile_motion'
  | 'refraction_optics'
  | 'pendulum_shm'
  | 'ph_scale'
  | 'states_of_matter'
  | 'equation_balancer'
  | 'cell_explorer'
  | 'quadratic_grapher'
  | 'water_cycle';

export interface VirtualLabExperiment {
  id: string;
  engineId: SimEngineId;
  name: BilingualText;
  category: LabCategory;
  boards: Board[];
  classes: ClassLevel[];
  chapterRef: BilingualText;
  integrationType: IntegrationType;
  source: string;
  license: string;
  attribution: string;
  externalUrl?: string;
  phetRepoName?: string;
  mobileSupported: boolean;
  offlineCapable: boolean;
  learningObjective: BilingualText;
  requiredConcepts: BilingualList;
  instructions: BilingualList;
  principle: BilingualText;
  conclusion: BilingualText;
  quiz: ChapterMCQ[];
}

export interface OfficialSourceRecord {
  id: string;
  name: string;
  url: string;
  publisher: string;
  boardsCovered: Board[];
  classesCovered: ClassLevel[];
  languages: string[];
  academicSession: string;
  license: string;
  redistributionAllowed: boolean;
  integrationRule: string;
  verificationStatus: 'Verified Terms' | 'Official Portal Link Only';
}

export interface PhETRepoRecord {
  repo: string;
  url: string;
  kind: 'Simulation' | 'Infrastructure / Library' | 'Archived / Legacy';
  license: string;
  html5Ready: boolean;
  mobileSuitable: boolean;
  dependencies: string;
  classes: string;
  subject: string;
  integrationDecision: string;
  linkedExperimentId?: string;
}

export interface ObservationRow {
  id: string;
  experimentId: string;
  timestamp: string;
  parameters: Record<string, string | number>;
  measuredOutput: string;
  note: string;
}

export type ExamType =
  | 'Previous Year Board'
  | 'Official Sample Paper'
  | 'Model Paper'
  | 'Half-Yearly'
  | 'Quarterly'
  | 'Pre-Board'
  | 'School Exam'
  | 'Practice Paper'
  | 'Question Bank';

export type PaperProvenance = 'official_external' | 'original_practice' | 'ai_generated';

export interface ExamPaper {
  id: string;
  title: BilingualText;
  board: Board;
  classLevel: ClassLevel;
  subjectId: string;
  subjectName: BilingualText;
  year: number;
  academicSession: string;
  examType: ExamType;
  provenance: PaperProvenance;
  languageAvailable: 'Bilingual' | 'English' | 'Hindi';
  officialPortalUrl?: string;
  sourceLabel: string;
  verifiedKey: boolean;
  durationMinutes: number;
  maxMarks: number;
  questions: {
    id: string;
    section: string;
    marks: number;
    question: BilingualText;
    options?: BilingualList;
    correctIndex?: number;
    solution: BilingualText;
    topic: string;
  }[];
}

export interface AssignmentItem {
  id: string;
  title: string;
  board: Board;
  classLevel: ClassLevel;
  subjectName: string;
  dueDate: string;
  type: 'Notes' | 'Quiz' | 'Virtual Lab' | 'Worksheet';
  experimentId?: string;
  completedCount: number;
  totalStudents: number;
}

export interface FriendItem {
  id: string;
  name: string;
  xp: number;
  level: number;
  streak: number;
  board: Board;
  classLevel: ClassLevel;
  status: 'friend' | 'pending' | 'blocked';
}

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  boardSelection: BoardSelection;
  activeBoard: Board;
  classLevel: ClassLevel;
  stream: StreamType;
  language: Language;
  xp: number;
  streak: number;
  studyMinutesToday: number;
  weeklyMinutes: number[];
  completedChapters: string[];
  completedExperiments: string[];
  dailyQuizScore: number | null;
  qualityMode: SimQuality;
  aiApiKey?: string;
  lastChapterId?: string;
  privacyFriendsOnly: boolean;
}

import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { SYLLABUS_CATALOG_STUBS, SUBJECTS, getSubjectsFor } from './syllabusIndex';
import { Board, ChapterMaterial, ClassLevel, ContentStatus, StreamType, SyllabusChapterStub } from '../types';

export const INITIAL_CHAPTERS: ChapterMaterial[] = [...CHAPTERS_PART_1, ...CHAPTERS_PART_2];

export { SUBJECTS, SYLLABUS_CATALOG_STUBS, getSubjectsFor };

export interface UnifiedChapterEntry {
  id: string;
  board: Board;
  classLevel: ClassLevel;
  stream: StreamType;
  subjectId: string;
  chapterNumber: number;
  title: { en: string; hi: string };
  status: ContentStatus;
  sourceId: string;
  linkedLabId?: string;
  material?: ChapterMaterial;
}

/**
 * Merges verified complete chapters with pending syllabus entries so no chapter ever
 * pretends to be complete unless full 12-section bilingual material exists.
 */
export function getUnifiedSyllabusEntries(
  chapters: ChapterMaterial[],
  board: Board,
  classLevel: ClassLevel,
  stream: StreamType,
  subjectId?: string | null
): UnifiedChapterEntry[] {
  const effectiveStream: StreamType = classLevel <= 10 ? 'General' : stream === 'General' ? 'Science (PCM)' : stream;
  const completedMap = new Map<string, ChapterMaterial>();
  chapters.forEach((c) => completedMap.set(c.id, c));

  const stubIds = new Set(SYLLABUS_CATALOG_STUBS.map((s) => s.id));
  const combined: UnifiedChapterEntry[] = [];

  SYLLABUS_CATALOG_STUBS.forEach((stub: SyllabusChapterStub) => {
    if (stub.board !== board || stub.classLevel !== classLevel) return;
    if (classLevel >= 11 && stub.stream !== effectiveStream) return;
    if (subjectId && stub.subjectId !== subjectId) return;

    const mat = completedMap.get(stub.id);
    if (mat && mat.published) {
      combined.push({
        id: mat.id,
        board: mat.board,
        classLevel: mat.classLevel,
        stream: mat.stream,
        subjectId: mat.subjectId,
        chapterNumber: mat.chapterNumber,
        title: mat.title,
        status: mat.contentStatus,
        sourceId: mat.sourceId,
        linkedLabId: mat.linkedLabId,
        material: mat
      });
    } else {
      combined.push({
        id: stub.id,
        board: stub.board,
        classLevel: stub.classLevel,
        stream: stub.stream,
        subjectId: stub.subjectId,
        chapterNumber: stub.chapterNumber,
        title: stub.title,
        status: 'pending',
        sourceId: stub.sourceId,
        linkedLabId: stub.linkedLabId
      });
    }
  });

  // Include any custom/extra chapters added via Admin CMS or not listed in stubs
  chapters.forEach((c) => {
    if (stubIds.has(c.id)) return;
    if (!c.published) return;
    if (c.board !== board || c.classLevel !== classLevel) return;
    if (classLevel >= 11 && c.stream !== effectiveStream) return;
    if (subjectId && c.subjectId !== subjectId) return;

    combined.push({
      id: c.id,
      board: c.board,
      classLevel: c.classLevel,
      stream: c.stream,
      subjectId: c.subjectId,
      chapterNumber: c.chapterNumber,
      title: c.title,
      status: c.contentStatus,
      sourceId: c.sourceId,
      linkedLabId: c.linkedLabId,
      material: c
    });
  });

  return combined.sort((a, b) => a.chapterNumber - b.chapterNumber);
}

export function getCompletenessStats(chapters: ChapterMaterial[]) {
  const matMap = new Map(chapters.map((c) => [c.id, c]));
  const rows: {
    board: Board;
    classLevel: ClassLevel;
    subjectName: string;
    totalSyllabus: number;
    complete: number;
    incomplete: number;
    pending: number;
  }[] = [];

  SUBJECTS.forEach((subj) => {
    subj.classes.forEach((cls) => {
      const matchingStubs = SYLLABUS_CATALOG_STUBS.filter(
        (st) => st.board === subj.board && st.classLevel === cls && st.subjectId === subj.id
      );
      const customChapters = chapters.filter(
        (c) =>
          c.board === subj.board &&
          c.classLevel === cls &&
          c.subjectId === subj.id &&
          !matchingStubs.some((s) => s.id === c.id)
      );

      let complete = 0;
      let incomplete = 0;
      let pending = 0;

      matchingStubs.forEach((st) => {
        const m = matMap.get(st.id);
        if (!m) pending++;
        else if (m.contentStatus === 'complete' && m.published) complete++;
        else incomplete++;
      });

      customChapters.forEach((c) => {
        if (c.contentStatus === 'complete' && c.published) complete++;
        else if (c.contentStatus === 'incomplete') incomplete++;
        else pending++;
      });

      const totalSyllabus = Math.max(subj.totalSyllabusChapters, matchingStubs.length);
      const remainingUnindexed = Math.max(0, totalSyllabus - (complete + incomplete + pending));
      pending += remainingUnindexed;

      rows.push({
        board: subj.board,
        classLevel: cls,
        subjectName: subj.name.en,
        totalSyllabus,
        complete,
        incomplete,
        pending
      });
    });
  });

  return rows;
}

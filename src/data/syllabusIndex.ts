import { Board, ClassLevel, StreamType, SubjectInfo, SyllabusChapterStub } from '../types';
import { CBSE9_STUBS } from './cbse9Stubs';

export const SUBJECTS: SubjectInfo[] = [
  // ================= CBSE (Classes 8-10 General) =================
  { id: 'cbse-8-10-sci', name: { en: 'Science', hi: 'विज्ञान' }, board: 'CBSE', classes: [8, 9, 10], streams: ['General'], accent: 'purple', totalSyllabusChapters: 13 },
  { id: 'cbse-8-10-math', name: { en: 'Mathematics', hi: 'गणित' }, board: 'CBSE', classes: [8, 9, 10], streams: ['General'], accent: 'yellow', totalSyllabusChapters: 14 },
  { id: 'cbse-8-10-sst', name: { en: 'Social Science', hi: 'सामाजिक विज्ञान' }, board: 'CBSE', classes: [8, 9, 10], streams: ['General'], accent: 'pink', totalSyllabusChapters: 12 },
  { id: 'cbse-8-12-eng', name: { en: 'English', hi: 'अंग्रेज़ी' }, board: 'CBSE', classes: [8, 9, 10, 11, 12], streams: ['General', 'Science (PCM)', 'Science (PCB)', 'Commerce', 'Humanities'], accent: 'grey', totalSyllabusChapters: 10 },
  { id: 'cbse-8-10-hin', name: { en: 'Hindi', hi: 'हिंदी' }, board: 'CBSE', classes: [8, 9, 10], streams: ['General'], accent: 'grey', totalSyllabusChapters: 16 },

  // ================= CBSE (Classes 11-12 Streams) =================
  { id: 'cbse-11-12-phy', name: { en: 'Physics', hi: 'भौतिक विज्ञान' }, board: 'CBSE', classes: [11, 12], streams: ['Science (PCM)', 'Science (PCB)'], accent: 'purple', totalSyllabusChapters: 14 },
  { id: 'cbse-11-12-chem', name: { en: 'Chemistry', hi: 'रसायन विज्ञान' }, board: 'CBSE', classes: [11, 12], streams: ['Science (PCM)', 'Science (PCB)'], accent: 'yellow', totalSyllabusChapters: 10 },
  { id: 'cbse-11-12-math', name: { en: 'Mathematics', hi: 'गणित' }, board: 'CBSE', classes: [11, 12], streams: ['Science (PCM)', 'Commerce'], accent: 'yellow', totalSyllabusChapters: 13 },
  { id: 'cbse-11-12-bio', name: { en: 'Biology', hi: 'जीव विज्ञान' }, board: 'CBSE', classes: [11, 12], streams: ['Science (PCB)'], accent: 'pink', totalSyllabusChapters: 13 },
  { id: 'cbse-11-12-acc', name: { en: 'Accountancy', hi: 'लेखाशास्त्र' }, board: 'CBSE', classes: [11, 12], streams: ['Commerce'], accent: 'purple', totalSyllabusChapters: 10 },
  { id: 'cbse-11-12-bst', name: { en: 'Business Studies', hi: 'व्यवसाय अध्ययन' }, board: 'CBSE', classes: [11, 12], streams: ['Commerce'], accent: 'pink', totalSyllabusChapters: 11 },
  { id: 'cbse-11-12-eco', name: { en: 'Economics', hi: 'अर्थशास्त्र' }, board: 'CBSE', classes: [11, 12], streams: ['Commerce', 'Humanities'], accent: 'yellow', totalSyllabusChapters: 10 },
  { id: 'cbse-11-12-his', name: { en: 'History', hi: 'इतिहास' }, board: 'CBSE', classes: [11, 12], streams: ['Humanities'], accent: 'pink', totalSyllabusChapters: 12 },
  { id: 'cbse-11-12-pol', name: { en: 'Political Science', hi: 'राजनीति विज्ञान' }, board: 'CBSE', classes: [11, 12], streams: ['Humanities'], accent: 'purple', totalSyllabusChapters: 10 },

  // ================= RBSE (Classes 8-10 General — Strictly Separate) =================
  { id: 'rbse-8-10-sci', name: { en: 'RBSE Science', hi: 'आरबीएसई विज्ञान' }, board: 'RBSE', classes: [8, 9, 10], streams: ['General'], accent: 'purple', totalSyllabusChapters: 13 },
  { id: 'rbse-8-10-math', name: { en: 'RBSE Mathematics', hi: 'आरबीएसई गणित' }, board: 'RBSE', classes: [8, 9, 10], streams: ['General'], accent: 'yellow', totalSyllabusChapters: 14 },
  { id: 'rbse-8-10-sst', name: { en: 'RBSE Social Science', hi: 'आरबीएसई सामाजिक विज्ञान' }, board: 'RBSE', classes: [8, 9, 10], streams: ['General'], accent: 'pink', totalSyllabusChapters: 14 },
  { id: 'rbse-8-12-hin', name: { en: 'RBSE Hindi', hi: 'आरबीएसई हिंदी' }, board: 'RBSE', classes: [8, 9, 10, 11, 12], streams: ['General', 'Science (PCM)', 'Science (PCB)', 'Commerce', 'Humanities'], accent: 'grey', totalSyllabusChapters: 12 },

  // ================= RBSE (Classes 11-12 Streams — Strictly Separate) =================
  { id: 'rbse-11-12-phy', name: { en: 'RBSE Physics', hi: 'आरबीएसई भौतिक विज्ञान' }, board: 'RBSE', classes: [11, 12], streams: ['Science (PCM)', 'Science (PCB)'], accent: 'purple', totalSyllabusChapters: 14 },
  { id: 'rbse-11-12-chem', name: { en: 'RBSE Chemistry', hi: 'आरबीएसई रसायन विज्ञान' }, board: 'RBSE', classes: [11, 12], streams: ['Science (PCM)', 'Science (PCB)'], accent: 'yellow', totalSyllabusChapters: 10 },
  { id: 'rbse-11-12-math', name: { en: 'RBSE Mathematics', hi: 'आरबीएसई गणित' }, board: 'RBSE', classes: [11, 12], streams: ['Science (PCM)', 'Commerce'], accent: 'yellow', totalSyllabusChapters: 13 },
  { id: 'rbse-11-12-bio', name: { en: 'RBSE Biology', hi: 'आरबीएसई जीव विज्ञान' }, board: 'RBSE', classes: [11, 12], streams: ['Science (PCB)'], accent: 'pink', totalSyllabusChapters: 13 },
  { id: 'rbse-11-12-acc', name: { en: 'RBSE Accountancy', hi: 'आरबीएसई लेखाशास्त्र' }, board: 'RBSE', classes: [11, 12], streams: ['Commerce'], accent: 'purple', totalSyllabusChapters: 10 },
  { id: 'rbse-11-12-eco', name: { en: 'RBSE Economics', hi: 'आरबीएसई अर्थशास्त्र' }, board: 'RBSE', classes: [11, 12], streams: ['Commerce', 'Humanities'], accent: 'yellow', totalSyllabusChapters: 10 },
  { id: 'rbse-11-12-his', name: { en: 'RBSE History', hi: 'आरबीएसई इतिहास' }, board: 'RBSE', classes: [11, 12], streams: ['Humanities'], accent: 'pink', totalSyllabusChapters: 12 }
];

/**
 * Syllabus chapter catalog (chapters without full 12-section material show honestly as "Content Pending")
 */
export const SYLLABUS_CATALOG_STUBS: SyllabusChapterStub[] = [
  // Class 8 CBSE
  { id: 'cbse-8-sci-ch1', board: 'CBSE', classLevel: 8, stream: 'General', subjectId: 'cbse-8-10-sci', chapterNumber: 1, title: { en: 'Crop Production and Management', hi: 'फसल उत्पादन एवं प्रबंध' }, sourceId: 'src-ncert' },
  { id: 'cbse-8-sci-ch2', board: 'CBSE', classLevel: 8, stream: 'General', subjectId: 'cbse-8-10-sci', chapterNumber: 2, title: { en: 'Microorganisms: Friend and Foe', hi: 'सूक्ष्मजीव: मित्र एवं शत्रु' }, sourceId: 'src-ncert' },
  { id: 'cbse-8-sci-ch11', board: 'CBSE', classLevel: 8, stream: 'General', subjectId: 'cbse-8-10-sci', chapterNumber: 11, title: { en: 'Chemical Effects of Electric Current', hi: 'विद्युत धारा के रासायनिक प्रभाव' }, sourceId: 'src-ncert', linkedLabId: 'lab-circuit-builder' },
  { id: 'cbse-8-math-ch1', board: 'CBSE', classLevel: 8, stream: 'General', subjectId: 'cbse-8-10-math', chapterNumber: 1, title: { en: 'Rational Numbers', hi: 'परिमेय संख्याएँ' }, sourceId: 'src-ncert' },
  { id: 'cbse-8-math-ch2', board: 'CBSE', classLevel: 8, stream: 'General', subjectId: 'cbse-8-10-math', chapterNumber: 2, title: { en: 'Linear Equations in One Variable', hi: 'एक चर वाले रैखिक समीकरण' }, sourceId: 'src-ncert' },

  // Class 8 RBSE
  { id: 'rbse-8-sci-ch1', board: 'RBSE', classLevel: 8, stream: 'General', subjectId: 'rbse-8-10-sci', chapterNumber: 1, title: { en: 'Crop Production and Management', hi: 'फसल उत्पादन एवं प्रबंध' }, sourceId: 'src-rbse' },
  { id: 'rbse-8-math-ch1', board: 'RBSE', classLevel: 8, stream: 'General', subjectId: 'rbse-8-10-math', chapterNumber: 1, title: { en: 'Rational Numbers', hi: 'परिमेय संख्याएँ' }, sourceId: 'src-rbse' },

  // Class 9 CBSE (77 full verified chapters from SmartLearning_Content) & RBSE
  ...CBSE9_STUBS,
  { id: 'rbse-9-sci-ch8', board: 'RBSE', classLevel: 9, stream: 'General', subjectId: 'rbse-8-10-sci', chapterNumber: 8, title: { en: 'Motion', hi: 'गति' }, sourceId: 'src-rbse' },
  { id: 'rbse-9-math-ch2', board: 'RBSE', classLevel: 9, stream: 'General', subjectId: 'rbse-8-10-math', chapterNumber: 2, title: { en: 'Polynomials', hi: 'बहुपद' }, sourceId: 'src-rbse' },

  // Class 10 CBSE & RBSE
  { id: 'cbse-10-sci-ch1', board: 'CBSE', classLevel: 10, stream: 'General', subjectId: 'cbse-8-10-sci', chapterNumber: 1, title: { en: 'Chemical Reactions and Equations', hi: 'रासायनिक अभिक्रियाएँ एवं समीकरण' }, sourceId: 'src-cbse-acad', linkedLabId: 'lab-equation-balancer' },
  { id: 'cbse-10-sci-ch2', board: 'CBSE', classLevel: 10, stream: 'General', subjectId: 'cbse-8-10-sci', chapterNumber: 2, title: { en: 'Acids, Bases and Salts', hi: 'अम्ल, क्षारक एवं लवण' }, sourceId: 'src-cbse-acad', linkedLabId: 'lab-ph-scale' },
  { id: 'cbse-10-sci-ch9', board: 'CBSE', classLevel: 10, stream: 'General', subjectId: 'cbse-8-10-sci', chapterNumber: 9, title: { en: 'Light: Reflection and Refraction', hi: 'प्रकाश: परावर्तन तथा अपवर्तन' }, sourceId: 'src-cbse-acad', linkedLabId: 'lab-optics' },
  { id: 'rbse-10-sci-ch1', board: 'RBSE', classLevel: 10, stream: 'General', subjectId: 'rbse-8-10-sci', chapterNumber: 1, title: { en: 'Chemical Reactions and Equations', hi: 'रासायनिक अभिक्रियाएँ एवं समीकरण' }, sourceId: 'src-rbse', linkedLabId: 'lab-equation-balancer' },
  { id: 'rbse-10-sci-ch11', board: 'RBSE', classLevel: 10, stream: 'General', subjectId: 'rbse-8-10-sci', chapterNumber: 11, title: { en: 'Electricity', hi: 'विद्युत' }, sourceId: 'src-rbse', linkedLabId: 'lab-ohms-law' },
  { id: 'rbse-10-math-ch8', board: 'RBSE', classLevel: 10, stream: 'General', subjectId: 'rbse-8-10-math', chapterNumber: 8, title: { en: 'Introduction to Trigonometry', hi: 'त्रिकोणमिति का परिचय' }, sourceId: 'src-rbse' },

  // Class 11 Streams (CBSE & RBSE)
  { id: 'cbse-11-phy-ch3', board: 'CBSE', classLevel: 11, stream: 'Science (PCM)', subjectId: 'cbse-11-12-phy', chapterNumber: 3, title: { en: 'Motion in a Plane (Projectile Motion)', hi: 'समतल में गति (प्रक्षेप्य गति)' }, sourceId: 'src-cbse-acad', linkedLabId: 'lab-projectile' },
  { id: 'cbse-11-chem-ch1', board: 'CBSE', classLevel: 11, stream: 'Science (PCM)', subjectId: 'cbse-11-12-chem', chapterNumber: 1, title: { en: 'Some Basic Concepts of Chemistry', hi: 'रसायन विज्ञान की कुछ मूल अवधारणाएँ' }, sourceId: 'src-cbse-acad' },
  { id: 'cbse-11-acc-ch1', board: 'CBSE', classLevel: 11, stream: 'Commerce', subjectId: 'cbse-11-12-acc', chapterNumber: 1, title: { en: 'Introduction to Accounting', hi: 'लेखांकन का परिचय' }, sourceId: 'src-cbse-acad' },
  { id: 'cbse-11-his-ch1', board: 'CBSE', classLevel: 11, stream: 'Humanities', subjectId: 'cbse-11-12-his', chapterNumber: 1, title: { en: 'Writing and City Life', hi: 'लेखन कला और शहरी जीवन' }, sourceId: 'src-cbse-acad' },
  { id: 'rbse-11-phy-ch3', board: 'RBSE', classLevel: 11, stream: 'Science (PCM)', subjectId: 'rbse-11-12-phy', chapterNumber: 3, title: { en: 'Motion in a Plane', hi: 'समतल में गति' }, sourceId: 'src-rbse', linkedLabId: 'lab-projectile' },
  { id: 'rbse-11-acc-ch1', board: 'RBSE', classLevel: 11, stream: 'Commerce', subjectId: 'rbse-11-12-acc', chapterNumber: 1, title: { en: 'Introduction to Accounting', hi: 'लेखांकन का परिचय' }, sourceId: 'src-rbse' },

  // Class 12 Streams (CBSE & RBSE)
  { id: 'cbse-12-phy-ch1', board: 'CBSE', classLevel: 12, stream: 'Science (PCM)', subjectId: 'cbse-11-12-phy', chapterNumber: 1, title: { en: 'Electric Charges and Fields', hi: 'वैद्युत आवेश तथा क्षेत्र' }, sourceId: 'src-cbse-acad' },
  { id: 'cbse-12-phy-ch3', board: 'CBSE', classLevel: 12, stream: 'Science (PCM)', subjectId: 'cbse-11-12-phy', chapterNumber: 3, title: { en: 'Current Electricity', hi: 'विद्युत धारा' }, sourceId: 'src-cbse-acad', linkedLabId: 'lab-ohms-law' },
  { id: 'cbse-12-bio-ch5', board: 'CBSE', classLevel: 12, stream: 'Science (PCB)', subjectId: 'cbse-11-12-bio', chapterNumber: 5, title: { en: 'Molecular Basis of Inheritance', hi: 'वंशागति का आणविक आधार' }, sourceId: 'src-cbse-acad' },
  { id: 'cbse-12-acc-ch1', board: 'CBSE', classLevel: 12, stream: 'Commerce', subjectId: 'cbse-11-12-acc', chapterNumber: 1, title: { en: 'Accounting for Partnership Firms', hi: 'साझेदारी फर्मों का लेखांकन' }, sourceId: 'src-cbse-acad' },
  { id: 'cbse-12-pol-ch1', board: 'CBSE', classLevel: 12, stream: 'Humanities', subjectId: 'cbse-11-12-pol', chapterNumber: 1, title: { en: 'The End of Bipolarity', hi: 'दो ध्रुवीयता का अंत' }, sourceId: 'src-cbse-acad' },
  { id: 'rbse-12-phy-ch3', board: 'RBSE', classLevel: 12, stream: 'Science (PCM)', subjectId: 'rbse-11-12-phy', chapterNumber: 3, title: { en: 'Current Electricity', hi: 'विद्युत धारा' }, sourceId: 'src-rbse', linkedLabId: 'lab-ohms-law' },
  { id: 'rbse-12-bio-ch5', board: 'RBSE', classLevel: 12, stream: 'Science (PCB)', subjectId: 'rbse-11-12-bio', chapterNumber: 5, title: { en: 'Molecular Basis of Inheritance', hi: 'वंशागति का आणविक आधार' }, sourceId: 'src-rbse' },
  { id: 'rbse-12-his-ch1', board: 'RBSE', classLevel: 12, stream: 'Humanities', subjectId: 'rbse-11-12-his', chapterNumber: 1, title: { en: 'Bricks, Beads and Bones (Harappan)', hi: 'ईंटें, मनके तथा अस्थियाँ (हड़प्पा)' }, sourceId: 'src-rbse' }
];

export function getSubjectsFor(board: Board, classLevel: ClassLevel, stream: StreamType = 'General'): SubjectInfo[] {
  const effectiveStream: StreamType = classLevel <= 10 ? 'General' : stream === 'General' ? 'Science (PCM)' : stream;
  return SUBJECTS.filter(
    (s) => s.board === board && s.classes.includes(classLevel) && s.streams.includes(effectiveStream)
  );
}

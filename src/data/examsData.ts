import { Board, ClassLevel, ExamPaper, FriendItem } from '../types';

export const EXAM_PAPERS: ExamPaper[] = [
  // Official CBSE Sample Paper Archive Reference + Practice Set
  {
    id: 'cbse-10-sci-sqp-2025',
    title: { en: 'CBSE Class 10 Science Official SQP Portal + Practice Set', hi: 'CBSE कक्षा 10 विज्ञान आधिकारिक सैंपल पेपर पोर्टल + अभ्यास सेट' },
    board: 'CBSE',
    classLevel: 10,
    subjectId: 'cbse-8-10-sci',
    subjectName: { en: 'Science', hi: 'विज्ञान' },
    year: 2025,
    academicSession: '2025-26',
    examType: 'Official Sample Paper',
    provenance: 'official_external',
    languageAvailable: 'Bilingual',
    officialPortalUrl: 'https://cbseacademic.nic.in/sqp_archive.html',
    sourceLabel: 'Official CBSE SQP Archive Link + Arya Practice Items',
    verifiedKey: true,
    durationMinutes: 180,
    maxMarks: 80,
    questions: [
      {
        id: 'sqp-1',
        section: 'Section A (MCQ)',
        marks: 1,
        topic: 'Electricity',
        question: {
          en: 'A wire of resistance R is cut into 5 equal parts connected in parallel. Equivalent resistance R′ satisfies R/R′ =',
          hi: 'R प्रतिरोध के एक तार को 5 बराबर भागों में काटकर समानांतर क्रम में जोड़ा गया है। R/R′ का मान होगा:'
        },
        options: { en: ['1/25', '1/5', '5', '25'], hi: ['1/25', '1/5', '5', '25'] },
        correctIndex: 3,
        solution: {
          en: 'Each part has R/5. Five in parallel give R′ = (R/5)/5 = R/25, hence R/R′ = 25.',
          hi: 'प्रत्येक भाग = R/5। पाँच समानांतर में जोड़ने पर R′ = R/25, अतः R/R′ = 25।'
        }
      },
      {
        id: 'sqp-2',
        section: 'Section A (MCQ)',
        marks: 1,
        topic: 'Acids & Bases',
        question: {
          en: 'Which gas is evolved when dilute HCl reacts with zinc granules?',
          hi: 'तनु HCl की जिंक के दानों से अभिक्रिया होने पर कौन-सी गैस निकलती है?'
        },
        options: { en: ['Oxygen', 'Hydrogen', 'Chlorine', 'Nitrogen'], hi: ['ऑक्सीजन', 'हाइड्रोजन', 'क्लोरीन', 'नाइट्रोजन'] },
        correctIndex: 1,
        solution: {
          en: 'Zn + 2HCl → ZnCl₂ + H₂↑ (burns with a pop sound).',
          hi: 'Zn + 2HCl → ZnCl₂ + H₂↑ (पॉप ध्वनि के साथ जलती है)।'
        }
      }
    ]
  },
  // Official RBSE Portal Reference
  {
    id: 'rbse-10-sci-pyq-2024',
    title: { en: 'RBSE Class 10 Science Official Portal + Practice Set', hi: 'RBSE कक्षा 10 विज्ञान आधिकारिक पोर्टल + अभ्यास सेट' },
    board: 'RBSE',
    classLevel: 10,
    subjectId: 'rbse-8-10-sci',
    subjectName: { en: 'RBSE Science', hi: 'आरबीएसई विज्ञान' },
    year: 2024,
    academicSession: '2024-25',
    examType: 'Previous Year Board',
    provenance: 'official_external',
    languageAvailable: 'Bilingual',
    officialPortalUrl: 'https://rajeduboard.rajasthan.gov.in/',
    sourceLabel: 'RBSE Official Portal (Books/Old Papers/Model Questions)',
    verifiedKey: true,
    durationMinutes: 195,
    maxMarks: 80,
    questions: [
      {
        id: 'rq1',
        section: 'Section A (Objective)',
        marks: 1,
        topic: 'Light & Mirrors',
        question: {
          en: 'Focal length of a spherical mirror with radius of curvature 20 cm is:',
          hi: '20 सेमी वक्रता त्रिज्या वाले गोलीय दर्पण की फोकस दूरी होगी:'
        },
        options: { en: ['40 cm', '20 cm', '10 cm', '5 cm'], hi: ['40 सेमी', '20 सेमी', '10 सेमी', '5 सेमी'] },
        correctIndex: 2,
        solution: { en: 'f = R / 2 = 20 / 2 = 10 cm.', hi: 'f = R / 2 = 20 / 2 = 10 सेमी।' }
      },
      {
        id: 'rq2',
        section: 'Section A (Objective)',
        marks: 1,
        topic: 'Salts',
        question: {
          en: 'Which formula represents Plaster of Paris?',
          hi: 'प्लास्टर ऑफ पेरिस का रासायनिक सूत्र है:'
        },
        options: { en: ['CaSO₄·2H₂O', 'CaSO₄·½H₂O', 'CaCO₃', 'NaHCO₃'], hi: ['CaSO₄·2H₂O', 'CaSO₄·½H₂O', 'CaCO₃', 'NaHCO₃'] },
        correctIndex: 1,
        solution: {
          en: 'Calcium sulphate hemihydrate CaSO₄·½H₂O is Plaster of Paris.',
          hi: 'कैल्शियम सल्फेट हेमीहाइड्रेट (CaSO₄·½H₂O) प्लास्टर ऑफ पेरिस है।'
        }
      }
    ]
  },
  // Original Practice Papers (Pre-Board, Half-Yearly, Quarterly, Question Bank, Class 8 School Exam)
  {
    id: 'cbse-10-math-preboard-2025',
    title: { en: 'CBSE Class 10 Mathematics Pre-Board Practice Paper', hi: 'CBSE कक्षा 10 गणित प्री-बोर्ड अभ्यास पेपर' },
    board: 'CBSE',
    classLevel: 10,
    subjectId: 'cbse-8-10-math',
    subjectName: { en: 'Mathematics', hi: 'गणित' },
    year: 2025,
    academicSession: '2025-26',
    examType: 'Pre-Board',
    provenance: 'original_practice',
    languageAvailable: 'Bilingual',
    sourceLabel: 'Arya Learning Original Practice Paper (Verified Key)',
    verifiedKey: true,
    durationMinutes: 180,
    maxMarks: 80,
    questions: [
      {
        id: 'mq1',
        section: 'Section A',
        marks: 1,
        topic: 'Quadratic Equations',
        question: {
          en: 'If one root of x² + kx - 6 = 0 is 2, then value of k is:',
          hi: 'यदि x² + kx - 6 = 0 का एक मूल 2 है, तो k का मान है:'
        },
        options: { en: ['1', '-1', '2', '3'], hi: ['1', '-1', '2', '3'] },
        correctIndex: 0,
        solution: { en: '4 + 2k - 6 = 0 ⇒ 2k = 2 ⇒ k = 1.', hi: '4 + 2k - 6 = 0 ⇒ 2k = 2 ⇒ k = 1।' }
      }
    ]
  },
  {
    id: 'rbse-12-phy-halfyearly-2025',
    title: { en: 'RBSE Class 12 Physics Half-Yearly Practice Paper', hi: 'RBSE कक्षा 12 भौतिकी अर्द्धवार्षिक अभ्यास पेपर' },
    board: 'RBSE',
    classLevel: 12,
    subjectId: 'rbse-11-12-phy',
    subjectName: { en: 'RBSE Physics', hi: 'आरबीएसई भौतिक विज्ञान' },
    year: 2025,
    academicSession: '2025-26',
    examType: 'Half-Yearly',
    provenance: 'original_practice',
    languageAvailable: 'Bilingual',
    sourceLabel: 'Arya Learning Original Practice Paper (Verified Key)',
    verifiedKey: true,
    durationMinutes: 195,
    maxMarks: 56,
    questions: [
      {
        id: 'pq1',
        section: 'Section A',
        marks: 1,
        topic: 'Current Electricity',
        question: {
          en: 'Kirchhoff’s junction rule is a consequence of conservation of:',
          hi: 'किरखोफ का संधि नियम किसके संरक्षण का परिणाम है?'
        },
        options: { en: ['Mass', 'Momentum', 'Charge', 'Energy'], hi: ['द्रव्यमान', 'संवेग', 'आवेश', 'ऊर्जा'] },
        correctIndex: 2,
        solution: { en: 'At any junction, incoming current equals outgoing current (charge conservation).', hi: 'संधि पर आने वाली धारा जाने वाली धारा के बराबर होती है (आवेश संरक्षण)।' }
      }
    ]
  },
  {
    id: 'cbse-8-sci-school-2025',
    title: { en: 'CBSE Class 8 Science Quarterly School Practice Paper', hi: 'CBSE कक्षा 8 विज्ञान त्रैमासिक विद्यालय अभ्यास पेपर' },
    board: 'CBSE',
    classLevel: 8,
    subjectId: 'cbse-8-10-sci',
    subjectName: { en: 'Science', hi: 'विज्ञान' },
    year: 2025,
    academicSession: '2025-26',
    examType: 'Quarterly',
    provenance: 'original_practice',
    languageAvailable: 'Bilingual',
    sourceLabel: 'Arya Learning Original Practice Paper',
    verifiedKey: true,
    durationMinutes: 90,
    maxMarks: 40,
    questions: [
      {
        id: 'c8q1',
        section: 'Section A',
        marks: 1,
        topic: 'Cell Structure',
        question: {
          en: 'Which part of a plant cell performs photosynthesis?',
          hi: 'पादप कोशिका का कौन-सा भाग प्रकाश संश्लेषण करता है?'
        },
        options: { en: ['Nucleus', 'Chloroplast', 'Cell Wall', 'Vacuole'], hi: ['केंद्रक', 'हरितलवक', 'कोशिका भित्ति', 'रिक्तिका'] },
        correctIndex: 1,
        solution: { en: 'Chloroplasts contain chlorophyll pigment required for photosynthesis.', hi: 'हरितलवक में प्रकाश संश्लेषण हेतु क्लोरोफिल होता है।' }
      }
    ]
  },
  {
    id: 'rbse-10-math-qb-2025',
    title: { en: 'RBSE Class 10 Trigonometry Chapter Question Bank', hi: 'RBSE कक्षा 10 त्रिकोणमिति अध्याय प्रश्न बैंक' },
    board: 'RBSE',
    classLevel: 10,
    subjectId: 'rbse-8-10-math',
    subjectName: { en: 'RBSE Mathematics', hi: 'आरबीएसई गणित' },
    year: 2025,
    academicSession: '2025-26',
    examType: 'Question Bank',
    provenance: 'original_practice',
    languageAvailable: 'Bilingual',
    sourceLabel: 'Arya Learning Verified Question Bank',
    verifiedKey: true,
    durationMinutes: 60,
    maxMarks: 30,
    questions: [
      {
        id: 'qb1',
        section: 'Practice Bank',
        marks: 1,
        topic: 'Trigonometry',
        question: {
          en: 'Value of sin 30° + cos 60° is:',
          hi: 'sin 30° + cos 60° का मान है:'
        },
        options: { en: ['0', '1/2', '1', '2'], hi: ['0', '1/2', '1', '2'] },
        correctIndex: 2,
        solution: { en: '1/2 + 1/2 = 1.', hi: '1/2 + 1/2 = 1।' }
      }
    ]
  }
];

export const HISTORICAL_PATTERNS: Record<Board, { topic: string; freq: string; weightage: string }[]> = {
  CBSE: [
    { topic: 'Ohm’s Law & Circuit Numericals', freq: 'High Frequency', weightage: '5 Marks' },
    { topic: 'Lens Formula & Sign Convention', freq: 'High Frequency', weightage: '4 Marks' },
    { topic: 'Acids, Bases & pH Indicators', freq: 'High Frequency', weightage: '3 Marks' },
    { topic: 'Quadratic Word Problems', freq: 'High Frequency', weightage: '5 Marks' }
  ],
  RBSE: [
    { topic: 'RBSE Ray Diagrams (Concave Mirror)', freq: 'High Frequency', weightage: '4 Marks' },
    { topic: 'Plaster of Paris & Bleaching Powder', freq: 'High Frequency', weightage: '3 Marks' },
    { topic: 'Kirchhoff’s Laws & Wheatstone Bridge', freq: 'High Frequency', weightage: '4 Marks' },
    { topic: 'Trigonometric Identities Proofs', freq: 'High Frequency', weightage: '4 Marks' }
  ]
};

export function generateAIModelPaper(board: Board, classLevel: ClassLevel, subjectName: string): ExamPaper {
  const isRBSE = board === 'RBSE';
  return {
    id: `ai-gen-${board}-${classLevel}-${Date.now()}`,
    title: {
      en: `[AI Practice Paper] ${board} Class ${classLevel} ${subjectName}`,
      hi: `[AI अभ्यास पेपर] ${board} कक्षा ${classLevel} ${subjectName}`
    },
    board,
    classLevel,
    subjectId: 'ai-generated',
    subjectName: { en: subjectName, hi: subjectName },
    year: 2026,
    academicSession: '2025-26',
    examType: 'Practice Paper',
    provenance: 'ai_generated',
    languageAvailable: 'Bilingual',
    sourceLabel: 'AI-Generated Practice Paper (Not an Official Board Paper)',
    verifiedKey: true,
    durationMinutes: isRBSE ? 195 : 180,
    maxMarks: 80,
    questions: [
      {
        id: 'ai-q1',
        section: 'Section A',
        marks: 1,
        topic: isRBSE ? 'Optics' : 'Electricity',
        question: {
          en: isRBSE
            ? 'Which lens always forms a virtual, erect and diminished image regardless of object position?'
            : 'If length of a wire is doubled at constant volume, its resistance becomes:',
          hi: isRBSE
            ? 'कौन-सा लेंस बिंब की किसी भी स्थिति के लिए सदैव आभासी, सीधा व छोटा प्रतिबिंब बनाता है?'
            : 'यदि समान आयतन रखते हुए किसी तार की लंबाई दोगुनी कर दें, तो उसका प्रतिरोध हो जाएगा:'
        },
        options: isRBSE
          ? { en: ['Convex Lens', 'Concave Lens', 'Bifocal Lens', 'Cylindrical Lens'], hi: ['उत्तल लेंस', 'अवतल लेंस', 'द्विफोकसी लेंस', 'बेलनाकार लेंस'] }
          : { en: ['2 times', '4 times', 'Half', 'Unchanged'], hi: ['2 गुना', '4 गुना', 'आधा', 'अपरिवर्तित'] },
        correctIndex: 1,
        solution: {
          en: isRBSE
            ? 'Concave (diverging) lens always produces a virtual, erect, diminished image.'
            : 'When L doubles at constant volume, area A halves: R′ = ρ(2L)/(A/2) = 4R.',
          hi: isRBSE
            ? 'अवतल लेंस सदैव आभासी, सीधा तथा छोटा प्रतिबिंब बनाता है।'
            : 'आयतन नियत रहने पर L दोगुना करने से A आधा हो जाता है: R′ = 4R।'
        }
      },
      {
        id: 'ai-q2',
        section: 'Section B',
        marks: 3,
        topic: 'Ohm’s Law Numerical',
        question: {
          en: 'Calculate potential difference across a 10 Ω resistor carrying 0.5 A current.',
          hi: '10 Ω प्रतिरोधक से 0.5 A धारा प्रवाहित होने पर विभवांतर की गणना कीजिए।'
        },
        options: { en: ['5 V', '20 V', '0.05 V', '10.5 V'], hi: ['5 V', '20 V', '0.05 V', '10.5 V'] },
        correctIndex: 0,
        solution: {
          en: 'By Ohm’s Law: V = I × R = 0.5 A × 10 Ω = 5 V.',
          hi: 'ओम के नियम से: V = I × R = 0.5 × 10 = 5 V।'
        }
      }
    ]
  };
}

export const INITIAL_FRIENDS: FriendItem[] = [
  { id: 'f1', name: 'Aarav Sharma', xp: 2840, level: 12, streak: 14, board: 'RBSE', classLevel: 10, status: 'friend' },
  { id: 'f2', name: 'Ananya Verma', xp: 3120, level: 13, streak: 19, board: 'CBSE', classLevel: 10, status: 'friend' },
  { id: 'f3', name: 'Rohan Meena', xp: 2450, level: 10, streak: 9, board: 'RBSE', classLevel: 10, status: 'friend' },
  { id: 'f4', name: 'Priya Rathore', xp: 1980, level: 9, streak: 6, board: 'CBSE', classLevel: 10, status: 'pending' }
];

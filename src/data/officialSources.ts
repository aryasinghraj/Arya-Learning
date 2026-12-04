import { OfficialSourceRecord } from '../types';

export const OFFICIAL_SOURCES: OfficialSourceRecord[] = [
  {
    id: 'src-ncert',
    name: 'NCERT Official Textbooks Portal',
    url: 'https://ncert.nic.in/textbook.php',
    publisher: 'National Council of Educational Research and Training (NCERT)',
    boardsCovered: ['CBSE', 'RBSE'],
    classesCovered: [8, 9, 10, 11, 12],
    languages: ['English', 'Hindi', 'Urdu'],
    academicSession: '2025-26 / 2026-27',
    license: 'NCERT Copyright (Personal Reference Only; No Republication or Bundling)',
    redistributionAllowed: false,
    integrationRule: 'Link externally to official portal only; never copy or redistribute NCERT textbook PDFs.',
    verificationStatus: 'Official Portal Link Only'
  },
  {
    id: 'src-diksha',
    name: 'DIKSHA National Digital Infrastructure',
    url: 'https://diksha.gov.in/',
    publisher: 'Ministry of Education, Government of India / NCERT',
    boardsCovered: ['CBSE', 'RBSE'],
    classesCovered: [8, 9, 10, 11, 12],
    languages: ['English', 'Hindi'],
    academicSession: '2025-26 / 2026-27',
    license: 'OER: CC BY-NC-SA 4.0; Textbooks: CC BY-NC-ND 4.0',
    redistributionAllowed: false,
    integrationRule: 'OER items require non-commercial attribution & ShareAlike; textbook PDFs are NoDerivatives. Linked officially.',
    verificationStatus: 'Verified Terms'
  },
  {
    id: 'src-cbse-acad',
    name: 'CBSE Academic Curriculum & Circulars',
    url: 'https://cbseacademic.nic.in/',
    publisher: 'Central Board of Secondary Education (CBSE)',
    boardsCovered: ['CBSE'],
    classesCovered: [9, 10, 11, 12],
    languages: ['English', 'Hindi'],
    academicSession: '2025-26 / 2026-27',
    license: 'CBSE Official Academic Syllabus & Curriculum Documents',
    redistributionAllowed: false,
    integrationRule: 'Use official syllabus chapter structure and link directly to CBSE Academic circulars.',
    verificationStatus: 'Official Portal Link Only'
  },
  {
    id: 'src-cbse-sqp',
    name: 'CBSE Sample Question Paper Archive',
    url: 'https://cbseacademic.nic.in/sqp_archive.html',
    publisher: 'Central Board of Secondary Education (CBSE)',
    boardsCovered: ['CBSE'],
    classesCovered: [10, 12],
    languages: ['English', 'Hindi'],
    academicSession: '2020-21 to 2025-26',
    license: 'CBSE Official Sample Papers & Marking Schemes',
    redistributionAllowed: false,
    integrationRule: 'Link directly to official CBSE SQP PDFs; original practice sets in Arya Learning are separately authored.',
    verificationStatus: 'Official Portal Link Only'
  },
  {
    id: 'src-rbse',
    name: 'RBSE Official Portal (Books / Old Papers / Model Questions)',
    url: 'https://rajeduboard.rajasthan.gov.in/',
    publisher: 'Board of Secondary Education Rajasthan, Ajmer (BSER / RBSE)',
    boardsCovered: ['RBSE'],
    classesCovered: [8, 9, 10, 11, 12],
    languages: ['Hindi', 'English'],
    academicSession: '2025-26 / 2026-27',
    license: 'RBSE Official Board Syllabus & Model Papers',
    redistributionAllowed: false,
    integrationRule: 'Link directly to RBSE portal for official board PDFs; separate RBSE syllabus metadata maintained.',
    verificationStatus: 'Official Portal Link Only'
  },
  {
    id: 'src-epathshala',
    name: 'ePathshala Digital Textbooks & E-Resources',
    url: 'https://epathshala.nic.in/',
    publisher: 'CIET-NCERT, Ministry of Education, India',
    boardsCovered: ['CBSE', 'RBSE'],
    classesCovered: [8, 9, 10, 11, 12],
    languages: ['English', 'Hindi'],
    academicSession: '2025-26',
    license: 'NCERT Copyright / CC BY-NC-ND (Textbooks)',
    redistributionAllowed: false,
    integrationRule: 'Provide authorized portal links for textbook viewing; original study notes authored separately.',
    verificationStatus: 'Official Portal Link Only'
  }
];

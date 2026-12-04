import { ChapterMaterial } from '../types';

export const CHAPTERS_PART_2: ChapterMaterial[] = [
  // 7. Class 10 CBSE Science: Acids, Bases and Salts
  {
    id: 'cbse-10-sci-ch2',
    board: 'CBSE',
    classLevel: 10,
    stream: 'General',
    subjectId: 'cbse-8-10-sci',
    chapterNumber: 2,
    title: { en: 'Acids, Bases and Salts', hi: 'अम्ल, क्षारक एवं लवण' },
    contentStatus: 'complete',
    published: true,
    academicSession: '2025-26',
    sourceId: 'src-cbse-acad',
    linkedLabId: 'lab-ph-scale',
    estimatedMinutes: 35,
    videoDuration: '12:50',
    videoSummary: {
      en: 'Indicators, reaction of acids/bases with metals & carbonates, pH in daily life, and Plaster of Paris.',
      hi: 'सूचक, धातु व कार्बोनेट से अभिक्रिया, दैनिक जीवन में pH तथा प्लास्टर ऑफ पेरिस।'
    },
    completeNotes: {
      en: `1. Chemical Properties & Indicators\nAcids taste sour and turn blue litmus red (H⁺ ions in aqueous solution). Bases taste bitter, feel soapy, and turn red litmus blue (OH⁻ ions). Phenolphthalein turns pink in bases and stays colourless in acids.\n\n2. Reactions & Neutralisation\n• Acid + Metal → Salt + H₂↑ (burns with pop sound).\n• Acid + Metal Carbonate → Salt + CO₂↑ + H₂O (turns lime water milky).\n• Acid + Base → Salt + Water (Neutralisation).\n\n3. pH Scale (0 to 14)\npH = 7 is neutral, pH < 7 acidic, pH > 7 basic. Tooth decay begins when mouth pH drops below 5.5; antacids (Mg(OH)₂) neutralise excess stomach HCl.\n\n4. Important Salts\n• Bleaching Powder: Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O.\n• Baking Soda: NaHCO₃ (mild non-corrosive base).\n• Plaster of Paris: CaSO₄·½H₂O (sets into hard Gypsum CaSO₄·2H₂O with water).`,
      hi: `1. रासायनिक गुण व सूचक\nअम्ल स्वाद में खट्टे होते हैं, जलीय विलयन में H⁺ आयन देते हैं और नीले लिटमस को लाल करते हैं। क्षारक कड़वे होते हैं, OH⁻ आयन देते हैं और लाल लिटमस को नीला करते हैं।\n\n2. प्रमुख अभिक्रियाएँ एवं उदासीनीकरण\n• अम्ल + धातु → लवण + H₂↑ (पॉप ध्वनि के साथ जलती है)।\n• अम्ल + धातु कार्बोनेट → लवण + CO₂↑ + जल (चूने का पानी दूधिया होता है)।\n• अम्ल + क्षारक → लवण + जल (उदासीनीकरण)।\n\n3. pH स्केल (0 से 14)\npH = 7 उदासीन, pH < 7 अम्लीय, pH > 7 क्षारीय। मुँह का pH 5.5 से कम होने पर दंत क्षय शुरू होता है।\n\n4. महत्वपूर्ण लवण\n• विरंजक चूर्ण: CaOCl₂।\n• बेकिंग सोडा: NaHCO₃।\n• प्लास्टर ऑफ पेरिस (POP): CaSO₄·½H₂O (जल मिलाने पर कठोर जिप्सम CaSO₄·2H₂O बनता है)।`
    },
    definitions: [
      { term: { en: 'Olfactory Indicators', hi: 'गंधीय सूचक' }, meaning: { en: 'Substances like onion, vanilla, and clove whose odour changes in acidic vs basic media.', hi: 'प्याज, वैनिला व लौंग जैसे पदार्थ जिनकी गंध अम्लीय या क्षारीय माध्यम में बदल जाती है।' } }
    ],
    importantPoints: {
      en: ['Always add concentrated acid slowly to water with constant stirring—never add water to acid (exothermic splash risk).'],
      hi: ['सांद्र अम्ल को तनु करने हेतु सदैव जल में धीरे-धीरे अम्ल मिलाएँ, अम्ल में जल कभी न डालें।']
    },
    formulas: [
      { name: { en: 'Plaster of Paris Setting', hi: 'POP जमने का समीकरण' }, expression: 'CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O', derivation: { en: 'Hydration of hemihydrate forms hard crystalline gypsum.', hi: 'हेमीहाइड्रेट जल से अभिक्रिया कर कठोर जिप्सम बनाता है।' } }
    ],
    examples: [
      {
        title: { en: 'Identifying pH Nature', hi: 'pH प्रकृति पहचान' },
        problem: { en: 'Solutions A, B, C have pH 2, 7, 13. Arrange in increasing H⁺ ion concentration.', hi: 'विलयन A, B, C के pH क्रमशः 2, 7, 13 हैं। H⁺ सांद्रता के बढ़ते क्रम में सजाएँ।' },
        solution: { en: 'Higher pH means lower H⁺. Increasing H⁺ order: C (13) < B (7) < A (2).', hi: 'बढ़ता H⁺ क्रम: C (13) < B (7) < A (2)।' }
      }
    ],
    diagramSpec: {
      title: { en: 'Ion Dissociation in Aqueous Solutions', hi: 'जलीय विलयन में आयन वियोजन' },
      caption: { en: 'H⁺ and OH⁻ balance determines pH.', hi: 'H⁺ व OH⁻ संतुलन से pH तय होता है।' },
      svgType: 'atom'
    },
    comparisonTable: {
      title: { en: 'Common Salts & Uses', hi: 'प्रमुख लवण व उपयोग' },
      headers: { en: ['Name', 'Formula', 'Primary Use'], hi: ['नाम', 'सूत्र', 'प्रमुख उपयोग'] },
      rows: [
        { en: ['Baking Soda', 'NaHCO₃', 'Bakery, antacids, fire extinguisher'], hi: ['बेकिंग सोडा', 'NaHCO₃', 'बेकरी, प्रतिअम्ल, अग्निशामक'] },
        { en: ['Washing Soda', 'Na₂CO₃·10H₂O', 'Removing permanent water hardness'], hi: ['धोने का सोडा', 'Na₂CO₃·10H₂O', 'जल की स्थायी कठोरता हटाना'] }
      ]
    },
    importantQA: [
      {
        kind: 'short',
        marks: 2,
        q: { en: 'Why does dry HCl gas not change the colour of dry litmus paper?', hi: 'शुष्क HCl गैस शुष्क लिटमस पत्र का रंग क्यों नहीं बदलती?' },
        a: { en: 'H⁺ ions are produced by HCl only in the presence of water.', hi: 'जल की अनुपस्थिति में HCl से H⁺ आयन पृथक नहीं होते।' }
      },
      {
        kind: 'long',
        marks: 4,
        q: { en: 'Explain Chlor-alkali process with equation and uses of its three products.', hi: 'क्लोर-क्षार प्रक्रिया का समीकरण तथा इसके तीनों उत्पादों के उपयोग लिखिए।' },
        a: { en: '2NaCl(aq) + 2H₂O(l) → 2NaOH(aq) + Cl₂(g) + H₂(g). Uses: NaOH (soaps), Cl₂ (PVC, water disinfection), H₂ (fuels, ammonia).', hi: '2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂। उपयोग: NaOH (साबुन), Cl₂ (जल शुद्धिकरण), H₂ (ईंधन)।' }
      }
    ],
    mcqs: [
      {
        id: 'c10-ab-1',
        question: { en: 'A solution turns red litmus blue; its pH is likely:', hi: 'एक विलयन लाल लिटमस को नीला करता है; इसका pH संभवतः होगा:' },
        options: { en: ['1', '4', '5', '10'], hi: ['1', '4', '5', '10'] },
        correctIndex: 3,
        explanation: { en: 'Bases turn red litmus blue and have pH > 7.', hi: 'क्षारक लाल लिटमस को नीला करते हैं और उनका pH > 7 होता है।' }
      }
    ],
    practiceQuestions: {
      en: ['Why should curd and sour substances not be kept in brass and copper vessels?'],
      hi: ['दही व खट्टे पदार्थों को पीतल एवं ताँबे के बर्तनों में क्यों नहीं रखना चाहिए?']
    },
    shortNotes: {
      en: ['pH < 7 Acidic, 7 Neutral, > 7 Basic', 'POP: CaSO₄·½H₂O'],
      hi: ['pH < 7 अम्लीय, 7 उदासीन, > 7 क्षारीय', 'POP: CaSO₄·½H₂O']
    },
    quickRevision: {
      en: ['Tooth decay < pH 5.5', 'Acid rain < pH 5.6'],
      hi: ['दंत क्षय < pH 5.5', 'अम्ल वर्षा < pH 5.6']
    }
  },

  // 8. Class 10 RBSE Maths: Introduction to Trigonometry
  {
    id: 'rbse-10-math-ch8',
    board: 'RBSE',
    classLevel: 10,
    stream: 'General',
    subjectId: 'rbse-8-10-math',
    chapterNumber: 8,
    title: { en: 'Introduction to Trigonometry', hi: 'त्रिकोणमिति का परिचय' },
    contentStatus: 'complete',
    published: true,
    academicSession: '2025-26',
    sourceId: 'src-rbse',
    estimatedMinutes: 38,
    videoDuration: '16:15',
    videoSummary: {
      en: 'Six trigonometric ratios in a right triangle, standard angles (0°–90°), and fundamental identities.',
      hi: 'समकोण त्रिभुज में छह त्रिकोणमितीय अनुपात, मानक कोण (0°–90°) और प्रमुख सर्वसमिकाएँ।'
    },
    completeNotes: {
      en: `1. Trigonometric Ratios (Right Triangle)\nFor acute angle θ: sin θ = Perpendicular / Hypotenuse, cos θ = Base / Hypotenuse, tan θ = Perpendicular / Base = sin θ / cos θ. Reciprocals: cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.\n\n2. Standard Angle Values\nsin 0°=0, sin 30°=1/2, sin 45°=1/√2, sin 60°=√3/2, sin 90°=1.\n\n3. Three Fundamental Identities\n• sin²θ + cos²θ = 1\n• 1 + tan²θ = sec²θ (0° ≤ θ < 90°)\n• 1 + cot²θ = cosec²θ (0° < θ ≤ 90°).`,
      hi: `1. त्रिकोणमितीय अनुपात (समकोण त्रिभुज)\nन्यूनकोण θ के लिए: sin θ = लंब / कर्ण, cos θ = आधार / कर्ण, tan θ = लंब / आधार = sin θ / cos θ। व्युत्क्रम: cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ।\n\n2. मानक कोणों के मान\nsin 0°=0, sin 30°=1/2, sin 45°=1/√2, sin 60°=√3/2, sin 90°=1।\n\n3. तीन मुख्य सर्वसमिकाएँ\n• sin²θ + cos²θ = 1\n• 1 + tan²θ = sec²θ\n• 1 + cot²θ = cosec²θ।`
    },
    definitions: [
      { term: { en: 'Trigonometric Identity', hi: 'त्रिकोणमितीय सर्वसमिका' }, meaning: { en: 'An equation involving trigonometric ratios that holds true for all admissible values of the angle.', hi: 'त्रिकोणमितीय अनुपातों से संबंधित समीकरण जो कोण के सभी मान्य मानों के लिए सत्य हो।' } }
    ],
    importantPoints: {
      en: ['Value of sin θ and cos θ never exceeds 1 because hypotenuse is the longest side of a right triangle.'],
      hi: ['sin θ व cos θ का मान कभी 1 से अधिक नहीं होता क्योंकि कर्ण सबसे बड़ी भुजा होती है।']
    },
    formulas: [
      { name: { en: 'Pythagorean Identity', hi: 'मुख्य सर्वसमिका' }, expression: 'sin²θ + cos²θ = 1', derivation: { en: 'Dividing P² + B² = H² by H² gives (P/H)² + (B/H)² = 1.', hi: 'लंब² + आधार² = कर्ण² को कर्ण² से भाग देने पर प्राप्त।' } }
    ],
    examples: [
      {
        title: { en: 'Evaluate sin 60° cos 30° + sin 30° cos 60°', hi: 'मान ज्ञात करें: sin 60° cos 30° + sin 30° cos 60°' },
        problem: { en: 'Substitute standard trigonometric values.', hi: 'मानक कोणों के मान रखकर हल करें।' },
        solution: { en: '(√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 1.', hi: '3/4 + 1/4 = 1।' }
      }
    ],
    diagramSpec: {
      title: { en: 'Right Triangle Sides for θ', hi: 'त्रिकोणमिति समकोण त्रिभुज' },
      caption: { en: 'Base, Perpendicular and Hypotenuse.', hi: 'आधार, लंब और कर्ण।' },
      svgType: 'triangle'
    },
    comparisonTable: {
      title: { en: 'Standard Ratios Table', hi: 'मानक त्रिकोणमितीय सारणी' },
      headers: { en: ['Ratio', '0°', '30°', '45°', '60°', '90°'], hi: ['अनुपात', '0°', '30°', '45°', '60°', '90°'] },
      rows: [
        { en: ['sin θ', '0', '1/2', '1/√2', '√3/2', '1'], hi: ['sin θ', '0', '1/2', '1/√2', '√3/2', '1'] },
        { en: ['cos θ', '1', '√3/2', '1/√2', '1/2', '0'], hi: ['cos θ', '1', '√3/2', '1/√2', '1/2', '0'] },
        { en: ['tan θ', '0', '1/√3', '1', '√3', 'Not def'], hi: ['tan θ', '0', '1/√3', '1', '√3', 'अपरिभाषित'] }
      ]
    },
    importantQA: [
      {
        kind: 'short',
        marks: 2,
        q: { en: 'If sin A = 3/4, find cos A and tan A.', hi: 'यदि sin A = 3/4 हो, तो cos A और tan A ज्ञात करें।' },
        a: { en: 'Base = √(4² - 3²) = √7. Thus cos A = √7/4 and tan A = 3/√7.', hi: 'आधार = √7 ⇒ cos A = √7/4, tan A = 3/√7।' }
      },
      {
        kind: 'long',
        marks: 4,
        q: { en: 'Prove that (sec A + tan A)(1 - sin A) = cos A.', hi: 'सिद्ध कीजिए: (sec A + tan A)(1 - sin A) = cos A।' },
        a: { en: 'LHS = (1/cos A + sin A/cos A)(1 - sin A) = (1 - sin²A)/cos A = cos²A / cos A = cos A.', hi: 'बायाँ पक्ष = (1 - sin²A)/cos A = cos²A / cos A = cos A।' }
      }
    ],
    mcqs: [
      {
        id: 'r10-t-1',
        question: { en: '9 sec²A - 9 tan²A =', hi: '9 sec²A - 9 tan²A का मान है:' },
        options: { en: ['1', '9', '8', '0'], hi: ['1', '9', '8', '0'] },
        correctIndex: 1,
        explanation: { en: '9(sec²A - tan²A) = 9(1) = 9.', hi: '9(sec²A - tan²A) = 9।' }
      }
    ],
    practiceQuestions: {
      en: ['If tan(A + B) = √3 and tan(A - B) = 1/√3, find A and B.'],
      hi: ['यदि tan(A + B) = √3 और tan(A - B) = 1/√3 हो, तो A व B ज्ञात करें।']
    },
    shortNotes: {
      en: ['sin²θ + cos²θ = 1', 'tan θ = sin θ / cos θ'],
      hi: ['sin²θ + cos²θ = 1', 'tan θ = sin θ / cos θ']
    },
    quickRevision: {
      en: ['tan 45° = 1', 'sec²θ - tan²θ = 1'],
      hi: ['tan 45° = 1', 'sec²θ - tan²θ = 1']
    }
  },

  // 9. Class 11 CBSE Physics: Motion in a Plane (Projectile Motion)
  {
    id: 'cbse-11-phy-ch3',
    board: 'CBSE',
    classLevel: 11,
    stream: 'Science (PCM)',
    subjectId: 'cbse-11-12-phy',
    chapterNumber: 3,
    title: { en: 'Motion in a Plane (Projectile Motion)', hi: 'समतल में गति (प्रक्षेप्य गति)' },
    contentStatus: 'complete',
    published: true,
    academicSession: '2025-26',
    sourceId: 'src-cbse-acad',
    linkedLabId: 'lab-projectile',
    estimatedMinutes: 45,
    videoDuration: '17:30',
    videoSummary: {
      en: 'Vector addition, resolution of vectors, parabolic projectile trajectory, time of flight, max height, and range.',
      hi: 'सदिश योग, सदिश वियोजन, प्रक्षेप्य का परवलयाकार पथ, उड्डयन काल, अधिकतम ऊँचाई व क्षैतिज परास।'
    },
    completeNotes: {
      en: `1. Vectors & Resolution\nA vector A in x–y plane has rectangular components A_x = A cosθ and A_y = A sinθ with magnitude |A| = √(A_x² + A_y²).\n\n2. Projectile Motion Equations\nWhen an object is launched with speed u at angle θ above horizontal (neglecting air drag):\n• Horizontal motion (a_x = 0): x = (u cosθ) t.\n• Vertical motion (a_y = -g): y = (u sinθ) t - ½ g t².\nEliminating t gives trajectory y = x tanθ - [g / (2u² cos²θ)] x², proving the path is a parabola.\n\n3. Key Projectile Parameters\n• Time of Flight T = 2u sinθ / g\n• Maximum Height H = u² sin²θ / (2g)\n• Horizontal Range R = u² sin(2θ) / g (Maximum at θ = 45°; equal ranges for θ and 90°-θ).`,
      hi: `1. सदिश एवं वियोजन\nx–y तल में सदिश A के घटक A_x = A cosθ व A_y = A sinθ होते हैं तथा परिमाण |A| = √(A_x² + A_y²) होता है।\n\n2. प्रक्षेप्य गति के समीकरण\nक्षैतिज से θ कोण पर u वेग से फेंके गए पिंड के लिए:\n• क्षैतिज गति (a_x = 0): x = (u cosθ) t।\n• ऊर्ध्वाधर गति (a_y = -g): y = (u sinθ) t - ½ g t²।\nदोनों से t हटाने पर y = x tanθ - [g / (2u² cos²θ)] x² प्राप्त होता है, जो परवलय का समीकरण है।\n\n3. प्रमुख सूत्र\n• उड्डयन काल T = 2u sinθ / g\n• अधिकतम ऊँचाई H = u² sin²θ / (2g)\n• क्षैतिज परास R = u² sin(2θ) / g (θ = 45° पर अधिकतम; θ व 90°-θ पर समान परास)।`
    },
    definitions: [
      { term: { en: 'Projectile', hi: 'प्रक्षेप्य' }, meaning: { en: 'An object thrown into space upon which only gravity acts after launch.', hi: 'वह पिंड जिसे प्रारंभिक वेग देकर फेंका जाता है और जो केवल गुरुत्व बल के अधीन गति करता है।' } }
    ],
    importantPoints: {
      en: ['At the highest point of trajectory, vertical velocity is zero while horizontal velocity stays u cosθ and acceleration remains g downward.'],
      hi: ['उच्चतम बिंदु पर ऊर्ध्वाधर वेग शून्य होता है, परंतु क्षैतिज वेग u cosθ तथा त्वरण g नीचे की ओर बना रहता है।']
    },
    formulas: [
      { name: { en: 'Horizontal Range', hi: 'क्षैतिज परास' }, expression: 'R = (u² sin 2θ) / g', derivation: { en: 'R = (u cosθ) × T = (u cosθ)(2u sinθ / g) = u² sin 2θ / g.', hi: 'R = क्षैतिज वेग × उड्डयन काल = u² sin 2θ / g।' } },
      { name: { en: 'Maximum Height', hi: 'अधिकतम ऊँचाई' }, expression: 'H = u² sin²θ / (2g)', derivation: { en: 'Using v_y² = u_y² - 2gH with v_y = 0 at top.', hi: 'उच्चतम बिंदु पर v_y = 0 रखने पर प्राप्त।' } }
    ],
    examples: [
      {
        title: { en: 'Range & Max Height', hi: 'परास व ऊँचाई गणना' },
        problem: { en: 'A ball is thrown at 28 m/s at 30° above horizontal (g = 9.8 m/s²). Find Max Height and Range.', hi: 'एक गेंद 28 m/s के वेग से 30° कोण पर फेंकी गई है। अधिकतम ऊँचाई व परास ज्ञात करें।' },
        solution: { en: 'H = (28² × sin²30°)/(2×9.8) = (784 × 0.25)/19.6 = 10 m. R = (784 × sin 60°)/9.8 = 69.3 m.', hi: 'H = 10 मीटर; R = 69.3 मीटर।' }
      }
    ],
    diagramSpec: {
      title: { en: 'Parabolic Projectile Path', hi: 'परवलयाकार प्रक्षेप्य पथ' },
      caption: { en: 'Launch velocity resolves into horizontal and vertical components.', hi: 'प्रारंभिक वेग के क्षैतिज व ऊर्ध्वाधर घटक।' },
      svgType: 'triangle'
    },
    importantQA: [
      {
        kind: 'short',
        marks: 2,
        q: { en: 'Show that projectile has the same horizontal range for angles θ and (90° - θ).', hi: 'सिद्ध कीजिए कि θ व (90° - θ) कोणों के लिए क्षैतिज परास समान होता है।' },
        a: { en: 'sin[2(90° - θ)] = sin(180° - 2θ) = sin 2θ, so R remains identical.', hi: 'sin(180° - 2θ) = sin 2θ होने से परास समान रहता है।' }
      },
      {
        kind: 'long',
        marks: 5,
        q: { en: 'Prove that the trajectory of a projectile is a parabola and derive Time of Flight.', hi: 'सिद्ध कीजिए कि प्रक्षेप्य का पथ परवलयाकार होता है तथा उड्डयन काल का सूत्र व्युत्पन्न कीजिए।' },
        a: { en: 'Substituting t = x/(u cosθ) into y = (u sinθ)t - ½gt² yields y = x tanθ - gx²/(2u²cos²θ), which is quadratic in x (parabola). Setting y=0 gives T = 2u sinθ/g.', hi: 't = x/(u cosθ) रखने पर y = ax - bx² (परवलय) मिलता है तथा y=0 रखने पर T = 2u sinθ/g।' }
      }
    ],
    mcqs: [
      {
        id: 'c11-p-1',
        question: { en: 'For maximum horizontal range, launch angle should be:', hi: 'अधिकतम क्षैतिज परास हेतु प्रक्षेपण कोण होना चाहिए:' },
        options: { en: ['30°', '45°', '60°', '90°'], hi: ['30°', '45°', '60°', '90°'] },
        correctIndex: 1,
        explanation: { en: 'sin 2θ = 1 when θ = 45°.', hi: 'θ = 45° पर sin 2θ = 1 अधिकतम होता है।' }
      }
    ],
    practiceQuestions: {
      en: ['A cricketer throws a ball to a max horizontal distance of 100 m. How high above ground can he throw the same ball?'],
      hi: ['एक खिलाड़ी गेंद को अधिकतम 100 मीटर क्षैतिज दूरी तक फेंक सकता है। वह उसी गेंद को कितनी ऊँचाई तक फेंक सकेगा?']
    },
    shortNotes: {
      en: ['T = 2u sinθ / g', 'H = u² sin²θ / 2g', 'R = u² sin 2θ / g'],
      hi: ['T = 2u sinθ / g', 'H = u² sin²θ / 2g', 'R = u² sin 2θ / g']
    },
    quickRevision: {
      en: ['R_max at 45°', 'At top: v_y = 0, v_x = u cosθ'],
      hi: ['45° पर अधिकतम परास', 'शीर्ष पर v_y = 0, v_x = u cosθ']
    }
  },

  // 10. Class 12 CBSE Physics: Electric Charges and Fields
  {
    id: 'cbse-12-phy-ch1',
    board: 'CBSE',
    classLevel: 12,
    stream: 'Science (PCM)',
    subjectId: 'cbse-11-12-phy',
    chapterNumber: 1,
    title: { en: 'Electric Charges and Fields', hi: 'वैद्युत आवेश तथा क्षेत्र' },
    contentStatus: 'complete',
    published: true,
    academicSession: '2025-26',
    sourceId: 'src-cbse-acad',
    estimatedMinutes: 45,
    videoDuration: '18:20',
    videoSummary: {
      en: 'Quantisation of charge, Coulomb’s law in vector form, electric dipole, electric flux, and Gauss’s theorem applications.',
      hi: 'आवेश का क्वांटीकरण, कूलॉम नियम, वैद्युत द्विध्रुव, विद्युत फ्लक्स तथा गाउस नियम के अनुप्रयोग।'
    },
    completeNotes: {
      en: `1. Basic Properties of Electric Charge\n• Additivity, Conservation, and Quantisation: q = ±n·e, where e = 1.6 × 10⁻¹⁹ C.\n\n2. Coulomb’s Law\nForce between point charges q₁ and q₂ separated by r in free space: F = (1 / 4πε₀) · |q₁q₂| / r², where 1/(4πε₀) = 9 × 10⁹ N·m²/C².\n\n3. Electric Dipole & Field\nDipole moment p = q × 2a (directed from -q to +q). For short dipole (r >> a):\n• Axial field E_axial = 2kp / r³\n• Equatorial field E_eq = kp / r³\nTorque in uniform field: τ = p × E = pE sinθ.\n\n4. Gauss’s Law\nTotal electric flux through any closed surface is Φ = ∮ E·dS = q_enclosed / ε₀. Used to derive E = λ/(2πε₀r) for infinite line charge and E = σ/(2ε₀) for plane sheet.`,
      hi: `1. आवेश के मूल गुणधर्म\n• योज्यता, संरक्षण एवं क्वांटीकरण: q = ±n·e (e = 1.6 × 10⁻¹⁹ C)।\n\n2. कूलॉम का नियम\nनिर्वात में r दूरी पर स्थित दो बिंदु आवेशों q₁ व q₂ के बीच बल F = (1 / 4πε₀) · |q₁q₂| / r², जहाँ 1/(4πε₀) = 9 × 10⁹ N·m²/C²।\n\n3. वैद्युत द्विध्रुव व क्षेत्र\nद्विध्रुव आघूर्ण p = q × 2a (-q से +q की ओर)। छोटे द्विध्रुव के लिए:\n• अक्षीय क्षेत्र E_axial = 2kp / r³\n• निरक्षीय क्षेत्र E_eq = kp / r³\nएकसमान क्षेत्र में बलाघूर्ण τ = pE sinθ।\n\n4. गाउस का नियम\nकिसी बंद पृष्ठ से गुजरने वाला कुल विद्युत फ्लक्स Φ = q_enclosed / ε₀ होता है।`
    },
    definitions: [
      { term: { en: 'Electric Flux (Φ)', hi: 'विद्युत फ्लक्स (Φ)' }, meaning: { en: 'Measure of electric field lines crossing a surface normally: ΔΦ = E·ΔS cosθ (Unit: N·m²/C).', hi: 'किसी पृष्ठ से अभिलंबवत गुजरने वाली विद्युत बल रेखाओं की संख्या: ΔΦ = E·ΔS cosθ।' } }
    ],
    importantPoints: {
      en: ['Two electric field lines never intersect because at the intersection point there would be two directions of electric field, which is impossible.'],
      hi: ['दो विद्युत क्षेत्र रेखाएँ कभी एक-दूसरे को नहीं काटतीं क्योंकि कटान बिंदु पर विद्युत क्षेत्र की दो दिशाएँ संभव नहीं हैं।']
    },
    formulas: [
      { name: { en: 'Gauss’s Theorem', hi: 'गाउस प्रमेय' }, expression: 'Φ = ∮ E·dS = q / ε₀', derivation: { en: 'Valid for any closed Gaussian surface enclosing total charge q.', hi: 'किसी भी बंद गाउसीय पृष्ठ के भीतर कुल आवेश q के लिए मान्य।' } }
    ],
    examples: [
      {
        title: { en: 'Electrons in 1 Coulomb', hi: '1 कूलॉम में इलेक्ट्रॉनों की संख्या' },
        problem: { en: 'How many electrons carry a total charge of 1 C?', hi: '1 कूलॉम आवेश में कितने इलेक्ट्रॉन होते हैं?' },
        solution: { en: 'n = q / e = 1 / (1.6 × 10⁻¹⁹) = 6.25 × 10¹⁸ electrons.', hi: 'n = 1 / (1.6 × 10⁻¹⁹) = 6.25 × 10¹⁸ इलेक्ट्रॉन।' }
      }
    ],
    diagramSpec: {
      title: { en: 'Atomic Charge Quantisation', hi: 'परमाणु आवेश क्वांटीकरण' },
      caption: { en: 'Discrete proton & electron charge unit e.', hi: 'आवेश की मूल इकाई e।' },
      svgType: 'atom'
    },
    importantQA: [
      {
        kind: 'short',
        marks: 2,
        q: { en: 'What is the net force and torque on an electric dipole in a uniform electric field?', hi: 'एकसमान विद्युत क्षेत्र में रखे वैद्युत द्विध्रुव पर नेट बल और बलाघूर्ण कितना होता है?' },
        a: { en: 'Net force is zero (+qE and -qE cancel); torque τ = pE sinθ.', hi: 'नेट बल शून्य होता है; बलाघूर्ण τ = pE sinθ।' }
      },
      {
        kind: 'long',
        marks: 5,
        q: { en: 'State Gauss’s Law and derive electric field due to an infinitely long straight uniformly charged wire.', hi: 'गाउस का नियम लिखिए तथा अनंत लंबाई के एकसमान आवेशित तार के कारण विद्युत क्षेत्र व्युत्पन्न कीजिए।' },
        a: { en: 'Using a coaxial cylindrical Gaussian surface of radius r and length L: Φ = E(2πrL) = λL/ε₀ ⇒ E = λ/(2πε₀r).', hi: 'त्रिज्या r व लंबाई L के बेलनाकार गाउसीय पृष्ठ से E(2πrL) = λL/ε₀ ⇒ E = λ/(2πε₀r)।' }
      }
    ],
    mcqs: [
      {
        id: 'c12-e-1',
        question: { en: 'SI unit of Electric Dipole Moment is:', hi: 'वैद्युत द्विध्रुव आघूर्ण का SI मात्रक है:' },
        options: { en: ['C/m', 'C·m', 'N/C', 'V·m'], hi: ['C/m', 'C·m', 'N/C', 'V·m'] },
        correctIndex: 1,
        explanation: { en: 'p = q × 2a ⇒ Coulomb × metre (C·m).', hi: 'p = q × 2a ⇒ कूलॉम·मीटर (C·m)।' }
      }
    ],
    practiceQuestions: {
      en: ['Derive electric field due to a uniformly charged thin spherical shell outside and inside the shell.'],
      hi: ['एकसमान आवेशित पतले गोलीय कोश के बाहर व भीतर विद्युत क्षेत्र का सूत्र व्युत्पन्न कीजिए।']
    },
    shortNotes: {
      en: ['q = ±ne', 'E_axial = 2 × E_equatorial', 'Φ = q/ε₀'],
      hi: ['q = ±ne', 'E_अक्षीय = 2 × E_निरक्षीय', 'Φ = q/ε₀']
    },
    quickRevision: {
      en: ['ε₀ = 8.854×10⁻¹² C²/N·m²', 'k = 9×10⁹ N·m²/C²'],
      hi: ['ε₀ = 8.854×10⁻¹² C²/N·m²', 'k = 9×10⁹ N·m²/C²']
    }
  },

  // 11. Class 12 RBSE Physics: Current Electricity
  {
    id: 'rbse-12-phy-ch3',
    board: 'RBSE',
    classLevel: 12,
    stream: 'Science (PCM)',
    subjectId: 'rbse-11-12-phy',
    chapterNumber: 3,
    title: { en: 'Current Electricity', hi: 'विद्युत धारा' },
    contentStatus: 'complete',
    published: true,
    academicSession: '2025-26',
    sourceId: 'src-rbse',
    linkedLabId: 'lab-ohms-law',
    estimatedMinutes: 45,
    videoDuration: '18:00',
    videoSummary: {
      en: 'Drift velocity, Ohm’s law in vector form (J = σE), Kirchhoff’s laws (KCL/KVL), and balanced Wheatstone bridge.',
      hi: 'अपवाह वेग, सदिश ओम नियम (J = σE), किरखोफ के नियम तथा संतुलित व्हीटस्टोन सेतु।'
    },
    completeNotes: {
      en: `1. Drift Velocity & Mobility\nUnder electric field E, free electrons drift opposite to E with drift velocity v_d = (eE / m)τ, where τ is relaxation time. Current I = n·e·A·v_d. Mobility μ = v_d / E = eτ/m.\n\n2. Vector Form of Ohm’s Law\nCurrent density J = I/A = n e v_d = (ne²τ/m) E = σ E, where conductivity σ = 1/ρ.\n\n3. Kirchhoff’s Laws & Wheatstone Bridge\n• Junction Rule (KCL, Conservation of Charge): Σ I = 0 at any junction.\n• Loop Rule (KVL, Conservation of Energy): Σ ΔV = 0 around any closed loop.\n• Balanced Wheatstone Bridge condition (galvanometer current I_g = 0): R₁ / R₂ = R₃ / R₄.`,
      hi: `1. अपवाह वेग व गतिशीलता\nविद्युत क्षेत्र E की उपस्थिति में मुक्त इलेक्ट्रॉन v_d = (eE / m)τ अपवाह वेग से गति करते हैं, जहाँ τ विश्रांति काल है। धारा I = n·e·A·v_d। गतिशीलता μ = v_d / E।\n\n2. ओम के नियम का सदिश रूप\nधारा घनत्व J = σ E, जहाँ चालकता σ = ne²τ/m = 1/ρ।\n\n3. किरखोफ के नियम एवं व्हीटस्टोन सेतु\n• संधि नियम (आवेश संरक्षण): Σ I = 0।\n• पाश नियम (ऊर्जा संरक्षण): Σ ΔV = 0।\n• संतुलित व्हीटस्टोन सेतु शर्त (I_g = 0): R₁ / R₂ = R₃ / R₄।`
    },
    definitions: [
      { term: { en: 'Relaxation Time (τ)', hi: 'विश्रांति काल (τ)' }, meaning: { en: 'Average time interval between two successive collisions of free electrons inside a conductor.', hi: 'चालक के भीतर दो क्रमागत टक्करों के बीच मुक्त इलेक्ट्रॉन का औसत समय अंतराल।' } }
    ],
    importantPoints: {
      en: ['Kirchhoff’s first rule is based on conservation of charge; second rule is based on conservation of energy.'],
      hi: ['किरखोफ का प्रथम नियम आवेश संरक्षण तथा द्वितीय नियम ऊर्जा संरक्षण पर आधारित है।']
    },
    formulas: [
      { name: { en: 'Current & Drift Speed', hi: 'धारा व अपवाह वेग' }, expression: 'I = n · e · A · v_d', derivation: { en: 'Charge crossing area A in dt is ΔQ = n e A v_d dt.', hi: 'dt समय में पार आवेश ΔQ = n e A v_d dt से प्राप्त।' } },
      { name: { en: 'Wheatstone Bridge', hi: 'व्हीटस्टोन सेतु' }, expression: 'R₁ / R₂ = R₃ / R₄', derivation: { en: 'Derived using KVL when I_g = 0.', hi: 'I_g = 0 रखकर किरखोफ पाश नियम से व्युत्पन्न।' } }
    ],
    examples: [
      {
        title: { en: 'Cell Terminal Voltage', hi: 'सेल की टर्मिनल वोल्टता' },
        problem: { en: 'A battery of EMF 10 V and internal resistance 3 Ω is connected to a 7 Ω resistor. Find current and terminal voltage.', hi: '10 V वि.वा.ब. व 3 Ω आंतरिक प्रतिरोध की बैटरी 7 Ω प्रतिरोधक से जुड़ी है। धारा व टर्मिनल वोल्टता ज्ञात करें।' },
        solution: { en: 'I = E/(R+r) = 10/(7+3) = 1 A. Terminal V = E - I·r = 10 - 1×3 = 7 V.', hi: 'I = 10/10 = 1 A। टर्मिनल वोल्टता V = 10 - 3 = 7 V।' }
      }
    ],
    diagramSpec: {
      title: { en: 'DC Resistor & Meter Circuit', hi: 'विद्युत परिपथ व मापी आरेख' },
      caption: { en: 'Terminal voltage drops across internal resistance.', hi: 'आंतरिक प्रतिरोध के कारण टर्मिनल विभव पतन।' },
      svgType: 'circuit'
    },
    importantQA: [
      {
        kind: 'short',
        marks: 2,
        q: { en: 'How does resistivity of metals and semiconductors change with temperature?', hi: 'ताप बढ़ने पर धातुओं व अर्धचालकों की प्रतिरोधकता कैसे बदलती है?' },
        a: { en: 'For metals resistivity increases (τ decreases); for semiconductors resistivity decreases (n increases rapidly).', hi: 'धातुओं में बढ़ती है तथा अर्धचालकों में घटती है।' }
      },
      {
        kind: 'long',
        marks: 4,
        q: { en: 'Derive the balanced condition of Wheatstone bridge using Kirchhoff’s laws.', hi: 'किरखोफ के नियमों से संतुलित व्हीटस्टोन सेतु की शर्त व्युत्पन्न कीजिए।' },
        a: { en: 'Setting I_g = 0 gives I₁ = I₃ and I₂ = I₄. Loop 1: I₁R₁ = I₂R₂; Loop 2: I₁R₃ = I₂R₄. Dividing yields R₁/R₂ = R₃/R₄.', hi: 'I_g = 0 रखने पर I₁R₁ = I₂R₂ व I₁R₃ = I₂R₄। भाग देने पर R₁/R₂ = R₃/R₄।' }
      }
    ],
    mcqs: [
      {
        id: 'r12-c-1',
        question: { en: 'Kirchhoff’s junction rule expresses conservation of:', hi: 'किरखोफ का संधि नियम किसके संरक्षण को दर्शाता है?' },
        options: { en: ['Energy', 'Charge', 'Momentum', 'Mass'], hi: ['ऊर्जा', 'आवेश', 'संवेग', 'द्रव्यमान'] },
        correctIndex: 1,
        explanation: { en: 'Charge entering a junction equals charge leaving it.', hi: 'संधि पर आने वाला आवेश जाने वाले आवेश के बराबर होता है।' }
      }
    ],
    practiceQuestions: {
      en: ['Derive equivalent EMF and internal resistance when two cells are connected in parallel.'],
      hi: ['दो सेलों के समानांतर संयोजन हेतु तुल्य विद्युत वाहक बल व आंतरिक प्रतिरोध व्युत्पन्न कीजिए।']
    },
    shortNotes: {
      en: ['I = neAv_d', 'V = E - Ir', 'KCL = Charge, KVL = Energy'],
      hi: ['I = neAv_d', 'V = E - Ir', 'KCL = आवेश, KVL = ऊर्जा']
    },
    quickRevision: {
      en: ['Wheatstone: R₁/R₂ = R₃/R₄', 'Conductivity σ = ne²τ/m'],
      hi: ['व्हीटस्टोन: R₁/R₂ = R₃/R₄', 'चालकता σ = ne²τ/m']
    }
  }
];

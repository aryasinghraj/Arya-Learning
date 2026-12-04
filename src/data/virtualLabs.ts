import { VirtualLabExperiment } from '../types';

export const VIRTUAL_LAB_EXPERIMENTS: VirtualLabExperiment[] = [
  {
    id: 'lab-ohms-law',
    engineId: 'ohms_law',
    name: { en: 'Ohm’s Law & V–I Characteristics', hi: 'ओम का नियम एवं V–I अभिलक्षण' },
    category: 'Physics',
    boards: ['CBSE', 'RBSE'],
    classes: [10, 12],
    chapterRef: { en: 'Electricity / Current Electricity', hi: 'विद्युत / धारा विद्युत' },
    integrationType: 'original_interactive',
    source: 'Arya Learning Physics Engine (Original)',
    license: 'Original Independent Simulation (PhET Reference: CC BY-NC 4.0)',
    attribution: 'Inspired by PhET Interactive Simulations (University of Colorado Boulder). Independently implemented in HTML5 Canvas.',
    externalUrl: 'https://phet.colorado.edu/en/simulations/ohms-law',
    phetRepoName: 'ohms-law',
    mobileSupported: true,
    offlineCapable: true,
    learningObjective: {
      en: 'Verify that current I varies directly with Voltage V at constant Resistance R and inversely with R.',
      hi: 'सत्यापित करना कि नियत प्रतिरोध R पर धारा I, विभवांतर V के समानुपाती तथा R के व्युत्क्रमानुपाती होती है।'
    },
    requiredConcepts: {
      en: ['Voltage (V)', 'Current (I)', 'Resistance (Ω)', 'Linear Graph'],
      hi: ['विभवांतर (V)', 'विद्युत धारा (I)', 'प्रतिरोध (Ω)', 'रेखीय ग्राफ']
    },
    instructions: {
      en: [
        'Set Voltage slider between 1 V and 12 V.',
        'Adjust Resistance R between 1 Ω and 20 Ω.',
        'Observe animated charge drift speed and ammeter dial.',
        'Click "+ Record" to save readings into your Observation Table.'
      ],
      hi: [
        'विभवांतर स्लाइडर को 1 V से 12 V के बीच सेट करें।',
        'प्रतिरोध R को 1 Ω से 20 Ω के बीच समायोजित करें।',
        'आवेश प्रवाह की गति और ऐमीटर सुई का पाठ्यांक देखें।',
        'अवलोकन तालिका में मान दर्ज करने हेतु "+ Record" दबाएँ।'
      ]
    },
    principle: {
      en: 'V = I × R. Increasing V increases electric field push on charge carriers; increasing R restricts carrier flow.',
      hi: 'V = I × R। विभवांतर बढ़ाने पर आवेश वाहकों पर बल बढ़ता है; प्रतिरोध बढ़ाने पर प्रवाह अवरुद्ध होता है।'
    },
    conclusion: {
      en: 'At constant temperature, the V/I ratio remains constant and equals Resistance R.',
      hi: 'नियत ताप पर V/I का अनुपात स्थिर रहता है और प्रतिरोध R के बराबर होता है।'
    },
    quiz: [
      {
        id: 'lab-ohm-q1',
        question: { en: 'If Voltage doubles while Resistance stays constant, Current will:', hi: 'यदि प्रतिरोध समान रहे और विभवांतर दोगुना हो जाए, तो धारा:' },
        options: { en: ['Halve', 'Double', 'Quadruple', 'Stay zero'], hi: ['आधी होगी', 'दोगुनी होगी', 'चार गुनी होगी', 'शून्य रहेगी'] },
        correctIndex: 1,
        explanation: { en: 'I = V/R, so I is directly proportional to V.', hi: 'I = V/R, अतः धारा विभवांतर के समानुपाती है।' }
      }
    ]
  },
  {
    id: 'lab-circuit-builder',
    engineId: 'circuit_builder',
    name: { en: 'Electric Circuit Construction (Series & Parallel)', hi: 'विद्युत परिपथ निर्माण (श्रेणी व समानांतर)' },
    category: 'Physics',
    boards: ['CBSE', 'RBSE'],
    classes: [8, 10, 12],
    chapterRef: { en: 'Electric Current & Circuits', hi: 'विद्युत धारा और परिपथ' },
    integrationType: 'original_interactive',
    source: 'Arya Learning Circuit Sandbox (Original)',
    license: 'Original Independent Simulation (PhET Reference: CC BY-NC 4.0)',
    attribution: 'Original HTML5 Canvas model; external official link provided to PhET Circuit Construction Kit: DC.',
    externalUrl: 'https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc',
    phetRepoName: 'circuit-construction-kit-dc',
    mobileSupported: true,
    offlineCapable: true,
    learningObjective: {
      en: 'Construct Series and Parallel bulb circuits, toggle switches, change voltage, and compare bulb brightness.',
      hi: 'श्रेणी और समानांतर बल्ब परिपथ बनाना, स्विच चालू/बंद करना और बल्ब की चमक की तुलना करना।'
    },
    requiredConcepts: {
      en: ['Closed Loop', 'Series Voltage Division', 'Parallel Branches'],
      hi: ['बंद परिपथ', 'श्रेणी विभव विभाजन', 'समानांतर शाखाएँ']
    },
    instructions: {
      en: [
        'Choose Series or Parallel topology.',
        'Toggle the circuit Switch ON/OFF.',
        'Add 1 to 3 bulbs and adjust Battery Voltage.',
        'Observe total current and bulb brightness.'
      ],
      hi: [
        'श्रेणी या समानांतर परिपथ चुनें।',
        'स्विच को चालू/बंद करें।',
        '1 से 3 बल्ब जोड़ें और वोल्टेज बदलें।',
        'कुल धारा और बल्ब की चमक देखें।'
      ]
    },
    principle: {
      en: 'In parallel, every bulb gets full V so brightness stays maximum; in series, V divides across bulbs.',
      hi: 'समानांतर में प्रत्येक बल्ब को पूरा विभवांतर मिलता है; श्रेणी में विभवांतर बँट जाता है।'
    },
    conclusion: {
      en: 'Adding bulbs in series increases resistance and dims bulbs; parallel branches keep voltage constant.',
      hi: 'श्रेणी में बल्ब जोड़ने से प्रतिरोध बढ़ता है व चमक घटती है; समानांतर में वोल्टता समान रहती है।'
    },
    quiz: [
      {
        id: 'lab-cir-q1',
        question: { en: 'Adding more bulbs in SERIES makes each bulb:', hi: 'श्रेणीक्रम में अधिक बल्ब जोड़ने पर प्रत्येक बल्ब:' },
        options: { en: ['Brighter', 'Dimmer', 'Explode', 'Unchanged'], hi: ['अधिक चमकेगा', 'धीमा चमकेगा', 'फट जाएगा', 'अपरिवर्तित रहेगा'] },
        correctIndex: 1,
        explanation: { en: 'Total resistance increases so series current drops.', hi: 'कुल प्रतिरोध बढ़ने से श्रेणी धारा घट जाती है।' }
      }
    ]
  },
  {
    id: 'lab-projectile',
    engineId: 'projectile_motion',
    name: { en: 'Projectile Motion Lab', hi: 'प्रक्षेप्य गति प्रयोगशाला' },
    category: 'Physics',
    boards: ['CBSE', 'RBSE'],
    classes: [11, 12],
    chapterRef: { en: 'Motion in a Plane', hi: 'समतल में गति' },
    integrationType: 'original_interactive',
    source: 'Arya Learning Kinematics Engine (Original)',
    license: 'Original Independent Simulation (PhET Reference: CC BY-NC 4.0)',
    attribution: 'Original parabolic kinematics simulator; official PhET Projectile Motion linked externally.',
    externalUrl: 'https://phet.colorado.edu/en/simulations/projectile-motion',
    phetRepoName: 'projectile-motion',
    mobileSupported: true,
    offlineCapable: true,
    learningObjective: {
      en: 'Explore how launch angle and speed govern Range, Max Height, and Time of Flight.',
      hi: 'प्रक्षेपण कोण व प्रारंभिक वेग का परास, अधिकतम ऊँचाई व उड्डयन काल पर प्रभाव समझना।'
    },
    requiredConcepts: { en: ['Horizontal Velocity u·cosθ', 'Gravity g = 9.8 m/s²', 'Parabolic Path'], hi: ['क्षैतिज वेग u·cosθ', 'गुरुत्व g = 9.8 m/s²', 'परवलयाकार पथ'] },
    instructions: {
      en: ['Set launch angle (15°–85°) and speed (10–35 m/s).', 'Observe parabolic flight path.', 'Record observations at 30°, 45°, and 60°.'],
      hi: ['प्रक्षेपण कोण (15°–85°) व चाल (10–35 m/s) चुनें।', 'परवलयाकार पथ देखें।', '30°, 45° व 60° पर पाठ्यांक दर्ज करें।']
    },
    principle: { en: 'R = (u² sin 2θ)/g is maximum at θ = 45°.', hi: 'R = (u² sin 2θ)/g का मान θ = 45° पर अधिकतम होता है।' },
    conclusion: { en: 'Complementary angles θ and 90°-θ achieve identical horizontal range.', hi: 'पूरक कोण θ व 90°-θ समान क्षैतिज परास देते हैं।' },
    quiz: [
      {
        id: 'lab-proj-q1',
        question: { en: 'Maximum horizontal range on level ground occurs at angle:', hi: 'समतल भूमि पर अधिकतम क्षैतिज परास किस कोण पर प्राप्त होता है?' },
        options: { en: ['30°', '45°', '60°', '90°'], hi: ['30°', '45°', '60°', '90°'] },
        correctIndex: 1,
        explanation: { en: 'sin(2×45°) = sin(90°) = 1 (maximum).', hi: 'sin(2×45°) = sin(90°) = 1 (अधिकतम)।' }
      }
    ]
  },
  {
    id: 'lab-optics',
    engineId: 'refraction_optics',
    name: { en: 'Snell’s Law & Ray Refraction', hi: 'स्नेल का नियम और प्रकाश अपवर्तन' },
    category: 'Physics',
    boards: ['CBSE', 'RBSE'],
    classes: [8, 10, 12],
    chapterRef: { en: 'Light: Reflection & Refraction', hi: 'प्रकाश: परावर्तन तथा अपवर्तन' },
    integrationType: 'original_interactive',
    source: 'Arya Learning Ray Optics Lab (Original)',
    license: 'Original Independent Simulation (PhET Reference: CC BY-NC 4.0)',
    attribution: 'Original Snell’s law ray tracer; official PhET Bending Light linked externally.',
    externalUrl: 'https://phet.colorado.edu/en/simulations/bending-light',
    phetRepoName: 'bending-light',
    mobileSupported: true,
    offlineCapable: true,
    learningObjective: { en: 'Observe ray bending & Total Internal Reflection across Air, Water, and Glass.', hi: 'वायु, जल व काँच में किरण के मुड़ने तथा पूर्ण आंतरिक परावर्तन का अध्ययन।' },
    requiredConcepts: { en: ['Refractive Index n', 'Snell’s Law', 'Critical Angle'], hi: ['अपवर्तनांक n', 'स्नेल नियम', 'क्रांतिक कोण'] },
    instructions: {
      en: ['Select Medium 1 and Medium 2.', 'Adjust Angle of Incidence slider.', 'Observe refracted ray and Total Internal Reflection.'],
      hi: ['माध्यम 1 और माध्यम 2 चुनें।', 'आपतन कोण स्लाइडर बदलें।', 'अपवर्तित किरण व पूर्ण आंतरिक परावर्तन देखें।']
    },
    principle: { en: 'n₁ sin(θ₁) = n₂ sin(θ₂). When n₁ > n₂ beyond critical angle, Total Internal Reflection occurs.', hi: 'n₁ sin(θ₁) = n₂ sin(θ₂)। सघन से विरल में क्रांतिक कोण से अधिक पर पूर्ण आंतरिक परावर्तन होता है।' },
    conclusion: { en: 'Rays bend toward normal entering denser medium and away entering rarer medium.', hi: 'सघन माध्यम में जाने पर किरण अभिलंब की ओर झुकती है और विरल में दूर हटती है।' },
    quiz: [
      {
        id: 'lab-opt-q1',
        question: { en: 'When light travels from air into glass, it bends:', hi: 'जब प्रकाश वायु से काँच में जाता है, तो वह:' },
        options: { en: ['Away from normal', 'Towards normal', 'Straight without bending', 'Backwards'], hi: ['अभिलंब से दूर हटता है', 'अभिलंब की ओर झुकता है', 'सीधा निकलता है', 'वापस लौटता है'] },
        correctIndex: 1,
        explanation: { en: 'Glass is optically denser (n=1.5 > 1.0), so speed decreases and ray bends towards normal.', hi: 'काँच सघन माध्यम है, अतः किरण अभिलंब की ओर मुड़ती है।' }
      }
    ]
  },
  {
    id: 'lab-phet-natural-selection',
    engineId: 'pendulum_shm',
    name: { en: 'Simple Pendulum & SHM', hi: 'सरल लोलक एवं आवर्त गति' },
    category: 'Physics',
    boards: ['CBSE', 'RBSE'],
    classes: [9, 11],
    chapterRef: { en: 'Oscillations / Periodic Motion', hi: 'दोलन / आवर्त गति' },
    integrationType: 'original_interactive',
    source: 'Arya Learning Oscillations Lab (Original)',
    license: 'Original Independent Simulation (PhET Reference: CC BY-NC 4.0)',
    attribution: 'Original SHM Canvas model; official PhET Pendulum Lab linked externally.',
    externalUrl: 'https://phet.colorado.edu/en/simulations/pendulum-lab',
    phetRepoName: 'pendulum-lab',
    mobileSupported: true,
    offlineCapable: true,
    learningObjective: { en: 'Verify that Time Period T = 2π√(L/g) depends on length L and gravity g, not mass.', hi: 'सत्यापित करना कि आवर्तकाल T = 2π√(L/g) लंबाई L व गुरुत्व g पर निर्भर है, द्रव्यमान पर नहीं।' },
    requiredConcepts: { en: ['Time Period T', 'Frequency', 'Restoring Force'], hi: ['आवर्तकाल T', 'आवृत्ति', 'प्रत्यानयन बल'] },
    instructions: {
      en: ['Change Pendulum Length (0.5m – 2.4m) and Mass.', 'Notice Time Period changes with Length but stays constant with Mass.', 'Record observations in the table.'],
      hi: ['लोलक की लंबाई (0.5m – 2.4m) व द्रव्यमान बदलें।', 'देखें कि आवर्तकाल लंबाई से बदलता है पर द्रव्यमान से नहीं।', 'अवलोकन तालिका में मान दर्ज करें।']
    },
    principle: { en: 'T = 2π√(L/g). Mass cancels out in gravitational restoring torque.', hi: 'T = 2π√(L/g)। द्रव्यमान समीकरण में कट जाता है।' },
    conclusion: { en: 'Time period increases proportionally with √L and is independent of bob mass.', hi: 'आवर्तकाल √L के समानुपाती होता है और गोलक के द्रव्यमान से स्वतंत्र है।' },
    quiz: [
      {
        id: 'lab-pend-q1',
        question: { en: 'If pendulum length becomes 4 times, time period becomes:', hi: 'यदि लोलक की लंबाई 4 गुनी कर दें, तो आवर्तकाल:' },
        options: { en: ['Same', '2 times', '4 times', 'Half'], hi: ['समान रहेगा', '2 गुना', '4 गुना', 'आधा'] },
        correctIndex: 1,
        explanation: { en: 'T ∝ √L, so √4 = 2 times.', hi: 'T ∝ √L, अतः √4 = 2 गुना।' }
      }
    ]
  },
  {
    id: 'lab-ph-scale',
    engineId: 'ph_scale',
    name: { en: 'Acids, Bases & pH Scale Lab', hi: 'अम्ल, क्षार एवं pH स्केल प्रयोग' },
    category: 'Chemistry',
    boards: ['CBSE', 'RBSE'],
    classes: [8, 10, 11],
    chapterRef: { en: 'Acids, Bases and Salts', hi: 'अम्ल, क्षारक एवं लवण' },
    integrationType: 'original_interactive',
    source: 'Arya Learning Chemistry Lab (Original)',
    license: 'Original Independent Simulation (PhET Reference: CC BY-NC 4.0)',
    attribution: 'Original pH & dilution model; official PhET pH Scale linked externally.',
    externalUrl: 'https://phet.colorado.edu/en/simulations/ph-scale',
    phetRepoName: 'ph-scale',
    mobileSupported: true,
    offlineCapable: true,
    learningObjective: { en: 'Measure pH of common solutions, dilute with water, and inspect H⁺ vs OH⁻ balance.', hi: 'विभिन्न विलयनों का pH मापना, जल मिलाकर तनुकरण करना तथा H⁺ व OH⁻ आयन देखना।' },
    requiredConcepts: { en: ['pH = -log[H⁺]', 'Neutral pH = 7', 'Litmus Indicator'], hi: ['pH = -log[H⁺]', 'उदासीन pH = 7', 'लिटमस सूचक'] },
    instructions: {
      en: ['Pick a solution preset.', 'Adjust water dilution ratio.', 'Observe pH value and H⁺/OH⁻ particles.'],
      hi: ['कोई विलयन चुनें।', 'जल की मात्रा से तनुकरण बदलें।', 'pH मान व आयन अनुपात देखें।']
    },
    principle: { en: 'pH < 7 is acidic, pH = 7 is neutral, pH > 7 is basic. Dilution moves pH towards 7.', hi: 'pH < 7 अम्लीय, pH = 7 उदासीन और pH > 7 क्षारीय होता है।' },
    conclusion: { en: 'Adding water always shifts both acidic and basic pH closer toward neutral pH 7.', hi: 'जल मिलाने से अम्लीय व क्षारीय दोनों विलयन pH 7 की ओर अग्रसर होते हैं।' },
    quiz: [
      {
        id: 'lab-ph-q1',
        question: { en: 'Adding water to an acidic solution causes its pH to:', hi: 'अम्लीय विलयन में पानी मिलाने पर उसका pH:' },
        options: { en: ['Decrease towards 0', 'Increase towards 7', 'Become 14', 'Stay 1'], hi: ['0 की ओर घटता है', '7 की ओर बढ़ता है', '14 हो जाता है', '1 रहता है'] },
        correctIndex: 1,
        explanation: { en: 'Dilution lowers H⁺ concentration, raising pH closer to 7.', hi: 'तनुकरण से H⁺ सांद्रता घटती है और pH 7 के करीब आता है।' }
      }
    ]
  },
  {
    id: 'lab-states-matter',
    engineId: 'states_of_matter',
    name: { en: 'States of Matter & Particle Motion', hi: 'पदार्थ की अवस्थाएँ और कण गति' },
    category: 'Chemistry',
    boards: ['CBSE', 'RBSE'],
    classes: [8, 9, 11],
    chapterRef: { en: 'Matter in Our Surroundings / States of Matter', hi: 'हमारे आस-पास के पदार्थ' },
    integrationType: 'original_interactive',
    source: 'Arya Learning Kinetic Particle Sim (Original)',
    license: 'Original Independent Simulation (PhET Reference: CC BY-NC 4.0)',
    attribution: 'Original adaptive-particle simulation; PhET States of Matter linked externally.',
    externalUrl: 'https://phet.colorado.edu/en/simulations/states-of-matter-basics',
    phetRepoName: 'states-of-matter',
    mobileSupported: true,
    offlineCapable: true,
    learningObjective: { en: 'Switch between Solid, Liquid, and Gas and adjust temperature to observe kinetic energy.', hi: 'ठोस, द्रव व गैस अवस्थाओं में ताप परिवर्तन के साथ कणों की गतिज ऊर्जा देखना।' },
    requiredConcepts: { en: ['Kinetic Energy', 'Intermolecular Space', 'Phase Transition'], hi: ['गतिज ऊर्जा', 'अंतर-आण्विक स्थान', 'अवस्था परिवर्तन'] },
    instructions: {
      en: ['Select Solid, Liquid, or Gas preset.', 'Heat or Cool using the temperature slider.', 'Watch particle collisions and spacing.'],
      hi: ['ठोस, द्रव या गैस चुनें।', 'तापमान स्लाइडर से गर्म या ठंडा करें।', 'कणों के टकराव व दूरी का अवलोकन करें।']
    },
    principle: { en: 'Higher temperature increases average kinetic energy of molecules, overcoming intermolecular attraction.', hi: 'ताप बढ़ने से अणुओं की औसत गतिज ऊर्जा बढ़ती है।' },
    conclusion: { en: 'Solids vibrate in lattice, liquids slide freely, gases expand to fill the entire container.', hi: 'ठोस में कण कंपन करते हैं, द्रव में फिसलते हैं और गैस में पूरे पात्र में फैल जाते हैं।' },
    quiz: [
      {
        id: 'lab-som-q1',
        question: { en: 'Which state has maximum kinetic energy of particles?', hi: 'किस अवस्था में कणों की गतिज ऊर्जा सर्वाधिक होती है?' },
        options: { en: ['Solid', 'Liquid', 'Gas', 'All equal'], hi: ['ठोस', 'द्रव', 'गैस', 'सभी बराबर'] },
        correctIndex: 2,
        explanation: { en: 'Gas molecules move freely at highest speeds.', hi: 'गैस के अणु सर्वाधिक वेग से स्वतंत्र गति करते हैं।' }
      }
    ]
  },
  {
    id: 'lab-equation-balancer',
    engineId: 'equation_balancer',
    name: { en: 'Balancing Chemical Equations', hi: 'रासायनिक समीकरण संतुलन प्रयोग' },
    category: 'Chemistry',
    boards: ['CBSE', 'RBSE'],
    classes: [9, 10, 11],
    chapterRef: { en: 'Chemical Reactions & Equations', hi: 'रासायनिक अभिक्रियाएँ एवं समीकरण' },
    integrationType: 'original_interactive',
    source: 'Arya Learning Stoichiometry Lab (Original)',
    license: 'Original Independent Simulation (PhET Reference: CC BY-NC 4.0)',
    attribution: 'Original atom-count balance simulator; PhET Balancing Chemical Equations linked externally.',
    externalUrl: 'https://phet.colorado.edu/en/simulations/balancing-chemical-equations',
    phetRepoName: 'balancing-chemical-equations',
    mobileSupported: true,
    offlineCapable: true,
    learningObjective: { en: 'Satisfy Law of Conservation of Mass by balancing reactant and product coefficients.', hi: 'अभिकारक और उत्पाद के परमाणुओं की संख्या बराबर कर द्रव्यमान संरक्षण नियम सिद्ध करना।' },
    requiredConcepts: { en: ['Conservation of Mass', 'Stoichiometric Coefficients'], hi: ['द्रव्यमान संरक्षण नियम', 'रससमीकरणमितीय गुणांक'] },
    instructions: {
      en: ['Select a reaction.', 'Adjust coefficients until left and right atom counts match.'],
      hi: ['अभिक्रिया चुनें।', 'गुणांक बदलकर दोनों पक्षों के परमाणु बराबर करें।']
    },
    principle: { en: 'Atoms are neither created nor destroyed in a chemical reaction.', hi: 'रासायनिक अभिक्रिया में परमाणु न तो उत्पन्न होते हैं और न ही नष्ट।' },
    conclusion: { en: 'Balanced coefficients ensure equal mass of reactants and products.', hi: 'संतुलित गुणांक अभिकारक व उत्पाद का द्रव्यमान बराबर रखते हैं।' },
    quiz: [
      {
        id: 'lab-eq-q1',
        question: { en: 'Balanced form of H₂ + O₂ → H₂O is:', hi: 'H₂ + O₂ → H₂O का संतुलित रूप है:' },
        options: { en: ['H₂ + O₂ → 2H₂O', '2H₂ + O₂ → 2H₂O', '2H₂ + 2O₂ → 2H₂O', 'H₂ + 2O₂ → H₂O'], hi: ['H₂ + O₂ → 2H₂O', '2H₂ + O₂ → 2H₂O', '2H₂ + 2O₂ → 2H₂O', 'H₂ + 2O₂ → H₂O'] },
        correctIndex: 1,
        explanation: { en: '4 H atoms and 2 O atoms on both sides.', hi: 'दोनों ओर 4 H व 2 O परमाणु।' }
      }
    ]
  },
  {
    id: 'lab-cell-explorer',
    engineId: 'cell_explorer',
    name: { en: 'Interactive Plant & Animal Cell Lab', hi: 'पादप व जंतु कोशिका इंटरैक्टिव मॉडल' },
    category: 'Biology',
    boards: ['CBSE', 'RBSE'],
    classes: [8, 9, 11],
    chapterRef: { en: 'Cell Structure / Fundamental Unit of Life', hi: 'कोशिका संरचना / जीवन की मौलिक इकाई' },
    integrationType: 'original_interactive',
    source: 'Arya Learning Bio Explorer (Original)',
    license: 'Original Independent Simulation',
    attribution: 'Original HTML5 organelle inspection model created for Arya Learning.',
    mobileSupported: true,
    offlineCapable: true,
    learningObjective: { en: 'Switch between Plant and Animal cells and inspect organelles interactively.', hi: 'पादप व जंतु कोशिका के बीच स्विच कर प्रत्येक कोशिकांग का कार्य समझना।' },
    requiredConcepts: { en: ['Nucleus', 'Mitochondria', 'Chloroplast', 'Cell Wall'], hi: ['केंद्रक', 'माइटोकॉन्ड्रिया', 'हरितलवक', 'कोशिका भित्ति'] },
    instructions: {
      en: ['Toggle Plant vs Animal Cell.', 'Tap organelles on the canvas to inspect their structure and function.'],
      hi: ['पादप या जंतु कोशिका चुनें।', 'कैनवास पर किसी कोशिकांग पर टैप करें।']
    },
    principle: { en: 'Eukaryotic cells compartmentalize life processes into specialized membrane-bound organelles.', hi: 'यूकैरियोटिक कोशिकाओं में विभिन्न जैव क्रियाओं के लिए विशिष्ट झिल्लीयुक्त अंगक होते हैं।' },
    conclusion: { en: 'Plant cells uniquely contain rigid cell walls and chloroplasts for photosynthesis.', hi: 'पादप कोशिकाओं में विशिष्ट रूप से कोशिका भित्ति और हरितलवक होते हैं।' },
    quiz: [
      {
        id: 'lab-bio-q1',
        question: { en: 'Which organelle is present ONLY in plant cells (among these)?', hi: 'इनमें से कौन केवल पादप कोशिका में पाया जाता है?' },
        options: { en: ['Nucleus', 'Mitochondria', 'Chloroplast', 'Ribosome'], hi: ['केंद्रक', 'माइटोकॉन्ड्रिया', 'हरितलवक', 'राइबोसोम'] },
        correctIndex: 2,
        explanation: { en: 'Chloroplasts perform photosynthesis in plants.', hi: 'हरितलवक पादपों में प्रकाश संश्लेषण करते हैं।' }
      }
    ]
  },
  {
    id: 'lab-quadratic-graph',
    engineId: 'quadratic_grapher',
    name: { en: 'Interactive Quadratic Function Grapher', hi: 'द्विघात फलन ग्राफ प्रयोग' },
    category: 'Mathematics',
    boards: ['CBSE', 'RBSE'],
    classes: [9, 10, 11, 12],
    chapterRef: { en: 'Quadratic Equations / Functions', hi: 'द्विघात समीकरण / फलन' },
    integrationType: 'original_interactive',
    source: 'Arya Learning Math Plotter (Original)',
    license: 'Original Independent Simulation (PhET Reference: CC BY-NC 4.0)',
    attribution: 'Original HTML5 coordinate plotter; PhET Graphing Quadratics linked externally.',
    externalUrl: 'https://phet.colorado.edu/en/simulations/graphing-quadratics',
    phetRepoName: 'graphing-quadratics',
    mobileSupported: true,
    offlineCapable: true,
    learningObjective: { en: 'Vary coefficients a, b, c in y = ax² + bx + c and watch vertex, roots, and discriminant update live.', hi: 'y = ax² + bx + c में a, b, c बदलकर शीर्ष, मूल तथा विविक्तकर का लाइव प्रभाव देखना।' },
    requiredConcepts: { en: ['Parabola Vertex', 'Discriminant D', 'Real Roots'], hi: ['परवलय शीर्ष', 'विविक्तकर D', 'वास्तविक मूल'] },
    instructions: {
      en: ['Adjust sliders a, b, and c.', 'Watch parabola direction and x-axis root intersections.'],
      hi: ['a, b और c स्लाइडर बदलें।', 'परवलय की दिशा व x-अक्ष प्रतिच्छेद बिंदु देखें।']
    },
    principle: { en: 'Vertex lies at x = -b/(2a); real roots exist only when D ≥ 0.', hi: 'शीर्ष x = -b/(2a) पर होता है; वास्तविक मूल तभी मिलते हैं जब D ≥ 0 हो।' },
    conclusion: { en: 'The sign of a governs opening direction while discriminant D governs number of real roots.', hi: 'a का चिह्न खुलने की दिशा और विविक्तकर D वास्तविक मूलों की संख्या तय करता है।' },
    quiz: [
      {
        id: 'lab-math-q1',
        question: { en: 'If a < 0 in y = ax² + bx + c, the parabola opens:', hi: 'यदि y = ax² + bx + c में a < 0 हो, तो परवलय खुलता है:' },
        options: { en: ['Upward', 'Downward', 'Left', 'Becomes a line'], hi: ['ऊपर की ओर', 'नीचे की ओर', 'बाएँ', 'सरल रेखा'] },
        correctIndex: 1,
        explanation: { en: 'Negative leading coefficient flips the parabola downward.', hi: 'ऋणात्मक गुणांक परवलय को नीचे की ओर मोड़ता है।' }
      }
    ]
  },
  {
    id: 'lab-water-cycle',
    engineId: 'water_cycle',
    name: { en: 'Water Cycle & Climate Energy Lab', hi: 'जल चक्र एवं जलवायु ऊर्जा मॉडल' },
    category: 'Earth & Environment',
    boards: ['CBSE', 'RBSE'],
    classes: [8, 9, 10],
    chapterRef: { en: 'Natural Resources & Environment', hi: 'प्राकृतिक संसाधन व पर्यावरण' },
    integrationType: 'original_interactive',
    source: 'Arya Learning Earth Systems Model (Original)',
    license: 'Original Independent Simulation',
    attribution: 'Original environmental simulation created for Arya Learning.',
    mobileSupported: true,
    offlineCapable: true,
    learningObjective: { en: 'Adjust Solar Heat and Forest Cover to observe Evaporation, Condensation, and Precipitation.', hi: 'सौर ताप और वन आवरण बदलकर वाष्पीकरण, संघनन और वर्षण संतुलन समझना।' },
    requiredConcepts: { en: ['Evaporation', 'Transpiration', 'Condensation', 'Precipitation'], hi: ['वाष्पीकरण', 'वाष्पोत्सर्जन', 'संघनन', 'वर्षण'] },
    instructions: {
      en: ['Adjust Solar Intensity and Forest Cover %.', 'Observe cloud formation and rainfall rate.'],
      hi: ['सौर तीव्रता और हरियाली % बदलें।', 'बादल बनने और वर्षा की दर देखें।']
    },
    principle: { en: 'Solar radiation drives evaporation; vegetation enhances transpiration and groundwater recharge.', hi: 'सौर ऊर्जा वाष्पीकरण चलाती है और वनस्पति वर्षा जल को भूजल में संचित करती है।' },
    conclusion: { en: 'Higher forest cover supports sustained precipitation and groundwater conservation.', hi: 'अधिक वन आवरण वर्षा संतुलन और भूजल संरक्षण में सहायक है।' },
    quiz: [
      {
        id: 'lab-env-q1',
        question: { en: 'Water vapour cooling into cloud droplets is called:', hi: 'जलवाष्प का ठंडा होकर बादल की बूँदों में बदलना कहलाता है:' },
        options: { en: ['Evaporation', 'Condensation', 'Runoff', 'Sublimation'], hi: ['वाष्पीकरण', 'संघनन', 'अपवाह', 'ऊर्ध्वपातन'] },
        correctIndex: 1,
        explanation: { en: 'Gas turning into liquid droplets upon cooling is condensation.', hi: 'वाष्प का द्रव बूँदों में बदलना संघनन है।' }
      }
    ]
  }
];

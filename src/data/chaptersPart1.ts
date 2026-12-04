import { ChapterMaterial } from '../types';

export const CHAPTERS_PART_1: ChapterMaterial[] = [
  // 1. Class 8 CBSE Science: Cell — Structure and Functions
  {
    id: 'cbse-8-sci-ch8',
    board: 'CBSE',
    classLevel: 8,
    stream: 'General',
    subjectId: 'cbse-8-10-sci',
    chapterNumber: 8,
    title: { en: 'Cell — Structure and Functions', hi: 'कोशिका — संरचना एवं प्रकार्य' },
    contentStatus: 'complete',
    published: true,
    academicSession: '2025-26',
    sourceId: 'src-ncert',
    linkedLabId: 'lab-cell-explorer',
    estimatedMinutes: 30,
    videoDuration: '11:20',
    videoSummary: {
      en: 'Discovery of cells, prokaryotic vs eukaryotic cells, plant vs animal cell organelles, and microscopy.',
      hi: 'कोशिका की खोज, प्रोकैरियोटिक बनाम यूकैरियोटिक कोशिका, पादप व जंतु कोशिकांग तथा सूक्ष्मदर्शी अध्ययन।'
    },
    completeNotes: {
      en: `1. Discovery of the Cell\nIn 1665, Robert Hooke examined thin slices of cork under a self-designed microscope and observed honeycomb-like compartments, naming them "cells". Living cells were later observed in pond water by Antonie van Leeuwenhoek.\n\n2. Cell Number, Shape, and Size\nOrganisms made of a single cell (Amoeba, Paramecium) are unicellular; organisms made of billions of cells (humans, trees) are multicellular. Cell shape matches function: nerve cells are long and branched to transmit signals; red blood cells are spherical to flow easily; muscle cells are spindle-shaped to contract.\n\n3. Parts of a Eukaryotic Cell\n• Plasma Membrane: Thin, porous, selectively permeable outer boundary enclosing cytoplasm and nucleus.\n• Cell Wall (Plants only): Rigid outer layer of cellulose providing mechanical protection against temperature, wind, and moisture variations.\n• Cytoplasm: Jelly-like fluid between cell membrane and nucleus containing organelles such as Mitochondria (ATP powerhouse), Golgi bodies, Ribosomes, and Vacuoles.\n• Nucleus: Spherical control centre separated by a porous nuclear membrane, containing nucleolus and thread-like chromosomes carrying genes (hereditary DNA).\n\n4. Prokaryotic vs Eukaryotic Cells\nProkaryotes (bacteria, blue-green algae) lack a nuclear membrane; eukaryotes (plants, animals, fungi) possess a membrane-bound nucleus.`,
      hi: `1. कोशिका की खोज\nसन 1665 में रॉबर्ट हुक ने स्वनिर्मित सूक्ष्मदर्शी से कॉर्क की पतली परत का अवलोकन किया और मधुमक्खी के छत्ते जैसे प्रकोष्ठ देखे, जिन्हें उन्होंने "कोशिका" नाम दिया। बाद में एंटोनी वैन ल्यूवेनहॉक ने तालाब के जल में जीवित कोशिकाओं को देखा।\n\n2. कोशिकाओं की संख्या, आकृति और आकार\nएक कोशिका से बने जीव (अमीबा, पैरामीशियम) एककोशिकीय कहलाते हैं, जबकि अनेक कोशिकाओं वाले जीव (मनुष्य, वृक्ष) बहुकोशिकीय होते हैं। कोशिका की आकृति उसके कार्य के अनुसार होती है: तंत्रिका कोशिका संदेश संवहन हेतु लंबी व शाखित होती है; पेशी कोशिका संकुचन के लिए तर्कुरूपी होती है।\n\n3. यूकैरियोटिक कोशिका के प्रमुख भाग\n• कोशिका झिल्ली: चयनात्मक पारगम्य बाहरी आवरण जो कोशिका को आकार देती है और पदार्थों के आवागमन को नियंत्रित करती है।\n• कोशिका भित्ति (केवल पादपों में): सेल्यूलोज की बनी दृढ़ परत जो पौधों को ताप, वायु और नमी से सुरक्षा देती है।\n• कोशिका द्रव्य: झिल्ली व केंद्रक के बीच स्थित जेली जैसा द्रव, जिसमें माइटोकॉन्ड्रिया (ऊर्जा घर), गॉल्जीकाय, राइबोसोम व रिक्तिका जैसे कोशिकांग होते हैं।\n• केंद्रक: झिल्लीयुक्त नियंत्रण केंद्र जिसमें केंद्रिका और गुणसूत्र होते हैं। गुणसूत्रों पर स्थित जीन आनुवंशिक गुणों के वाहक होते हैं।\n\n4. प्रोकैरियोटिक बनाम यूकैरियोटिक\nजीवाणु व नील-हरित शैवाल में केंद्रक झिल्ली नहीं होती (प्रोकैरियोटिक), जबकि पादप व जंतु कोशिकाओं में सुसंगठित केंद्रक होता है (यूकैरियोटिक)।`
    },
    definitions: [
      { term: { en: 'Gene', hi: 'जीन' }, meaning: { en: 'Unit of inheritance located on chromosomes that transfers parental traits to offspring.', hi: 'गुणसूत्रों पर स्थित आनुवंशिकता की इकाई जो जनक से संतान में लक्षण पहुँचाती है।' } },
      { term: { en: 'Plastids', hi: 'लवक (प्लास्टिड)' }, meaning: { en: 'Coloured organelles in plant cells; green chloroplasts contain chlorophyll for photosynthesis.', hi: 'पादप कोशिका द्रव्य में पाए जाने वाले रंगीन कोशिकांग; हरितलवक में प्रकाश संश्लेषण हेतु क्लोरोफिल होता है।' } },
      { term: { en: 'Prokaryote', hi: 'प्रोकैरियोट' }, meaning: { en: 'Organism whose cells lack a well-defined nuclear membrane around genetic material.', hi: 'वे जीव जिनकी कोशिकाओं में आनुवंशिक पदार्थ के चारों ओर केंद्रक झिल्ली नहीं होती।' } }
    ],
    importantPoints: {
      en: [
        'Smallest cell: Mycoplasma (0.1 to 0.5 micrometre); Largest single cell: Ostrich egg (170 mm x 130 mm).',
        'Tissue is a group of similar cells performing a specific function.',
        'Genes control inheritance from parents to offspring.'
      ],
      hi: [
        'सबसे छोटी कोशिका: माइकोप्लाज्मा (0.1–0.5 माइक्रोमीटर); सबसे बड़ी कोशिका: शुतुरमुर्ग का अंडा (170 x 130 मिमी)।',
        'समान कार्य करने वाली विशिष्ट कोशिकाओं का समूह ऊतक कहलाता है।',
        'जीन माता-पिता से संतान में आनुवंशिक गुणों का संचरण करते हैं।'
      ]
    },
    formulas: [
      {
        name: { en: 'Microscope Magnification', hi: 'सूक्ष्मदर्शी आवर्धन' },
        expression: 'Total Magnification = Eyepiece Power × Objective Power',
        derivation: { en: 'If eyepiece is 10× and objective is 40×, total magnification equals 400×.', hi: 'यदि नेत्रिका 10× और अभिदृश्यक 40× है, तो कुल आवर्धन 400× होगा।' }
      }
    ],
    examples: [
      {
        title: { en: 'Microscopy Calculation', hi: 'सूक्ष्मदर्शी आवर्धन उदाहरण' },
        problem: { en: 'An onion cell measuring 0.05 mm is viewed at 200× magnification. Find apparent image size.', hi: '0.05 मिमी की प्याज कोशिका को 200× आवर्धन पर देखने पर आभासी आकार क्या होगा?' },
        solution: { en: 'Apparent size = 0.05 mm × 200 = 10 mm (1 cm).', hi: 'आभासी आकार = 0.05 मिमी × 200 = 10 मिमी (1 सेमी)।' }
      }
    ],
    diagramSpec: {
      title: { en: 'Eukaryotic Cell Structure', hi: 'यूकैरियोटिक कोशिका संरचना' },
      caption: { en: 'Plasma membrane enclosing cytoplasm, nucleus, mitochondria and plastids.', hi: 'कोशिका झिल्ली के भीतर कोशिका द्रव्य, केंद्रक, माइटोकॉन्ड्रिया व लवक।' },
      svgType: 'cell'
    },
    comparisonTable: {
      title: { en: 'Plant Cell vs Animal Cell', hi: 'पादप कोशिका बनाम जंतु कोशिका' },
      headers: { en: ['Feature', 'Plant Cell', 'Animal Cell'], hi: ['लक्षण', 'पादप कोशिका', 'जंतु कोशिका'] },
      rows: [
        { en: ['Cell Wall', 'Present (Cellulose)', 'Absent'], hi: ['कोशिका भित्ति', 'उपस्थित (सेल्यूलोज)', 'अनुपस्थित'] },
        { en: ['Chloroplasts', 'Present', 'Absent'], hi: ['हरितलवक', 'उपस्थित', 'अनुपस्थित'] },
        { en: ['Vacuole', 'Single large central vacuole', 'Several small vacuoles'], hi: ['रिक्तिका', 'एक बड़ी केंद्रीय रिक्तिका', 'अनेक छोटी रिक्तिकाएँ'] }
      ]
    },
    importantQA: [
      {
        kind: 'short',
        marks: 2,
        q: { en: 'Why do plant cells require a cell wall?', hi: 'पादप कोशिकाओं को कोशिका भित्ति की आवश्यकता क्यों होती है?' },
        a: { en: 'Plants cannot move to escape harsh wind, high temperature, or moisture changes; the rigid cell wall protects their cells.', hi: 'पौधे तेज हवा, ताप और नमी के बदलाव से बचने हेतु चल नहीं सकते, इसलिए दृढ़ कोशिका भित्ति उन्हें सुरक्षा देती है।' }
      },
      {
        kind: 'long',
        marks: 5,
        q: { en: 'Explain the structure and functions of the Nucleus.', hi: 'केंद्रक की संरचना और कार्यों का विस्तार से वर्णन कीजिए।' },
        a: { en: 'The nucleus is a spherical body separated from cytoplasm by a porous nuclear membrane that regulates material exchange. Inside lies the nucleolus and thread-like chromosomes carrying DNA and genes. It acts as the control centre for cell growth, metabolism, and inheritance.', hi: 'केंद्रक गोलाकार संरचना है जो छिद्रयुक्त केंद्रक झिल्ली द्वारा कोशिका द्रव्य से अलग रहती है। इसके भीतर केंद्रिका तथा गुणसूत्र होते हैं जिन पर आनुवंशिक जीन स्थित होते हैं। यह कोशिका की सभी जैविक क्रियाओं और आनुवंशिकता का नियंत्रण केंद्र है।' }
      }
    ],
    mcqs: [
      {
        id: 'c8-cell-1',
        question: { en: 'Who coined the term "cell" in 1665?', hi: '1665 में "कोशिका" शब्द किसने दिया?' },
        options: { en: ['Robert Brown', 'Robert Hooke', 'Charles Darwin', 'Louis Pasteur'], hi: ['रॉबर्ट ब्राउन', 'रॉबर्ट हुक', 'चार्ल्स डार्विन', 'लुई पाश्चर'] },
        correctIndex: 1,
        explanation: { en: 'Robert Hooke observed cork compartments in 1665.', hi: 'रॉबर्ट हुक ने 1665 में कॉर्क के प्रकोष्ठों को कोशिका कहा।' }
      },
      {
        id: 'c8-cell-2',
        question: { en: 'Which organism is unicellular?', hi: 'निम्न में से कौन एककोशिकीय जीव है?' },
        options: { en: ['Amoeba', 'Frog', 'Mango tree', 'Earthworm'], hi: ['अमीबा', 'मेंढक', 'आम का पेड़', 'केंचुआ'] },
        correctIndex: 0,
        explanation: { en: 'Amoeba performs all life functions in a single cell.', hi: 'अमीबा एक ही कोशिका में सभी जैव क्रियाएँ करता है।' }
      }
    ],
    practiceQuestions: {
      en: ['Draw labelled diagrams of plant and animal cells and list three differences.', 'Explain why nerve cells are long and branched.'],
      hi: ['पादप व जंतु कोशिका के नामांकित चित्र बनाकर तीन अंतर लिखिए।', 'स्पष्ट कीजिए कि तंत्रिका कोशिका लंबी और शाखित क्यों होती है।']
    },
    shortNotes: {
      en: ['Cell = structural & functional unit of life.', 'Nucleus controls activities; chromosomes carry genes.', 'Cell wall & chloroplasts exist in plants, not animals.'],
      hi: ['कोशिका जीवन की संरचनात्मक व क्रियात्मक इकाई है।', 'केंद्रक नियंत्रण कक्ष है; गुणसूत्र जीन के वाहक हैं।', 'कोशिका भित्ति व हरितलवक केवल पादपों में होते हैं।']
    },
    quickRevision: {
      en: ['1665: Robert Hooke', 'Prokaryote: Bacteria', 'Eukaryote: Plant & Animal'],
      hi: ['1665: रॉबर्ट हुक', 'प्रोकैरियोट: जीवाणु', 'यूकैरियोट: पादप व जंतु']
    }
  },

  // 2. Class 8 RBSE Science: Crop Production & Chemical Effects (RBSE Vigyan)
  {
    id: 'rbse-8-sci-ch1',
    board: 'RBSE',
    classLevel: 8,
    stream: 'General',
    subjectId: 'rbse-8-10-sci',
    chapterNumber: 1,
    title: { en: 'Crop Production and Management', hi: 'फसल उत्पादन एवं प्रबंध' },
    contentStatus: 'complete',
    published: true,
    academicSession: '2025-26',
    sourceId: 'src-rbse',
    estimatedMinutes: 28,
    videoDuration: '10:40',
    videoSummary: {
      en: 'RBSE Class 8 agricultural practices: Kharif vs Rabi crops, soil preparation, irrigation methods, and grain storage.',
      hi: 'आरबीएसई कक्षा 8 कृषि पद्धतियाँ: खरीफ व रबी फसलें, मिट्टी तैयार करना, सिंचाई विधियाँ व भंडारण।'
    },
    completeNotes: {
      en: `1. Crop Seasons in Rajasthan & India\n• Kharif Crops (June–September, rainy season): Paddy, maize, soyabean, groundnut, cotton.\n• Rabi Crops (October–March, winter season): Wheat, gram, pea, mustard, linseed.\n\n2. Seven Basic Agricultural Practices\n(1) Preparation of Soil: Ploughing/tilling loosens soil so roots breathe and earthworms add humus.\n(2) Sowing: Selecting healthy seeds using a seed drill for uniform depth and spacing.\n(3) Adding Manure and Fertilisers: Organic manure improves soil texture and water retention; chemical fertilisers (Urea, NPK) supply concentrated N, P, K.\n(4) Irrigation: Traditional (Moat, Rahat) vs Modern water-saving systems — Sprinkler (uneven land) and Drip System (fruit plants & Rajasthan arid regions).\n(5) Protection from Weeds: Removal of unwanted plants (2,4-D weedicide or khurpi).\n(6) Harvesting & Threshing: Cutting mature crops and separating grain from chaff.\n(7) Storage: Sun-drying grains below 14% moisture and storing in silos/granaries with neem leaves.`,
      hi: `1. भारत व राजस्थान की प्रमुख फसल ऋतुएँ\n• खरीफ फसल (जून–सितंबर, वर्षा ऋतु): धान, मक्का, सोयाबीन, मूँगफली, कपास।\n• रबी फसल (अक्टूबर–मार्च, शीत ऋतु): गेहूँ, चना, मटर, सरसों, अलसी।\n\n2. कृषि की सात प्रमुख पद्धतियाँ\n(1) मिट्टी तैयार करना: जुताई से मिट्टी पोली होती है जिससे जड़ें श्वसन कर पाती हैं और केंचुए ह्यूमस बनाते हैं।\n(2) बुआई: सीड ड्रिल द्वारा स्वस्थ बीजों को समान गहराई व दूरी पर बोना।\n(3) खाद एवं उर्वरक देना: जैविक खाद से मिट्टी की जलधारण क्षमता बढ़ती है, जबकि यूरिया व NPK जैसे उर्वरक पोषक तत्व देते हैं।\n(4) सिंचाई: पारंपरिक (मोट, रहट) बनाम आधुनिक जल-बचत विधियाँ — छिड़काव तंत्र (असमतल भूमि) तथा ड्रिप तंत्र (फलदार पौधे व राजस्थान के शुष्क क्षेत्र)।\n(5) खरपतवार से सुरक्षा: खुरपी या 2,4-D खरपतवारनाशी द्वारा अवांछित पौधे हटाना।\n(6) कटाई व थ्रेशिंग: पकी फसल काटकर भूसे से दाने अलग करना।\n(7) भंडारण: बीजों को धूप में सुखाकर नीम की पत्तियों के साथ साइलो या भंडारगृहों में सुरक्षित रखना।`
    },
    definitions: [
      { term: { en: 'Weeds', hi: 'खरपतवार' }, meaning: { en: 'Undesirable plants that grow naturally alongside crops and compete for water, nutrients, and sunlight.', hi: 'फसल के साथ उगने वाले अवांछित पौधे जो जल, पोषक तत्व और प्रकाश के लिए प्रतिस्पर्धा करते हैं।' } },
      { term: { en: 'Drip Irrigation', hi: 'ड्रिप (टपक) सिंचाई' }, meaning: { en: 'Modern irrigation delivering water drop by drop directly near plant roots with minimal wastage.', hi: 'आधुनिक विधि जिसमें जल बूँद-बूँद करके सीधे पौधों की जड़ों के पास दिया जाता है।' } }
    ],
    importantPoints: {
      en: ['Crop rotation with legumes (Rhizobium bacteria in root nodules) replenishes soil nitrogen naturally.'],
      hi: ['फलीदार फसलों के साथ फसल चक्रण करने से राइजोबियम जीवाणु मिट्टी में नाइट्रोजन की पुनःपूर्ति करते हैं।']
    },
    formulas: [
      {
        name: { en: 'Moisture Safety Threshold', hi: 'भंडारण नमी मानक' },
        expression: 'Safe Grain Moisture < 14%',
        derivation: { en: 'Freshly harvested grains have ~25–30% moisture; drying prevents fungal spoilage.', hi: 'ताजा कटी फसल में 25–30% नमी होती है; सुखाने से फफूँद व कीट नहीं लगते।' }
      }
    ],
    examples: [
      {
        title: { en: 'Water Saving in Drip System', hi: 'ड्रिप सिंचाई में जल बचत' },
        problem: { en: 'If flood irrigation uses 10,000 L for an orchard and drip saves 60%, how much water does drip use?', hi: 'यदि सामान्य सिंचाई में 10,000 लीटर जल लगता है और ड्रिप से 60% बचत होती है, तो ड्रिप में कितना जल लगेगा?' },
        solution: { en: 'Water used = 40% of 10,000 L = 4,000 L (saving 6,000 L).', hi: 'प्रयुक्त जल = 10,000 का 40% = 4,000 लीटर (6,000 लीटर की बचत)।' }
      }
    ],
    diagramSpec: {
      title: { en: 'Nitrogen & Plant Nutrition Cycle', hi: 'पादप पोषण एवं कोशिका चक्र' },
      caption: { en: 'Root absorption of water & minerals fuels leaf photosynthesis.', hi: 'जड़ों द्वारा जल व खनिज अवशोषण प्रकाश संश्लेषण में सहायक है।' },
      svgType: 'cell'
    },
    comparisonTable: {
      title: { en: 'Fertiliser vs Organic Manure', hi: 'उर्वरक बनाम जैविक खाद' },
      headers: { en: ['Property', 'Fertiliser', 'Manure'], hi: ['गुण', 'उर्वरक', 'खाद'] },
      rows: [
        { en: ['Origin', 'Man-made inorganic salt (Factory)', 'Natural decomposition of cattle dung & plant waste'], hi: ['स्रोत', 'फैक्ट्री में निर्मित अकार्बनिक लवण', 'गोबर व पादप अपशिष्ट का प्राकृतिक अपघटन'] },
        { en: ['Humus', 'Provides no humus', 'Adds rich humus to soil'], hi: ['ह्यूमस', 'मिट्टी को ह्यूमस नहीं मिलता', 'मिट्टी को भरपूर ह्यूमस मिलता है'] }
      ]
    },
    importantQA: [
      {
        kind: 'short',
        marks: 2,
        q: { en: 'Why are earthworms called friends of the farmer?', hi: 'केंचुओं को किसान का मित्र क्यों कहा जाता है?' },
        a: { en: 'They turn and loosen soil and add humus.', hi: 'ये मिट्टी को पलटकर पोला बनाते हैं और ह्यूमस बढ़ाते हैं।' }
      },
      {
        kind: 'long',
        marks: 4,
        q: { en: 'Compare Sprinkler and Drip irrigation methods.', hi: 'छिड़काव तंत्र और ड्रिप तंत्र सिंचाई विधियों की तुलना कीजिए।' },
        a: { en: 'Sprinkler sprays water like rain via rotating nozzles and suits uneven sandy land. Drip delivers drops directly to roots and is ideal for fruit orchards and water-scarce regions.', hi: 'छिड़काव तंत्र में घूमते नोजल से वर्षा की तरह पानी छिड़का जाता है जो असमतल व बलुई भूमि के लिए श्रेष्ठ है। ड्रिप तंत्र में जड़ों पर बूँद-बूँद जल गिरता है जो जल-अभाव वाले क्षेत्रों में उत्तम है।' }
      }
    ],
    mcqs: [
      {
        id: 'r8-crop-1',
        question: { en: 'Which is a Rabi crop?', hi: 'निम्न में से कौन रबी की फसल है?' },
        options: { en: ['Paddy', 'Maize', 'Wheat', 'Cotton'], hi: ['धान', 'मक्का', 'गेहूँ', 'कपास'] },
        correctIndex: 2,
        explanation: { en: 'Wheat is sown in winter (October–March).', hi: 'गेहूँ शीत ऋतु (रबी) की फसल है।' }
      }
    ],
    practiceQuestions: {
      en: ['List five differences between fertilisers and manure.', 'Explain why Kharif crops cannot be grown in winter in Rajasthan.'],
      hi: ['उर्वरक व खाद में पाँच अंतर लिखिए।', 'स्पष्ट कीजिए कि खरीफ फसल को शीत ऋतु में क्यों नहीं उगाया जा सकता।']
    },
    shortNotes: {
      en: ['Kharif = Monsoon; Rabi = Winter.', 'Seed drill ensures uniform depth & spacing.', 'Drip system minimizes evaporation loss.'],
      hi: ['खरीफ = वर्षा; रबी = शीत ऋतु।', 'सीड ड्रिल से बीज समान गहराई पर गिरते हैं।', 'ड्रिप तंत्र से जल का वाष्पीकरण व्यर्थ नहीं होता।']
    },
    quickRevision: {
      en: ['Kharif: Paddy, Maize', 'Rabi: Wheat, Mustard', 'Bacteria: Rhizobium'],
      hi: ['खरीफ: धान, मक्का', 'रबी: गेहूँ, सरसों', 'जीवाणु: राइजोबियम']
    }
  },

  // 3. Class 9 CBSE Science: Matter in Our Surroundings
  {
    id: 'cbse-9-sci-ch1',
    board: 'CBSE',
    classLevel: 9,
    stream: 'General',
    subjectId: 'cbse-8-10-sci',
    chapterNumber: 1,
    title: { en: 'Matter in Our Surroundings', hi: 'हमारे आस-पास के पदार्थ' },
    contentStatus: 'complete',
    published: true,
    academicSession: '2025-26',
    sourceId: 'src-ncert',
    linkedLabId: 'lab-states-matter',
    estimatedMinutes: 35,
    videoDuration: '13:10',
    videoSummary: {
      en: 'Particle nature of matter, Solid/Liquid/Gas properties, latent heat, sublimation, and evaporation cooling.',
      hi: 'पदार्थ के कणों के अभिलक्षण, ठोस-द्रव-गैस अवस्थाएँ, गुप्त ऊष्मा, ऊर्ध्वपातन और वाष्पीकरण से शीतलता।'
    },
    completeNotes: {
      en: `1. Characteristics of Particles of Matter\n• Particles of matter have spaces between them (sugar dissolves in water without raising volume).\n• Particles are continuously moving (diffusion increases with temperature due to higher kinetic energy).\n• Particles attract each other (strongest in solids, intermediate in liquids, weakest in gases).\n\n2. States of Matter & Interconversion\nMatter exists in Solid (fixed shape & volume), Liquid (fixed volume, flows), and Gas (highly compressible, fills container). Changing temperature or pressure converts one state into another.\n\n3. Latent Heat & Sublimation\nDuring melting at 0°C (273.15 K) or boiling at 100°C (373.15 K), temperature stays constant because supplied heat (Latent Heat) overcomes intermolecular attraction. Sublimation converts solid directly into gas (camphor, naphthalene, dry ice).\n\n4. Evaporation\nSurface phenomenon below boiling point. Rate increases with surface area, temperature, wind speed, and lower humidity. Evaporation causes cooling because escaping molecules absorb latent heat from surroundings.`,
      hi: `1. पदार्थ के कणों के अभिलक्षण\n• पदार्थ के कणों के बीच रिक्त स्थान होता है (जल में चीनी घुलने पर जल स्तर नहीं बढ़ता)।\n• कण निरंतर गतिशील रहते हैं (ताप बढ़ने पर गतिज ऊर्जा व विसरण की दर बढ़ती है)।\n• कण एक-दूसरे को आकर्षित करते हैं (ठोस में सर्वाधिक, द्रव में मध्यम, गैस में न्यूनतम)।\n\n2. पदार्थ की अवस्थाएँ एवं अवस्था परिवर्तन\nठोस (निश्चित आकार व आयतन), द्रव (निश्चित आयतन, बहने का गुण) तथा गैस (अत्यधिक संपीड्य)। ताप या दाब बदलकर अवस्था परिवर्तित की जा सकती है।\n\n3. गुप्त ऊष्मा और ऊर्ध्वपातन\nगलनांक (0°C = 273.15 K) या क्वथनांक (100°C = 373.15 K) पर अवस्था बदलते समय ताप स्थिर रहता है क्योंकि दी गई ऊष्मा (गुप्त ऊष्मा) कणों के आकर्षण बल को तोड़ती है। ऊर्ध्वपातन में ठोस सीधे गैस में बदलता है (कपूर, नैफ्थलीन, शुष्क बर्फ)।\n\n4. वाष्पीकरण से शीतलता\nक्वथनांक से कम ताप पर द्रव का वाष्प बनना वाष्पीकरण है। यह सतही क्षेत्रफल, ताप व वायु की गति बढ़ने तथा आर्द्रता घटने से बढ़ता है और आस-पास से गुप्त ऊष्मा लेकर शीतलता उत्पन्न करता है।`
    },
    definitions: [
      { term: { en: 'Latent Heat of Fusion', hi: 'संगलन की प्रसुप्त ऊष्मा' }, meaning: { en: 'Heat energy required to change 1 kg of solid into liquid at atmospheric pressure at its melting point.', hi: 'वायुमंडलीय दाब पर 1 किग्रा ठोस को उसके गलनांक पर द्रव में बदलने हेतु आवश्यक ऊष्मा।' } },
      { term: { en: 'Sublimation', hi: 'ऊर्ध्वपातन' }, meaning: { en: 'Direct change of solid into gas (or gas to solid) without passing through the liquid state.', hi: 'द्रव अवस्था में आए बिना ठोस का सीधे गैस में (या गैस से ठोस में) बदलना।' } }
    ],
    importantPoints: {
      en: ['Steam at 100°C causes more severe burns than boiling water at 100°C due to extra latent heat of vaporisation.', 'Cotton clothes absorb sweat and expose it to air for rapid evaporative cooling.'],
      hi: ['100°C की भाप में 100°C के उबलते जल से अधिक ऊर्जा (वाष्पन की गुप्त ऊष्मा) होती है।', 'सूती कपड़े पसीना सोखकर वाष्पीकरण द्वारा शरीर को ठंडक देते हैं।']
    },
    formulas: [
      {
        name: { en: 'Kelvin–Celsius Conversion', hi: 'केल्विन–सेल्सियस रूपांतरण' },
        expression: 'T(K) = t(°C) + 273.15',
        derivation: { en: '0°C corresponds to 273.15 K (rounded to 273 K in Class 9 numericals).', hi: '0°C का मान 273.15 K (कक्षा 9 के प्रश्नों में लगभग 273 K) होता है।' }
      }
    ],
    examples: [
      {
        title: { en: 'Convert Temperatures', hi: 'तापमान रूपांतरण' },
        problem: { en: 'Convert (a) 300 K to °C and (b) 25°C to Kelvin.', hi: '(a) 300 K को °C में तथा (b) 25°C को केल्विन में बदलें।' },
        solution: { en: '(a) 300 - 273 = 27°C; (b) 25 + 273 = 298 K.', hi: '(a) 300 - 273 = 27°C; (b) 25 + 273 = 298 K।' }
      }
    ],
    diagramSpec: {
      title: { en: 'Kinetic Particle Spacing', hi: 'कण गतिज अंतराल मॉडल' },
      caption: { en: 'Tightly packed atoms gain energy when heated.', hi: 'ताप बढ़ने पर कणों की गतिज ऊर्जा व दूरी बढ़ती है।' },
      svgType: 'atom'
    },
    comparisonTable: {
      title: { en: 'Boiling vs Evaporation', hi: 'क्वथन बनाम वाष्पीकरण' },
      headers: { en: ['Aspect', 'Boiling', 'Evaporation'], hi: ['आधार', 'क्वथन', 'वाष्पीकरण'] },
      rows: [
        { en: ['Nature', 'Bulk phenomenon', 'Surface phenomenon'], hi: ['प्रकृति', 'समष्टि परिघटना', 'सतही परिघटना'] },
        { en: ['Temperature', 'Occurs only at fixed boiling point', 'Occurs at any temperature below boiling point'], hi: ['तापमान', 'केवल निश्चित क्वथनांक पर', 'क्वथनांक से नीचे किसी भी ताप पर'] }
      ]
    },
    importantQA: [
      {
        kind: 'short',
        marks: 2,
        q: { en: 'Why does a desert cooler cool better on a hot dry day?', hi: 'गर्म व शुष्क दिन में कूलर अधिक ठंडा क्यों करता है?' },
        a: { en: 'High temperature and low humidity increase the rate of evaporation, absorbing more heat.', hi: 'उच्च ताप व कम आर्द्रता के कारण वाष्पीकरण की दर बढ़ जाती है जिससे अधिक शीतलता मिलती है।' }
      },
      {
        kind: 'long',
        marks: 4,
        q: { en: 'Explain why temperature remains constant during change of state.', hi: 'अवस्था परिवर्तन के समय पदार्थ का तापमान स्थिर क्यों रहता है?' },
        a: { en: 'All supplied heat energy is used up in overcoming the forces of attraction between particles rather than raising their kinetic energy, so the thermometer reading stays constant.', hi: 'दी गई संपूर्ण ऊष्मा ऊर्जा कणों की गतिज ऊर्जा बढ़ाने के बजाय उनके बीच के आकर्षण बल को तोड़ने में व्यय हो जाती है, अतः तापमान स्थिर रहता है।' }
      }
    ],
    mcqs: [
      {
        id: 'c9-m-1',
        question: { en: 'SI unit of temperature is:', hi: 'तापमान का SI मात्रक क्या है?' },
        options: { en: ['Celsius', 'Fahrenheit', 'Kelvin', 'Joule'], hi: ['सेल्सियस', 'फ़ारेनहाइट', 'केल्विन', 'जूल'] },
        correctIndex: 2,
        explanation: { en: 'Kelvin (K) is the SI unit of temperature.', hi: 'केल्विन (K) तापमान का SI मात्रक है।' }
      }
    ],
    practiceQuestions: {
      en: ['Give reasons: (a) Naphthalene balls disappear with time. (b) We smell hot sizzling food from metres away.'],
      hi: ['कारण बताइए: (a) नैफ्थलीन की गोलियाँ समय के साथ गायब हो जाती हैं। (b) गरम खाने की गंध दूर से ही आ जाती है।']
    },
    shortNotes: {
      en: ['K = °C + 273', 'Evaporation causes cooling', 'Sublimation skips liquid phase'],
      hi: ['K = °C + 273', 'वाष्पीकरण से शीतलता', 'ऊर्ध्वपातन में द्रव अवस्था नहीं आती']
    },
    quickRevision: {
      en: ['0°C = 273 K', '100°C = 373 K', 'Dry ice = solid CO₂'],
      hi: ['0°C = 273 K', '100°C = 373 K', 'शुष्क बर्फ = ठोस CO₂']
    }
  },

  // 4. Class 10 CBSE Science: Electricity & Ohm's Law
  {
    id: 'cbse-10-sci-ch11',
    board: 'CBSE',
    classLevel: 10,
    stream: 'General',
    subjectId: 'cbse-8-10-sci',
    chapterNumber: 11,
    title: { en: 'Electricity & Ohm’s Law', hi: 'विद्युत और ओम का नियम' },
    contentStatus: 'complete',
    published: true,
    academicSession: '2025-26',
    sourceId: 'src-cbse-acad',
    linkedLabId: 'lab-ohms-law',
    estimatedMinutes: 40,
    videoDuration: '15:20',
    videoSummary: {
      en: 'Electric current, potential difference, Ohm’s Law derivation, series & parallel combinations, Joule heating, and electric power.',
      hi: 'विद्युत धारा, विभवांतर, ओम का नियम, श्रेणी व समानांतर संयोजन, जूल तापन तथा विद्युत शक्ति।'
    },
    completeNotes: {
      en: `1. Electric Current and Potential Difference\nElectric current I = Q / t (1 Ampere = 1 C / 1 s), measured by an Ammeter in series. Potential difference V = W / Q (1 Volt = 1 J / 1 C), measured by a Voltmeter in parallel.\n\n2. Ohm’s Law & Resistance\nAt constant temperature, V ∝ I ⇒ V = I·R. Resistance R = ρ·L / A depends on length L, area A, material resistivity ρ (Ω·m), and temperature. Alloys (Nichrome) have high resistivity and resist oxidation, making them ideal for heaters.\n\n3. Combination of Resistors\n• Series: Same current I flows through every resistor; V = V₁ + V₂ + V₃ ⇒ R_s = R₁ + R₂ + R₃.\n• Parallel: Same voltage V across each branch; I = I₁ + I₂ + I₃ ⇒ 1/R_p = 1/R₁ + 1/R₂ + 1/R₃.\n\n4. Heating Effect & Electric Power\nHeat H = VIt = I²Rt = (V²/R)t. Electric Power P = VI = I²R = V²/R (Watt). Commercial energy unit: 1 kWh = 3.6 × 10⁶ J.`,
      hi: `1. विद्युत धारा एवं विभवांतर\nविद्युत धारा I = Q / t (1 ऐम्पियर = 1 कूलॉम / 1 सेकंड), जिसे श्रेणीक्रम में ऐमीटर से मापते हैं। विभवांतर V = W / Q (1 वोल्ट = 1 जूल / 1 कूलॉम), जिसे समानांतर में वोल्टमीटर से मापते हैं।\n\n2. ओम का नियम एवं प्रतिरोध\nनियत ताप पर V ∝ I ⇒ V = I·R। प्रतिरोध R = ρ·L / A चालक की लंबाई, अनुप्रस्थ क्षेत्रफल, प्रतिरोधकता ρ (Ω·m) व ताप पर निर्भर करता है।\n\n3. प्रतिरोधकों का संयोजन\n• श्रेणीक्रम: सभी में समान धारा बहती है; R_s = R₁ + R₂ + R₃।\n• पार्श्वक्रम (समानांतर): प्रत्येक शाखा पर समान विभवांतर रहता है; 1/R_p = 1/R₁ + 1/R₂ + 1/R₃।\n\n4. तापीय प्रभाव व विद्युत शक्ति\nऊष्मा H = I²Rt = VIt। शक्ति P = VI = I²R = V²/R (वाट)। व्यावसायिक मात्रक: 1 kWh = 3.6 × 10⁶ जूल।`
    },
    definitions: [
      { term: { en: '1 Ohm', hi: '1 ओम' }, meaning: { en: 'Resistance when 1 V across a conductor drives 1 A current.', hi: 'जब 1 V विभवांतर से 1 A धारा प्रवाहित हो, तब प्रतिरोध 1 ओम होता है।' } },
      { term: { en: '1 Kilowatt-hour', hi: '1 किलोवाट-घंटा' }, meaning: { en: 'Commercial unit of electrical energy equal to 3.6 × 10⁶ J.', hi: 'विद्युत ऊर्जा का व्यावसायिक मात्रक जो 3.6 × 10⁶ जूल के बराबर है।' } }
    ],
    importantPoints: {
      en: ['Tungsten (MP 3380°C) is used for bulb filaments; fuse wires have low melting point and connect in series with live wire.'],
      hi: ['बल्ब तंतु में टंगस्टन (गलनांक 3380°C) तथा फ्यूज तार में कम गलनांक की मिश्रधातु श्रेणीक्रम में लगती है।']
    },
    formulas: [
      { name: { en: 'Ohm’s Law', hi: 'ओम का नियम' }, expression: 'V = I × R', derivation: { en: 'V/I = constant R at fixed temperature.', hi: 'नियत ताप पर V/I = स्थिरांक R।' } },
      { name: { en: 'Parallel Equivalent', hi: 'समानांतर तुल्य प्रतिरोध' }, expression: '1/R_p = 1/R₁ + 1/R₂ + 1/R₃', derivation: { en: 'Derived from I = I₁ + I₂ + I₃ with I = V/R.', hi: 'I = I₁ + I₂ + I₃ में I = V/R रखने पर प्राप्त।' } }
    ],
    examples: [
      {
        title: { en: 'Equivalent Resistance & Power', hi: 'तुल्य प्रतिरोध व शक्ति गणना' },
        problem: { en: 'Two 6 Ω resistors are connected in parallel across a 12 V battery. Find total current and power.', hi: 'दो 6 Ω प्रतिरोधक 12 V बैटरी से समानांतर जुड़े हैं। कुल धारा व शक्ति ज्ञात करें।' },
        solution: { en: '1/Rp = 1/6 + 1/6 = 2/6 ⇒ Rp = 3 Ω. I = 12/3 = 4 A. Power P = V×I = 12×4 = 48 W.', hi: 'Rp = 3 Ω। धारा I = 12/3 = 4 A। शक्ति P = 12×4 = 48 W।' }
      }
    ],
    diagramSpec: {
      title: { en: 'Ohm’s Law Verification Circuit', hi: 'ओम नियम सत्यापन परिपथ' },
      caption: { en: 'Series ammeter, parallel voltmeter across R.', hi: 'श्रेणी में ऐमीटर व समानांतर में वोल्टमीटर।' },
      svgType: 'circuit'
    },
    comparisonTable: {
      title: { en: 'Series vs Parallel Circuits', hi: 'श्रेणी बनाम समानांतर परिपथ' },
      headers: { en: ['Feature', 'Series', 'Parallel'], hi: ['गुण', 'श्रेणीक्रम', 'समानांतर क्रम'] },
      rows: [
        { en: ['Current', 'Same through all', 'Divides among branches'], hi: ['धारा', 'सभी में समान', 'शाखाओं में बँटती है'] },
        { en: ['Voltage', 'Divides across resistors', 'Same across all branches'], hi: ['विभवांतर', 'प्रतिरोधों में बँटता है', 'सभी में समान'] }
      ]
    },
    importantQA: [
      {
        kind: 'short',
        marks: 2,
        q: { en: 'Why is an ammeter connected in series?', hi: 'ऐमीटर को श्रेणीक्रम में क्यों जोड़ा जाता है?' },
        a: { en: 'It has very low resistance so all circuit current passes through it without altering total current.', hi: 'इसका प्रतिरोध अत्यंत कम होता है जिससे परिपथ की पूरी धारा बिना बदले इससे गुजरती है।' }
      },
      {
        kind: 'long',
        marks: 5,
        q: { en: 'Derive R_s = R₁ + R₂ + R₃ for series resistors and state two disadvantages of series domestic wiring.', hi: 'श्रेणीक्रम के लिए R_s = R₁ + R₂ + R₃ व्युत्पन्न करें व घरेलू वायरिंग में इसकी दो हानियाँ लिखें।' },
        a: { en: 'In series, V = V₁+V₂+V₃ ⇒ IR_s = IR₁+IR₂+IR₃ ⇒ R_s = R₁+R₂+R₃. Disadvantages: (1) One fused appliance breaks the whole circuit. (2) Different appliances cannot get independent switches or full 220V.', hi: 'श्रेणीक्रम में V = V₁+V₂+V₃ ⇒ R_s = R₁+R₂+R₃। हानियाँ: (1) एक उपकरण खराब होने पर पूरा परिपथ बंद हो जाता है। (2) सभी उपकरणों को अलग स्विच व पूरा 220V नहीं मिलता।' }
      }
    ],
    mcqs: [
      {
        id: 'c10-e-1',
        question: { en: 'SI unit of electrical resistivity is:', hi: 'विद्युत प्रतिरोधकता का SI मात्रक है:' },
        options: { en: ['Ω', 'Ω·m', 'V/m', 'W'], hi: ['Ω', 'Ω·m', 'V/m', 'W'] },
        correctIndex: 1,
        explanation: { en: 'ρ = R·A/L has unit Ω·m.', hi: 'ρ = R·A/L का मात्रक Ω·m है।' }
      }
    ],
    practiceQuestions: {
      en: ['Calculate the monthly bill for a 400 W refrigerator running 8 hours/day for 30 days at ₹5/kWh.'],
      hi: ['400 W का फ्रिज प्रतिदिन 8 घंटे 30 दिन तक चलता है। ₹5 प्रति यूनिट की दर से बिल ज्ञात करें।']
    },
    shortNotes: {
      en: ['I = Q/t, V = W/Q, V = IR', 'H = I²Rt, P = VI', '1 kWh = 3.6×10⁶ J'],
      hi: ['I = Q/t, V = W/Q, V = IR', 'H = I²Rt, P = VI', '1 kWh = 3.6×10⁶ J']
    },
    quickRevision: {
      en: ['Series: R increases', 'Parallel: R decreases', '1 electron = 1.6×10⁻¹⁹ C'],
      hi: ['श्रेणी: R बढ़ता है', 'समानांतर: R घटता है', '1 इलेक्ट्रॉन = 1.6×10⁻¹⁹ C']
    }
  },

  // 5. Class 10 CBSE Maths: Quadratic Equations
  {
    id: 'cbse-10-math-ch4',
    board: 'CBSE',
    classLevel: 10,
    stream: 'General',
    subjectId: 'cbse-8-10-math',
    chapterNumber: 4,
    title: { en: 'Quadratic Equations', hi: 'द्विघात समीकरण' },
    contentStatus: 'complete',
    published: true,
    academicSession: '2025-26',
    sourceId: 'src-cbse-acad',
    linkedLabId: 'lab-quadratic-graph',
    estimatedMinutes: 35,
    videoDuration: '14:45',
    videoSummary: {
      en: 'Standard form, factorisation by splitting middle term, quadratic formula, and discriminant nature of roots.',
      hi: 'मानक रूप, गुणनखंड विधि, द्विघाती सूत्र और विविक्तकर द्वारा मूलों की प्रकृति।'
    },
    completeNotes: {
      en: `1. Standard Form\nAny equation of the form ax² + bx + c = 0 where a, b, c ∈ ℝ and a ≠ 0 is a quadratic equation.\n\n2. Methods of Solution\n• Factorisation: Split bx into p·x + q·x such that p + q = b and p·q = a·c.\n• Quadratic Formula (Sridharacharya): x = [-b ± √(b² - 4ac)] / (2a).\n\n3. Nature of Roots via Discriminant D = b² - 4ac\n• D > 0: Two distinct real roots.\n• D = 0: Two equal real roots (x = -b / 2a).\n• D < 0: No real roots.`,
      hi: `1. मानक रूप\nax² + bx + c = 0 (जहाँ a, b, c वास्तविक संख्याएँ हैं और a ≠ 0) द्विघात समीकरण कहलाता है।\n\n2. हल करने की विधियाँ\n• गुणनखंड विधि: मध्य पद bx को ऐसे दो पदों में तोड़ें जिनका योग b तथा गुणनफल a·c हो।\n• द्विघाती सूत्र (श्रीधराचार्य सूत्र): x = [-b ± √(b² - 4ac)] / (2a)।\n\n3. विविक्तकर D = b² - 4ac से मूलों की प्रकृति\n• D > 0: दो भिन्न वास्तविक मूल।\n• D = 0: दो बराबर वास्तविक मूल (x = -b / 2a)।\n• D < 0: कोई वास्तविक मूल नहीं।`
    },
    definitions: [
      { term: { en: 'Discriminant', hi: 'विविक्तकर' }, meaning: { en: 'Expression D = b² - 4ac determining whether roots are distinct, equal, or non-real.', hi: 'व्यंजक D = b² - 4ac जो मूलों की प्रकृति निर्धारित करता है।' } }
    ],
    importantPoints: {
      en: ['Always verify that the coefficient of x² does not vanish (a ≠ 0) after simplifying an equation.'],
      hi: ['सरल करने के बाद सदैव जाँचें कि x² का गुणांक a ≠ 0 रहे।']
    },
    formulas: [
      {
        name: { en: 'Quadratic Formula', hi: 'द्विघाती सूत्र' },
        expression: 'x = (-b ± √(b² - 4ac)) / 2a',
        derivation: { en: 'Obtained by completing the square on ax² + bx + c = 0.', hi: 'ax² + bx + c = 0 को पूर्ण वर्ग बनाने की विधि से प्राप्त।' }
      }
    ],
    examples: [
      {
        title: { en: 'Find k for Equal Roots', hi: 'बराबर मूलों के लिए k ज्ञात करें' },
        problem: { en: 'Find k if 2x² + kx + 3 = 0 has two equal real roots.', hi: 'यदि 2x² + kx + 3 = 0 के दो बराबर मूल हों, तो k ज्ञात करें।' },
        solution: { en: 'For equal roots, D = 0 ⇒ k² - 4(2)(3) = 0 ⇒ k² = 24 ⇒ k = ±2√6.', hi: 'D = 0 ⇒ k² - 24 = 0 ⇒ k = ±2√6।' }
      }
    ],
    diagramSpec: {
      title: { en: 'Parabola & Roots on X-Axis', hi: 'परवलय व X-अक्ष पर मूल' },
      caption: { en: 'Real roots appear where y = ax² + bx + c cuts the x-axis.', hi: 'वास्तविक मूल वहाँ मिलते हैं जहाँ परवलय x-अक्ष को काटता है।' },
      svgType: 'equation'
    },
    comparisonTable: {
      title: { en: 'Discriminant Cases', hi: 'विविक्तकर स्थितियाँ' },
      headers: { en: ['Condition', 'Roots', 'Graph Crossing X-Axis'], hi: ['स्थिति', 'मूल', 'X-अक्ष प्रतिच्छेद'] },
      rows: [
        { en: ['D > 0', '2 distinct real roots', 'Cuts at 2 points'], hi: ['D > 0', '2 भिन्न वास्तविक मूल', '2 बिंदुओं पर काटता है'] },
        { en: ['D = 0', '2 equal real roots', 'Touches at 1 vertex'], hi: ['D = 0', '2 बराबर वास्तविक मूल', '1 बिंदु पर स्पर्श'] },
        { en: ['D < 0', 'No real roots', 'Never touches x-axis'], hi: ['D < 0', 'कोई वास्तविक मूल नहीं', 'x-अक्ष को नहीं छूता'] }
      ]
    },
    importantQA: [
      {
        kind: 'short',
        marks: 2,
        q: { en: 'Check whether (x+1)² = 2(x-3) is a quadratic equation.', hi: 'जाँच कीजिए कि (x+1)² = 2(x-3) द्विघात समीकरण है या नहीं।' },
        a: { en: 'x² + 2x + 1 = 2x - 6 ⇒ x² + 7 = 0. Since a = 1 ≠ 0, yes it is quadratic.', hi: 'x² + 7 = 0 (a = 1 ≠ 0), अतः यह द्विघात समीकरण है।' }
      },
      {
        kind: 'long',
        marks: 4,
        q: { en: 'A train travels 360 km at uniform speed. If speed had been 5 km/h more, it takes 1 hour less. Find speed.', hi: 'एक रेलगाड़ी 360 किमी एकसमान चाल से तय करती है। चाल 5 किमी/घंटा अधिक होती तो 1 घंटा कम लगता। चाल ज्ञात करें।' },
        a: { en: '360/x - 360/(x+5) = 1 ⇒ x² + 5x - 1800 = 0 ⇒ (x+45)(x-40)=0 ⇒ x = 40 km/h.', hi: '360/x - 360/(x+5) = 1 ⇒ x² + 5x - 1800 = 0 ⇒ चाल = 40 किमी/घंटा।' }
      }
    ],
    mcqs: [
      {
        id: 'c10-q-1',
        question: { en: 'Roots of x² - 7x + 12 = 0 are:', hi: 'x² - 7x + 12 = 0 के मूल हैं:' },
        options: { en: ['3, 4', '-3, -4', '2, 6', '1, 12'], hi: ['3, 4', '-3, -4', '2, 6', '1, 12'] },
        correctIndex: 0,
        explanation: { en: '(x - 3)(x - 4) = 0 gives x = 3, 4.', hi: '(x - 3)(x - 4) = 0 से x = 3, 4।' }
      }
    ],
    practiceQuestions: {
      en: ['Solve 3x² - 2√6 x + 2 = 0 using factorisation.'],
      hi: ['गुणनखंड विधि से 3x² - 2√6 x + 2 = 0 हल कीजिए।']
    },
    shortNotes: {
      en: ['Standard form: ax² + bx + c = 0', 'D = b² - 4ac'],
      hi: ['मानक रूप: ax² + bx + c = 0', 'विविक्तकर D = b² - 4ac']
    },
    quickRevision: {
      en: ['D ≥ 0 for real roots', 'Roots = (-b ± √D)/2a'],
      hi: ['वास्तविक मूलों हेतु D ≥ 0', 'मूल = (-b ± √D)/2a']
    }
  },

  // 6. Class 10 RBSE Science: Light — Reflection & Refraction
  {
    id: 'rbse-10-sci-ch9',
    board: 'RBSE',
    classLevel: 10,
    stream: 'General',
    subjectId: 'rbse-8-10-sci',
    chapterNumber: 9,
    title: { en: 'Light: Reflection and Refraction', hi: 'प्रकाश: परावर्तन तथा अपवर्तन' },
    contentStatus: 'complete',
    published: true,
    academicSession: '2025-26',
    sourceId: 'src-rbse',
    linkedLabId: 'lab-optics',
    estimatedMinutes: 38,
    videoDuration: '14:00',
    videoSummary: {
      en: 'RBSE Class 10 spherical mirrors, ray diagrams, mirror formula, Snell’s law, lens formula and dioptre power.',
      hi: 'आरबीएसई कक्षा 10 गोलीय दर्पण, किरण आरेख, दर्पण सूत्र, स्नेल नियम, लेंस सूत्र और डाइऑप्टर क्षमता।'
    },
    completeNotes: {
      en: `1. Reflection at Spherical Mirrors\nConcave mirror converges parallel rays at Principal Focus (F); convex mirror diverges them. Focal length f = R / 2.\n\n2. Mirror Formula & Magnification\n1/f = 1/v + 1/u, where u is always negative by New Cartesian Sign Convention. Magnification m = h'/h = -v/u (negative for real inverted images, positive for virtual erect images).\n\n3. Refraction & Snell’s Law\nLight bends due to speed change between media: sin(i)/sin(r) = n₂₁ = v₁/v₂. Lens formula: 1/f = 1/v - 1/u. Lens power P = 1/f (in metres), measured in Dioptre (D).`,
      hi: `1. गोलीय दर्पणों से परावर्तन\nअवतल दर्पण समानांतर किरणों को मुख्य फोकस (F) पर अभिसरित करता है और उत्तल दर्पण अपसरित करता है। फोकस दूरी f = R / 2।\n\n2. दर्पण सूत्र एवं आवर्धन\n1/f = 1/v + 1/u (नयी कार्तीय चिह्न परिपाटी में u सदैव ऋणात्मक)। आवर्धन m = h'/h = -v/u (वास्तविक व उल्टे प्रतिबिंब हेतु ऋणात्मक)।\n\n3. अपवर्तन व स्नेल का नियम\nदो माध्यमों में चाल बदलने से प्रकाश मुड़ता है: sin(i)/sin(r) = n₂₁। लेंस सूत्र: 1/f = 1/v - 1/u। लेंस क्षमता P = 1/f (मीटर में), मात्रक डाइऑप्टर (D)।`
    },
    definitions: [
      { term: { en: '1 Dioptre', hi: '1 डाइऑप्टर' }, meaning: { en: 'Power of a lens with focal length 1 metre.', hi: '1 मीटर फोकस दूरी वाले लेंस की क्षमता।' } }
    ],
    importantPoints: {
      en: ['Convex mirror is used as rear-view mirror because it always forms erect images with wide field of view.', 'Concave mirrors are used in vehicle headlights and solar furnaces.'],
      hi: ['उत्तल दर्पण का उपयोग वाहनों के पश्च-दृश्य दर्पण में होता है क्योंकि यह सीधा प्रतिबिंब व विस्तृत दृष्टि क्षेत्र देता है।', 'अवतल दर्पण का उपयोग हेडलाइट व सौर भट्टियों में होता है।']
    },
    formulas: [
      { name: { en: 'Mirror Formula', hi: 'दर्पण सूत्र' }, expression: '1/f = 1/v + 1/u', derivation: { en: 'Connects focal length f, image distance v, object distance u.', hi: 'f, v व u के मध्य संबंध।' } },
      { name: { en: 'Lens Formula', hi: 'लेंस सूत्र' }, expression: '1/f = 1/v - 1/u', derivation: { en: 'Used for thin convex and concave lenses.', hi: 'पतले उत्तल व अवतल लेंस हेतु लागू।' } }
    ],
    examples: [
      {
        title: { en: 'Lens Power Numerical', hi: 'लेंस क्षमता आंकिक प्रश्न' },
        problem: { en: 'Find focal length of a lens of power -2.0 D. What type of lens is this?', hi: '-2.0 D क्षमता वाले लेंस की फोकस दूरी ज्ञात कर लेंस का प्रकार बताइए।' },
        solution: { en: 'f = 1/P = 1/(-2.0) = -0.5 m = -50 cm. Negative f indicates a Concave (diverging) lens.', hi: 'f = 1/(-2.0) = -0.5 मी = -50 सेमी। यह अवतल लेंस है।' }
      }
    ],
    diagramSpec: {
      title: { en: 'Convex Lens Refraction', hi: 'उत्तल लेंस अपवर्तन आरेख' },
      caption: { en: 'Parallel rays focus at F₂.', hi: 'समानांतर किरणें F₂ पर फोकस होती हैं।' },
      svgType: 'optics'
    },
    comparisonTable: {
      title: { en: 'Convex vs Concave Lens', hi: 'उत्तल बनाम अवतल लेंस' },
      headers: { en: ['Property', 'Convex Lens', 'Concave Lens'], hi: ['गुण', 'उत्तल लेंस', 'अवतल लेंस'] },
      rows: [
        { en: ['Shape', 'Thicker at middle', 'Thicker at edges'], hi: ['आकार', 'बीच में मोटा', 'किनारों पर मोटा'] },
        { en: ['Power', 'Positive (+D)', 'Negative (-D)'], hi: ['क्षमता', 'धनात्मक (+D)', 'ऋणात्मक (-D)'] }
      ]
    },
    importantQA: [
      {
        kind: 'short',
        marks: 2,
        q: { en: 'What is meant by refractive index of diamond = 2.42?', hi: 'हीरे का अपवर्तनांक 2.42 होने का क्या अर्थ है?' },
        a: { en: 'Ratio of speed of light in vacuum to speed of light in diamond is 2.42.', hi: 'निर्वात में प्रकाश की चाल और हीरे में प्रकाश की चाल का अनुपात 2.42 है।' }
      },
      {
        kind: 'long',
        marks: 4,
        q: { en: 'A 2 cm tall object is placed 15 cm before a convex lens of f = 10 cm. Find image position, nature and height.', hi: '10 सेमी फोकस दूरी के उत्तल लेंस से 15 सेमी दूर रखी 2 सेमी ऊँची वस्तु के प्रतिबिंब की स्थिति, प्रकृति व आकार ज्ञात करें।' },
        a: { en: '1/v = 1/10 + 1/(-15) = 1/30 ⇒ v = +30 cm (real & inverted). m = v/u = 30/(-15) = -2 ⇒ height h′ = -4 cm.', hi: 'v = +30 सेमी (वास्तविक व उल्टा)। आवर्धन m = -2 ⇒ प्रतिबिंब ऊँचाई = 4 सेमी।' }
      }
    ],
    mcqs: [
      {
        id: 'r10-l-1',
        question: { en: 'Magnification produced by a rear-view mirror in vehicles is:', hi: 'वाहनों के पश्च-दृश्य दर्पण द्वारा उत्पन्न आवर्धन होता है:' },
        options: { en: ['Less than 1', 'More than 1', 'Equal to 1', 'Negative'], hi: ['1 से कम', '1 से अधिक', '1 के बराबर', 'ऋणात्मक'] },
        correctIndex: 0,
        explanation: { en: 'Convex mirror always forms a diminished erect image (0 < m < 1).', hi: 'उत्तल दर्पण सदैव छोटा व सीधा प्रतिबिंब (m < 1) बनाता है।' }
      }
    ],
    practiceQuestions: {
      en: ['Draw all six ray diagram cases for a concave mirror.'],
      hi: ['अवतल दर्पण द्वारा प्रतिबिंब निर्माण की सभी छह स्थितियों के किरण आरेख बनाइए।']
    },
    shortNotes: {
      en: ['Mirror: 1/f = 1/v + 1/u', 'Lens: 1/f = 1/v - 1/u', 'Snell: n = sin i / sin r'],
      hi: ['दर्पण: 1/f = 1/v + 1/u', 'लेंस: 1/f = 1/v - 1/u', 'स्नेल: n = sin i / sin r']
    },
    quickRevision: {
      en: ['f = R/2', 'P = 1/f (m)', 'n = c/v'],
      hi: ['f = R/2', 'P = 1/f (मी)', 'n = c/v']
    }
  }
];

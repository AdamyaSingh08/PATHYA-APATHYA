import type { ReferenceSource } from '../types/ayurveda';

/**
 * Editable knowledge-base references.
 * Important: Only authentic classical texts and established institutional dietary
 * resources are listed with honest scope descriptions. No fabricated verse numbers,
 * page numbers, or synthetic research DOIs are used.
 */
export const referencesData: ReferenceSource[] = [
  {
    id: 'ref-charaka',
    type: 'classical',
    title: {
      en: 'Charaka Samhita (Sutrasthana & Chikitsasthana)',
      hi: 'चरक संहिता (सूत्रस्थान एवं चिकित्सास्थान)',
    },
    authorOrBody: {
      en: 'Agnivesha; redacted by Charaka and Dridhabala',
      hi: 'अग्निवेश; चरक एवं दृढ़बल द्वारा प्रतिसंस्कृत',
    },
    scopeNote: {
      en: 'Foundational classical treatise outlining Shad-Rasa (six tastes), Ahara-vidhi (rules of eating), Pathya–Apathya concepts, Agni, and conceptual descriptions of Prameha, Pandu, and Grahani.',
      hi: 'षड्रस, आहार-विधि, पथ्य–अपथ्य, अग्नि तथा प्रमेह, पांडु और ग्रहणी जैसी अवधारणाओं का वर्णन करने वाला मूल शास्त्रीय आयुर्वेदिक ग्रंथ।',
    },
    verificationNote: {
      en: 'Used here for general conceptual definitions (Pathya, Matra, Samskara, Prameha/Pandu context). Specific verse citations are intentionally omitted until cross-checked against a critical Sanskrit edition.',
      hi: 'यहाँ सामान्य वैचारिक परिभाषाओं के लिए उपयोग किया गया है। प्रामाणिक संस्करण से मिलान के बिना विशिष्ट श्लोक संख्याएँ नहीं जोड़ी गई हैं।',
    },
  },
  {
    id: 'ref-ashtanga',
    type: 'classical',
    title: {
      en: 'Ashtanga Hridaya',
      hi: 'अष्टांग हृदय',
    },
    authorOrBody: {
      en: 'Acharya Vagbhata',
      hi: 'आचार्य वाग्भट',
    },
    scopeNote: {
      en: 'Widely studied classical compendium covering Dinacharya (daily regimen), Ritucharya (seasonal diet), Dravyadi Vijnana (food and herb qualities), and principles of digestive balance.',
      hi: 'दिनचर्या, ऋतुचर्या, द्रव्यादि विज्ञान और पाचन संतुलन के सिद्धांतों को संक्षेप में प्रस्तुत करने वाला प्रमुख शास्त्रीय ग्रंथ।',
    },
    verificationNote: {
      en: 'Referenced at a conceptual level for seasonal guidance, Virya/Vipaka explanations, and light vs. heavy food qualities.',
      hi: 'ऋतुचर्या, वीर्य/विपाक और लघु-गुरु गुणों की सामान्य व्याख्या हेतु संदर्भित।',
    },
  },
  {
    id: 'ref-bhavaprakasha',
    type: 'classical',
    title: {
      en: 'Bhavaprakasha Nighantu',
      hi: 'भावप्रकाश निघंटु',
    },
    authorOrBody: {
      en: 'Bhavamishra (16th century classical lexicon)',
      hi: 'भावमिश्र (16वीं शताब्दी का शास्त्रीय निघंटु)',
    },
    scopeNote: {
      en: 'Classical Ayurvedic materia medica and food lexicon (Dhanya, Shaka, Phala, Haritakyadi, and Kritanna vargas) documenting traditional Rasa, Guna, Virya, and Vipaka attributes of culinary grains, pulses, spices, and fruits.',
      hi: 'धान्य, शाक, फल और हरीतक्यादि वर्गों के अंतर्गत अनाज, दालों, मसालों और फलों के रस, गुण, वीर्य और विपाक का वर्णन करने वाला ग्रंथ।',
    },
    verificationNote: {
      en: 'Used for general traditional Dravyaguna orientation of common Indian kitchen ingredients; variations exist across Nighantu commentators.',
      hi: 'सामान्य भारतीय रसोई के द्रव्यों के पारंपरिक गुण-धर्म के संदर्भ हेतु; विभिन्न टीकाओं में कुछ भिन्नताएँ संभव हैं।',
    },
  },
  {
    id: 'ref-sushruta',
    type: 'classical',
    title: {
      en: 'Sushruta Samhita (Sutrasthana — Annapana Vidhi)',
      hi: 'सुश्रुत संहिता (सूत्रस्थान — अन्नपान विधि)',
    },
    authorOrBody: {
      en: 'Acharya Sushruta',
      hi: 'आचार्य सुश्रुत',
    },
    scopeNote: {
      en: 'Classical surgical and medical compendium containing detailed classifications of foods, water, dairy products, legumes, and post-meal digestive effects.',
      hi: 'आहार वर्गों, जल, दुग्ध उत्पादों, दालों और भोजन के पाचन प्रभावों का विस्तृत विवरण।',
    },
    verificationNote: {
      en: 'Consulted conceptually for Takra (buttermilk), Yava (barley), and general fluid/food compatibility themes.',
      hi: 'तक्र (छाछ), यव (जौ) और सामान्य आहार-संगति की अवधारणाओं हेतु संदर्भित।',
    },
  },
  {
    id: 'ref-icmr-nin',
    type: 'modern',
    title: {
      en: 'Dietary Guidelines for Indians & Indian Food Composition Tables (IFCT)',
      hi: 'भारतीयों के लिए आहार दिशानिर्देश एवं भारतीय खाद्य संरचना तालिकाएँ (ICMR-NIN)',
    },
    authorOrBody: {
      en: 'ICMR – National Institute of Nutrition (Hyderabad, India)',
      hi: 'भारतीय आयुर्विज्ञान अनुसंधान परिषद – राष्ट्रीय पोषण संस्थान (ICMR-NIN)',
    },
    scopeNote: {
      en: 'Authoritative public nutritional reference for macronutrients, dietary fiber, iron/vitamin C bioavailability, sodium moderation, and balanced Indian plate patterns.',
      hi: 'मैक्रोन्यूट्रिएंट्स, आहारीय फाइबर, आयरन-विटामिन सी अवशोषण और संतुलित भारतीय थाली के लिए प्रामाणिक पोषण संदर्भ।',
    },
    verificationNote: {
      en: 'Nutrient values shown in Food Explorer are rounded educational approximations based on typical raw/edible Indian food composition patterns; exact values vary by cultivar and cooking method.',
      hi: 'आहार कोश में दिए गए पोषण मान शैक्षिक अनुमान हैं; फसल की किस्म और पकाने की विधि के अनुसार अंतर हो सकता है।',
    },
    url: 'https://www.nin.res.in/',
  },
  {
    id: 'ref-who-nutrition',
    type: 'modern',
    title: {
      en: 'WHO Healthy Diet & Non-Communicable Disease Nutrition Guidance',
      hi: 'विश्व स्वास्थ्य संगठन (WHO) स्वस्थ आहार एवं पोषण दिशानिर्देश',
    },
    authorOrBody: {
      en: 'World Health Organization (WHO)',
      hi: 'विश्व स्वास्थ्य संगठन (WHO)',
    },
    scopeNote: {
      en: 'Global public health consensus on limiting free sugars, excess sodium, and trans/saturated fats while increasing dietary fiber, whole grains, legumes, and potassium-rich produce.',
      hi: 'अतिरिक्त शर्करा, सोडियम और संतृप्त वसा को सीमित करने तथा साबुत अनाज, दालों और रेशेदार आहार को बढ़ाने संबंधी वैश्विक दिशानिर्देश।',
    },
    verificationNote: {
      en: 'Used for general modern nutrition principles across Type 2 Diabetes, Hypertension, and Dyslipidemia summaries.',
      hi: 'मधुमेह, उच्च रक्तचाप और डिस्लिपिडेमिया की आधुनिक पोषण व्याख्या हेतु उपयोग किया गया।',
    },
    url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet',
  },
  {
    id: 'ref-editorial-note',
    type: 'editorial',
    title: {
      en: 'PATHYA–APATHYA Educational Synthesis & Sample Knowledge Base',
      hi: 'पथ्य–अपथ्य शैक्षिक संकलन एवं नमूना ज्ञान कोष',
    },
    authorOrBody: {
      en: 'Project Editorial Architecture (Editable Local JSON/TS Modules)',
      hi: 'परियोजना संपादकीय संरचना (संपादन योग्य स्थानीय डेटा मॉड्यूल)',
    },
    scopeNote: {
      en: 'Condition-wise mappings, sample meal plans, quiz explanations, and chatbot responses are structured educational syntheses intended to demonstrate how traditional Ayurvedic reasoning and modern nutrition can be studied side by side.',
      hi: 'स्थिति-आधारित आहार वर्गीकरण, नमूना आहार योजना, प्रश्नोत्तरी और संवाद उत्तर पारंपरिक और आधुनिक दृष्टिकोण को साथ समझने के लिए तैयार किए गए शैक्षिक उदाहरण हैं।',
    },
    verificationNote: {
      en: 'Maintainers can update or peer-review entries directly inside src/data/foods.ts, src/data/conditions.ts, and src/data/references.ts.',
      hi: 'अनुरक्षक src/data/ की फाइलों में सीधे सामग्री को अद्यतन और विशेषज्ञ-समीक्षित कर सकते हैं।',
    },
  },
];

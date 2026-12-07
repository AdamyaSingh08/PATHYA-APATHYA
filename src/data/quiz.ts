import type { QuizQuestion } from '../types/ayurveda';

export const quizQuestionsData: QuizQuestion[] = [
  {
    id: 'q1',
    topic: { en: 'Core Principle', hi: 'मूल सिद्धांत' },
    question: {
      en: 'What does Ayurveda mean when it describes a food as "Pathya"?',
      hi: 'आयुर्वेद में किसी भोजन को "पथ्य" कहने का क्या अर्थ है?',
    },
    options: [
      { en: 'A food that is universally healthy for every person at all times', hi: 'एक ऐसा भोजन जो हर समय हर व्यक्ति के लिए समान रूप से लाभकारी हो' },
      { en: 'A food that supports tissue nourishment and digestive balance in a specific context without aggravating Doshas', hi: 'एक ऐसा भोजन जो किसी विशेष स्थिति में दोषों को बढ़ाए बिना पोषण व पाचन का समर्थन करे' },
      { en: 'Any expensive herbal supplement or bitter tonic', hi: 'कोई भी महँगा हर्बल सप्लीमेंट या कड़वा टॉनिक' },
      { en: 'Only raw, uncooked fruits and vegetables', hi: 'केवल कच्चे फल और सब्ज़ियाँ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Pathya is always contextual—depending on digestive fire (Agni), condition, quantity (Matra), preparation (Samskara), and season (Ritu).',
      hi: 'पथ्य सदैव परिस्थिति-आधारित होता है—जो व्यक्ति की अग्नि, स्वास्थ्य स्थिति, मात्रा, पकाने की विधि और ऋतु पर निर्भर करता है।',
    },
    sourceNote: {
      en: 'Charaka Samhita conceptual framework (Ahara-vidhi & Pathya)',
      hi: 'चरक संहिता की आहार-विधि व पथ्य अवधारणा',
    },
  },
  {
    id: 'q2',
    topic: { en: 'Rasa vs. Vipaka', hi: 'रस बनाम विपाक' },
    question: {
      en: 'Amla (Indian gooseberry) tastes sour on the tongue, yet why does Ayurveda generally classify it as cooling and soothing rather than acid-aggravating like vinegar?',
      hi: 'आँवला स्वाद में खट्टा होने के बावजूद सिरके की तरह अम्लता बढ़ाने के बजाय प्रायः शीतल व सौम्य क्यों माना जाता है?',
    },
    options: [
      { en: 'Because it has Shita Virya (cooling potency) and Madhura Vipaka (sweet post-digestive effect)', hi: 'क्योंकि इसका वीर्य शीत और विपाक (पाचन के बाद का प्रभाव) मधुर होता है' },
      { en: 'Because it contains zero Vitamin C', hi: 'क्योंकि इसमें विटामिन सी नहीं होता' },
      { en: 'Because it is heavy and oily (Guru-Snigdha)', hi: 'क्योंकि यह भारी और चिकना होता है' },
      { en: 'Because it is always boiled in sugar syrup', hi: 'क्योंकि इसे हमेशा चाशनी में पकाया जाता है' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Amla is a classic example where taste (Amla Rasa) differs from thermal potency (Shita Virya) and post-digestive effect (Madhura Vipaka). Still, concentrated raw sour juice on an empty ulcerated stomach can sting.',
      hi: 'आँवला रस में अम्ल होते हुए भी शीत वीर्य और मधुर विपाक वाला है। हालांकि खाली पेट बहुत खट्टा कच्चा रस संवेदनशील पेट में चुभ सकता है।',
    },
    sourceNote: {
      en: 'Bhavaprakasha Nighantu · Dravyaguna orientation',
      hi: 'भावप्रकाश निघंटु · द्रव्यगुण सिद्धांत',
    },
  },
  {
    id: 'q3',
    topic: { en: 'Dairy & Samskara', hi: 'दही एवं संस्कार' },
    question: {
      en: 'How does freshly churned, diluted spiced buttermilk (Takra) differ from thick whole curd (Dahi) eaten at night?',
      hi: 'ताज़ी मथी हुई पतली छाछ (तक्र) और रात में खाए गए गाढ़े दही (दधि) में क्या मुख्य अंतर है?',
    },
    options: [
      { en: 'There is no difference; both are equally heavy', hi: 'कोई अंतर नहीं है; दोनों समान रूप से भारी हैं' },
      { en: 'Churning with water and cumin turns heavy Abhishyandi curd into light (Laghu), gut-supportive Takra', hi: 'पानी और जीरे के साथ मथने से भारी दही हल्के (लघु) और पाचक तक्र में बदल जाता है' },
      { en: 'Buttermilk is always high in saturated fat while curd is fat-free', hi: 'छाछ में अधिक संतृप्त वसा होती है और दही वसा-रहित होता है' },
      { en: 'Takra should only be drunk boiling hot', hi: 'तक्र को हमेशा उबालकर पीना चाहिए' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Samskara (processing) transforms food qualities: churning, diluting 1:3–4 with water, skimming butter, and adding roasted cumin makes Takra light and supportive at midday.',
      hi: 'संस्कार (मथना, पानी मिलाना, मक्खन हटाना और जीरा डालना) भारी दही को हल्का और सुपाच्य बना देता है।',
    },
    sourceNote: {
      en: 'Sushruta & Charaka Takra principles',
      hi: 'सुश्रुत एवं चरक संहिता तक्र सिद्धांत',
    },
  },
  {
    id: 'q4',
    topic: { en: 'Type 2 Diabetes', hi: 'टाइप 2 मधुमेह' },
    question: {
      en: 'Why is unrefined jaggery (Gud) classified as Apathya for Type 2 Diabetes despite having trace minerals?',
      hi: 'खनिज होने के बावजूद अपरिष्कृत गुड़ को टाइप 2 मधुमेह में अपथ्य क्यों माना जाता है?',
    },
    options: [
      { en: 'Because jaggery is ~95% sucrose/sugars and still raises blood glucose sharply', hi: 'क्योंकि गुड़ में लगभग 95% शर्करा होती है जो ब्लड शुगर को तेज़ी से बढ़ाती है' },
      { en: 'Because jaggery contains excess salt', hi: 'क्योंकि गुड़ में अधिक नमक होता है' },
      { en: 'Because jaggery has zero calories', hi: 'क्योंकि गुड़ में शून्य कैलोरी होती है' },
      { en: 'Because jaggery is too bitter', hi: 'क्योंकि गुड़ बहुत कड़वा होता है' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'While unrefined jaggery retains trace minerals compared to white sugar, its carbohydrate content is almost identical and triggers rapid glycemic spikes.',
      hi: 'सफेद चीनी की तुलना में थोड़े खनिज होने पर भी गुड़ की शर्करा मात्रा लगभग समान होती है और यह ब्लड शुगर तेजी से बढ़ाता है।',
    },
    sourceNote: {
      en: 'ICMR-NIN & WHO free sugar guidance',
      hi: 'ICMR-NIN एवं WHO शर्करा दिशानिर्देश',
    },
  },
  {
    id: 'q5',
    topic: { en: 'Iron-deficiency Anaemia', hi: 'रक्ताल्पता (एनीमिया)' },
    question: {
      en: 'Which kitchen habit best improves non-heme iron absorption from green moong dal, ragi, or spinach?',
      hi: 'मूँग दाल, रागी या पालक से आयरन का अवशोषण बढ़ाने का सबसे प्रभावी रसोई उपाय क्या है?',
    },
    options: [
      { en: 'Drinking strong black tea right with the meal', hi: 'भोजन के साथ तुरंत कड़क चाय पीना' },
      { en: 'Pairing the meal with Vitamin C (fresh lemon juice or amla) and keeping tea/coffee 60–90 minutes away', hi: 'भोजन के साथ विटामिन सी (नींबू या आँवला) लेना और चाय-कॉफी को 60–90 मिनट दूर रखना' },
      { en: 'Eating raw unsoaked millet flour', hi: 'बिना भिगोया कच्चा अनाज खाना' },
      { en: 'Adding extra table salt to milk', hi: 'दूध में अतिरिक्त नमक मिलाना' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Ascorbic acid (Vitamin C) converts plant iron into a more absorbable form, whereas tea tannins and calcium compete with or block iron uptake.',
      hi: 'विटामिन सी वनस्पति आयरन को आसानी से अवशोषित होने योग्य बनाता है, जबकि चाय के टैनिन अवशोषण रोकते हैं।',
    },
    sourceNote: {
      en: 'ICMR-NIN Dietary Guidelines for Indians',
      hi: 'ICMR-NIN भारतीय आहार दिशानिर्देश',
    },
  },
  {
    id: 'q6',
    topic: { en: 'Condition Nuance', hi: 'परिस्थिति भेद' },
    question: {
      en: 'Why can the very same spice—fresh ginger or black pepper—be helpful in Hypothyroidism yet unsuitable in active GERD / Acid Reflux?',
      hi: 'अदरक या काली मिर्च जैसा एक ही मसाला हाइपोथायरॉइडिज़्म में उपयोगी होते हुए भी सक्रिय एसिड रिफ्लक्स में प्रतिकूल क्यों हो सकता है?',
    },
    options: [
      { en: 'Their Ushna (heating) and pungent qualities stimulate sluggish Mandagni in hypothyroidism, but can irritate inflamed mucosa in GERD', hi: 'इनके उष्ण और तीक्ष्ण गुण मंद अग्नि को सक्रिय करते हैं, पर एसिड रिफ्लक्स की जलन को बढ़ा सकते हैं' },
      { en: 'Because spices turn toxic at room temperature', hi: 'क्योंकि मसाले सामान्य तापमान पर विषाक्त हो जाते हैं' },
      { en: 'Because ginger contains high sodium', hi: 'क्योंकि अदरक में अधिक सोडियम होता है' },
      { en: 'Because they only work on Sundays', hi: 'क्योंकि इनका प्रभाव सप्ताह के दिनों पर निर्भर करता है' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'There are no universal good or bad foods: heating stimulants assist slow metabolism, while cooling herbs like coriander and fennel calm excess heat/acidity.',
      hi: 'कोई भोजन सर्वत्र अच्छा या बुरा नहीं होता: उष्ण मसाले मंद पाचन में मदद करते हैं, जबकि धनिया-सौंफ जैसे शीतल पदार्थ अम्लता शांत करते हैं।',
    },
    sourceNote: {
      en: 'Pathya–Apathya contextual principle',
      hi: 'पथ्य–अपथ्य परिस्थिति-सापेक्ष सिद्धांत',
    },
  },
  {
    id: 'q7',
    topic: { en: 'Classical Caution', hi: 'शास्त्रीय सावधानी' },
    question: {
      en: 'According to classical Ayurvedic dietary principles, how should raw honey (Madhu) NEVER be used?',
      hi: 'शास्त्रीय आयुर्वेदिक आहार नियमों के अनुसार कच्चे शहद (मधु) का उपयोग किस प्रकार कभी नहीं करना चाहिए?',
    },
    options: [
      { en: 'At room temperature in lukewarm herbal water', hi: 'गुनगुने से ठंडे हर्बल जल में' },
      { en: 'Heated, boiled, or baked at high temperatures', hi: 'उबालकर, गर्म करके या पकाकर' },
      { en: 'In tiny 1/2 teaspoon portions', hi: 'आधा चम्मच की सूक्ष्म मात्रा में' },
      { en: 'With a pinch of turmeric paste', hi: 'हल्दी के साथ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Classical texts strictly advise against heating or cooking honey, noting it loses delicate enzymes and becomes difficult to metabolize.',
      hi: 'शास्त्रीय ग्रंथों में शहद को गर्म करने या पकाने का स्पष्ट निषेध है; इसे केवल गुनगुने या सामान्य तापमान के तरल में मिलाया जाता है।',
    },
    sourceNote: {
      en: 'Charaka & Sushruta Madhu guidelines',
      hi: 'चरक एवं सुश्रुत संहिता मधु नियम',
    },
  },
  {
    id: 'q8',
    topic: { en: 'Hypertension', hi: 'उच्च रक्तचाप' },
    question: {
      en: 'Which everyday vegetable is classically cooling, naturally very low in sodium, and high in water & potassium for Hypertension?',
      hi: 'उच्च रक्तचाप में कौन-सी दैनिक सब्ज़ी शीतल, कम सोडियम युक्त और जल व पोटैशियम से भरपूर मानी जाती है?',
    },
    options: [
      { en: 'Salted raw mango pickle (Achar)', hi: 'नमक वाला आम का अचार' },
      { en: 'Bottle gourd (Lauki)', hi: 'लौकी (अलाबु)' },
      { en: 'Deep-fried potato chips', hi: 'तले आलू चिप्स' },
      { en: 'Packaged salty namkeen', hi: 'पैकेट वाला नमकीन' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Bottle gourd (Lauki) is over 92% water, naturally low in sodium, and rich in potassium (always taste first to ensure it is not bitter).',
      hi: 'लौकी में 92% से अधिक जल, बहुत कम सोडियम और अच्छा पोटैशियम होता है (पकाने से पहले चखकर सुनिश्चित करें कि यह कड़वी न हो)।',
    },
    sourceNote: {
      en: 'Bhavaprakasha Shaka Varga & ICMR-NIN',
      hi: 'भावप्रकाश शाक वर्ग एवं ICMR-NIN',
    },
  },
  {
    id: 'q9',
    topic: { en: 'Conceptual Clarity', hi: 'वैचारिक स्पष्टता' },
    question: {
      en: 'What is the accurate relationship between classical Ayurvedic terms (like Prameha or Amlapitta) and modern medical diagnoses (like Type 2 Diabetes or GERD)?',
      hi: 'शास्त्रीय आयुर्वेदिक शब्दों (जैसे प्रमेह या अम्लपित्त) और आधुनिक चिकित्सा निदान (जैसे टाइप 2 मधुमेह या GERD) के बीच सही संबंध क्या है?',
    },
    options: [
      { en: 'They are conceptual frameworks with useful overlaps, NOT 1:1 identical diseases', hi: 'ये उपयोगी समानताओं वाले वैचारिक ढाँचे हैं, लेकिन हूबहू एक समान रोग नहीं हैं' },
      { en: 'Every modern lab test was described identically in ancient texts', hi: 'हर आधुनिक लैब टेस्ट का हूबहू वर्णन प्राचीन ग्रंथों में है' },
      { en: 'Diet guides alone should replace prescribed medical care', hi: 'केवल आहार मार्गदर्शिका ही चिकित्सकीय उपचार की जगह ले सकती है' },
      { en: 'Modern nutrition rejects all traditional foods', hi: 'आधुनिक पोषण सभी पारंपरिक खाद्य पदार्थों को नकारता है' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Honest integrative education respects both knowledge systems: classical syndromes describe Dosha–Agni–Dhatu dynamics, whereas modern diagnoses rely on biomedical biomarkers.',
      hi: 'प्रामाणिक शैक्षिक अध्ययन दोनों प्रणालियों का सम्मान करता है: आयुर्वेद दोष-अग्नि गतिशीलता देखता है और आधुनिक चिकित्सा जैव-चिकित्सीय मापदंडों पर आधारित है।',
    },
    sourceNote: {
      en: 'PATHYA–APATHYA Editorial Methodology',
      hi: 'पथ्य–अपथ्य संपादकीय पद्धति',
    },
  },
  {
    id: 'q10',
    topic: { en: 'Dyslipidemia & Fiber', hi: 'कोलेस्ट्रॉल एवं फाइबर' },
    question: {
      en: 'How does Barley (Yava) support healthy cholesterol levels from both Ayurvedic and modern nutritional viewpoints?',
      hi: 'जौ (यव) आयुर्वेदिक और आधुनिक पोषण—दोनों दृष्टिकोणों से कोलेस्ट्रॉल संतुलन में कैसे मदद करता है?',
    },
    options: [
      { en: 'Ayurveda views it as light/scraping (Laghu-Lekhana); modern nutrition highlights its soluble beta-glucan fiber binding bile acids', hi: 'आयुर्वेद में यह लघु-लेखन है, और आधुनिक पोषण में इसका घुलनशील बीटा-ग्लूकन पित्त अम्लों को बाँधता है' },
      { en: 'Because barley is purely saturated fat', hi: 'क्योंकि जौ में केवल संतृप्त वसा होती है' },
      { en: 'Because barley has zero fiber', hi: 'क्योंकि जौ में कोई फाइबर नहीं होता' },
      { en: 'Because barley must be deep-fried in butter', hi: 'क्योंकि जौ को मक्खन में तला जाता है' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Barley is one of the clearest bridges between tradition and science: classical Yava’s Ruksha-Lekhana qualities mirror beta-glucan’s cholesterol-lowering action.',
      hi: 'जौ परंपरा और आधुनिक विज्ञान के बीच एक स्पष्ट सेतु है: इसका रूक्ष-लेखन गुण बीटा-ग्लूकन द्वारा कोलेस्ट्रॉल कम करने की क्रिया से मेल खाता है।',
    },
    sourceNote: {
      en: 'Charaka Samhita & ICMR-NIN',
      hi: 'चरक संहिता एवं ICMR-NIN',
    },
  },
];

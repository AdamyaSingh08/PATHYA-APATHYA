import type { AyurvedaConcept } from '../types/ayurveda';

export const ayurvedaConceptsData: AyurvedaConcept[] = [
  {
    id: 'pathya-apathya',
    order: '01',
    sanskritTerm: 'पथ्य · अपथ्य',
    title: {
      en: 'Pathya & Apathya',
      hi: 'पथ्य एवं अपथ्य',
    },
    subtitle: {
      en: 'Food as Supportive Path vs. Disruptive Friction',
      hi: 'शरीर के अनुकूल आहार बनाम असंतुलनकारी आहार',
    },
    summary: {
      en: 'In Ayurveda, Pathya refers to foods and habits that nourish the tissues and keep digestive channels clear without aggravating Doshas, while Apathya refers to those that create metabolic friction in a given state.',
      hi: 'आयुर्वेद में पथ्य उन आहार और विहार को कहते हैं जो स्रोतों (चैनलों) को बाधित किए बिना शरीर का पोषण करते हैं, जबकि अपथ्य किसी विशेष स्थिति में दोषों और पाचन में असंतुलन बढ़ाते हैं।',
    },
    deepExplanation: [
      {
        en: 'Crucially, Ayurveda rarely labels any ingredient universally "good" or "bad". A food becomes Pathya or Apathya based on the individual’s digestive strength (Agni), condition, quantity (Matra), preparation (Samskara), and season (Ritu).',
        hi: 'आयुर्वेद किसी एक खाद्य पदार्थ को सर्वत्र "अच्छा" या "बुरा" नहीं मानता। कोई भी भोजन व्यक्ति की अग्नि (पाचन शक्ति), स्वास्थ्य स्थिति, मात्रा, बनाने की विधि (संस्कार) और ऋतु के अनुसार पथ्य या अपथ्य बनता है।',
      },
      {
        en: 'Classical texts emphasize that when wholesome diet (Pathya) is followed, medicine works gracefully—and when unwholesome diet persists, even the finest remedies struggle to restore balance.',
        hi: 'शास्त्रीय ग्रंथों का मत है कि यदि पथ्य का पालन किया जाए तो औषधि की आवश्यकता कम होती है या वह सहज कार्य करती है, और अपथ्य जारी रहने पर उत्तम औषधि भी पूर्ण लाभ नहीं दे पाती।',
      },
    ],
    kitchenExamples: [
      {
        en: 'Warm, spiced diluted buttermilk (Takra) at lunch is Pathya for sluggish digestion, whereas cold sweet yogurt at night is often Apathya.',
        hi: 'दोपहर के भोजन में भुने जीरे के साथ पतली छाछ (तक्र) पथ्य है, जबकि रात में ठंडा मीठा दही प्रायः अपथ्य माना जाता है।',
      },
      {
        en: 'Roasted barley (Yava) is Pathya in metabolic congestion (Prameha-like states), whereas heavy refined-flour fried snacks are Apathya.',
        hi: 'भुना जौ (यव) चयापचय संबंधी भारीपन में पथ्य है, जबकि मैदे के तले हुए भारी नाश्ते अपथ्य हैं।',
      },
    ],
    modernBridge: {
      en: 'Modern nutrition echoes this contextual view: glycemic load, food matrix, preparation method (boiling vs. deep-frying), and meal timing change how the exact same ingredient affects blood sugar, lipids, or reflux.',
      hi: 'आधुनिक पोषण भी इसी संदर्भ को मानता है—ग्लूकोज़ प्रतिक्रिया, पकाने की विधि (उबालना बनाम तलना) और खाने का समय एक ही सामग्री के प्रभाव को बदल देते हैं।',
    },
  },
  {
    id: 'rasa',
    order: '02',
    sanskritTerm: 'षड्रस',
    title: {
      en: 'Rasa (The Six Tastes)',
      hi: 'रस (षड्रस सिद्धांत)',
    },
    subtitle: {
      en: 'Sensory Chemistry & Immediate Physiological Signal',
      hi: 'स्वाद का अनुभव और शरीर पर उसका प्राथमिक प्रभाव',
    },
    summary: {
      en: 'Ayurveda classifies food tastes into six Rasas: Madhura (Sweet), Amla (Sour), Lavana (Salty), Katu (Pungent), Tikta (Bitter), and Kashaya (Astringent).',
      hi: 'आयुर्वेद में छह रस माने गए हैं: मधुर (मीठा), अम्ल (खट्टा), लवण (नमकीन), कटु (तीखा), तिक्त (कड़वा) और कषाय (कसैला)।',
    },
    deepExplanation: [
      {
        en: 'Each Rasa combines two elemental tendencies and nudges Vata, Pitta, and Kapha differently. Sweet, sour, and salty generally pacify Vata but increase Kapha when excessive; pungent, bitter, and astringent lighten Kapha but can dry or aggravate Vata if overused.',
        hi: 'प्रत्येक रस वात, पित्त और कफ पर अलग प्रभाव डालता है। मधुर, अम्ल और लवण वात को शांत करते हैं पर अधिक होने पर कफ बढ़ाते हैं; कटु, तिक्त और कषाय कफ को कम करते हैं पर अधिक सेवन से वात को बढ़ा सकते हैं।',
      },
      {
        en: 'A balanced everyday meal includes small touches of all six tastes rather than relying heavily on only sweet, salty, and rich foods.',
        hi: 'दैनिक संतुलित थाली में केवल मीठे और नमकीन स्वादों की अधिकता के बजाय सभी छह रसों का संतुलित समावेश श्रेष्ठ माना जाता है।',
      },
    ],
    kitchenExamples: [
      {
        en: 'Madhura: cooked rice, dates, milk. Amla: amla fruit, tamarind, lemon. Lavana: rock salt.',
        hi: 'मधुर: पका चावल, खजूर। अम्ल: आँवला, नींबू। लवण: सेंधा नमक।',
      },
      {
        en: 'Katu: ginger, black pepper. Tikta: bitter gourd, turmeric, fenugreek. Kashaya: green moong, pomegranate peel/seeds.',
        hi: 'कटु: अदरक, काली मिर्च। तिक्त: करेला, हल्दी, मेथी। कषाय: हरी मूँग, अनार।',
      },
    ],
    modernBridge: {
      en: 'Tastes correspond closely to bioactive plant compounds: bitter and astringent foods are often rich in polyphenols, tannins, and bitter glycosides that support glycemic and lipid regulation.',
      hi: 'स्वाद का संबंध जैव-सक्रिय यौगिकों से है: तिक्त और कषाय खाद्य पदार्थ प्रायः पॉलीफेनॉल्स और एंटीऑक्सीडेंट्स से समृद्ध होते हैं जो चयापचय संतुलन में सहायक हैं।',
    },
  },
  {
    id: 'guna',
    order: '03',
    sanskritTerm: 'गुण',
    title: {
      en: 'Guna (Functional Qualities)',
      hi: 'गुण (आहार के भौतिक व कार्यात्मक गुण)',
    },
    subtitle: {
      en: 'Light vs. Heavy, Dry vs. Unctuous, Warm vs. Cool',
      hi: 'लघु-गुरु, रूक्ष-स्निग्ध और उष्ण-शीत जैसे व्यावहारिक गुण',
    },
    summary: {
      en: 'Guna describes the physical and digestive attributes of a food—such as Laghu (light), Guru (heavy), Snigdha (unctuous), Ruksha (dry), Ushna (warm), and Shita (cooling).',
      hi: 'गुण भोजन की प्रकृति को दर्शाते हैं—जैसे लघु (हल्का), गुरु (भारी), स्निग्ध (चिकना/नम), रूक्ष (सूखा), उष्ण (गर्म) और शीत (ठंडा)।',
    },
    deepExplanation: [
      {
        en: 'Ayurveda operates on the principle "like increases like, and opposites balance" (Samanya–Vishesha). Heavy, oily, cold foods intensify Kapha sluggishness, whereas light, warm, gently dry foods counter it.',
        hi: 'आयुर्वेद "सामान्य और विशेष" सिद्धांत पर चलता है—समान गुण समान दोष को बढ़ाते हैं और विपरीत गुण संतुलित करते हैं। भारी और चिकना भोजन कफ बढ़ाता है, जबकि हल्का और उष्ण भोजन उसे संतुलित करता है।',
      },
      {
        en: 'Cooking alters Guna: soaking and cooking dry lentils with a spoon of ghee or cumin turns an overly dry, gas-forming bean into an easier-to-digest meal.',
        hi: 'पकाने की विधि गुण बदल देती है—सूखी दाल को भिगोकर जीरा व थोड़े घी के साथ पकाने से वह अधिक सुपाच्य हो जाती है।',
      },
    ],
    kitchenExamples: [
      {
        en: 'Green moong dal and puffed barley are Laghu (light to digest); urad dal, cheese, and deep-fried sweets are Guru (heavy).',
        hi: 'हरी मूँग दाल और जौ लघु (हल्के) हैं; उड़द दाल, पनीर और तली मिठाइयाँ गुरु (भारी) हैं।',
      },
    ],
    modernBridge: {
      en: 'Laghu vs. Guru parallels gastric emptying rate, calorie density, fat saturation, and digestive workload—light broths digest rapidly while high-fat fried meals linger in the stomach.',
      hi: 'लघु और गुरु की अवधारणा आधुनिक गैस्ट्रिक खाली होने की गति, कैलोरी घनत्व और पाचन भार से मेल खाती है।',
    },
  },
  {
    id: 'virya',
    order: '04',
    sanskritTerm: 'वीर्य',
    title: {
      en: 'Virya (Thermal Potency)',
      hi: 'वीर्य (उष्ण एवं शीत प्रभाव)',
    },
    subtitle: {
      en: 'Heating (Ushna) vs. Cooling (Shita) Metabolic Drive',
      hi: 'शरीर में ऊष्मा बढ़ाने या शीतलता प्रदान करने की शक्ति',
    },
    summary: {
      en: 'Virya denotes the primary physiological potency of a substance—chiefly categorized as Ushna (heating/stimulating) or Shita (cooling/soothing).',
      hi: 'वीर्य किसी खाद्य या औषधीय द्रव्य की मुख्य कार्य-शक्ति है—मुख्यतः उष्ण (गर्म प्रभाव) या शीत (शीतल प्रभाव)।',
    },
    deepExplanation: [
      {
        en: 'Ushna Virya foods kindle sluggish digestion and help clear Kapha or cold Vata stiffness, but excess heating spices can irritate hyperacidity or Pitta.',
        hi: 'उष्ण वीर्य आहार मंद पाचन को सक्रिय करता है और कफ को कम करता है, पर इसकी अधिकता अम्लपित्त (एसिडिटी) या पित्त को बढ़ा सकती है।',
      },
      {
        en: 'Shita Virya foods calm burning sensations and acidity, yet excess cold or chilled items may dampen low metabolic drive (as seen in sluggish digestion).',
        hi: 'शीत वीर्य आहार जलन और पित्त को शांत करता है, किंतु अत्यधिक ठंडे पदार्थ मंद अग्नि को और धीमा कर सकते हैं।',
      },
    ],
    kitchenExamples: [
      {
        en: 'Ushna Virya: black pepper, dry ginger, cinnamon, garlic. Shita Virya: amla, coriander seeds, bottle gourd, pomegranate.',
        hi: 'उष्ण वीर्य: काली मिर्च, सोंठ, दालचीनी। शीत वीर्य: आँवला, धनिया बीज, लौकी, अनार।',
      },
    ],
    modernBridge: {
      en: 'Thermogenic spices like piperine and gingerols stimulate gastric secretions and peripheral circulation, whereas cooling, water-rich gourds and polyphenols soothe mucosal irritation.',
      hi: 'काली मिर्च और अदरक जैसे उष्ण मसाले पाचक स्राव बढ़ाते हैं, जबकि लौकी और धनिया जैसे शीतल पदार्थ अम्लता और जलन को शांत करते हैं।',
    },
  },
  {
    id: 'vipaka',
    order: '05',
    sanskritTerm: 'विपाक',
    title: {
      en: 'Vipaka (Post-Digestive Effect)',
      hi: 'विपाक (पाचन के बाद का अंतिम प्रभाव)',
    },
    subtitle: {
      en: 'What Remains After Digestion Completes',
      hi: 'पाचन पूर्ण होने के पश्चात ऊतकों पर पड़ने वाला परिणाम',
    },
    summary: {
      en: 'Vipaka is the final metabolic outcome of a food after complete digestion—primarily Madhura (nourishing/anabolic), Amla (acidic/heating), or Katu (pungent/lightening).',
      hi: 'विपाक पाचन पूरा होने के बाद भोजन का अंतिम रूपांतरण है—मुख्यतः मधुर (पोषक), अम्ल (अम्लीय) या कटु (हल्का व रूक्ष)।',
    },
    deepExplanation: [
      {
        en: 'A food’s initial taste on the tongue does not always match its Vipaka. For example, dry ginger tastes pungent (Katu) yet has a Madhura (sweet/nourishing) Vipaka, making it gentler than raw chili.',
        hi: 'जीभ पर लगने वाला स्वाद हमेशा अंतिम प्रभाव जैसा नहीं होता। उदाहरण के लिए सोंठ का स्वाद कटु है पर विपाक मधुर है, इसलिए यह लाल मिर्च की तुलना में अधिक सौम्य है।',
      },
      {
        en: 'Similarly, amla tastes intensely sour (Amla Rasa), yet carries Shita Virya and Madhura Vipaka—explaining why it cools acidity rather than aggravating it like vinegar or pickles.',
        hi: 'इसी तरह आँवला स्वाद में अम्ल (खट्टा) होते हुए भी शीत वीर्य और मधुर विपाक वाला है—इसलिए यह अचार या सिरके की तरह एसिडिटी नहीं बढ़ाता।',
      },
    ],
    kitchenExamples: [
      {
        en: 'Amla (sour taste → sweet post-digestive cooling effect) vs. fermented sour pickles (sour taste → sour/heating post-digestive irritation in reflux).',
        hi: 'आँवला (खट्टा स्वाद → मधुर व शीतल अंतिम प्रभाव) बनाम सिरका/खट्टा अचार (एसिड रिफ्लक्स में जलन बढ़ाने वाला)।',
      },
    ],
    modernBridge: {
      en: 'Vipaka mirrors net post-absorptive metabolism: citric/ascorbic-rich whole fruits yield alkaline mineral ash after oxidation, unlike refined acidifying snacks.',
      hi: 'यह अवशोषण के बाद होने वाले चयापचय परिणाम से मिलता है—जहाँ संपूर्ण फल और सब्जियाँ शरीर में सौम्य खनिज संतुलन छोड़ते हैं।',
    },
  },
  {
    id: 'agni',
    order: '06',
    sanskritTerm: 'अग्नि',
    title: {
      en: 'Agni (Digestive & Metabolic Fire)',
      hi: 'अग्नि (पाचन एवं चयापचय शक्ति)',
    },
    subtitle: {
      en: 'The Central Pivot of Transformation & Ama Prevention',
      hi: 'भोजन को ऊर्जा और ऊतकों में बदलने की मुख्य शक्ति',
    },
    summary: {
      en: 'Agni encompasses digestive enzymes, gut motility, and cellular metabolism. Balanced Agni (Samagni) transforms food cleanly; impaired Agni leads to Ama (undigested metabolic residue).',
      hi: 'अग्नि केवल जठराग्नि नहीं बल्कि पाचक एंजाइम, आंत की गति और कोशिकीय चयापचय का प्रतीक है। संतुलित अग्नि भोजन को स्वच्छ रूप से पचाती है, जबकि मंद अग्नि से "आम" (अपाचित तत्व) बनता है।',
    },
    deepExplanation: [
      {
        en: 'Ayurveda recognizes four tendencies: Samagni (balanced), Mandagni (sluggish—often linked with heaviness and metabolic slowdown), Tikshnagni (overly sharp—linked with acidity and early hunger), and Vishamagni (erratic—linked with bloating and irregular stools).',
        hi: 'अग्नि के चार रूप माने गए हैं: समाग्नि (संतुलित), मंदाग्नि (धीमी—भारीपन व सुस्ती से जुड़ी), तीक्ष्णाग्नि (तेज़—एसिडिटी व जलन से जुड़ी) और विषमाग्नि (अनियमित—गैस व अनियमित मल से जुड़ी)।',
      },
      {
        en: 'Eating before the previous meal digests, snacking constantly, or drinking ice-cold water with heavy meals are classic ways Agni becomes disturbed.',
        hi: 'पिछला भोजन पचे बिना खाना, बार-बार स्नैकिंग या भारी भोजन के साथ बर्फ जैसा ठंडा पानी पीना अग्नि को मंद करता है।',
      },
    ],
    kitchenExamples: [
      {
        en: 'Sipping warm water or chewing a tiny slice of fresh ginger with rock salt before lunch supports Mandagni, while over-spicing worsens Tikshnagni.',
        hi: 'मंदाग्नि में भोजन से पहले गुनगुना पानी या अदरक-सेंधा नमक सहायक है, जबकि तीक्ष्णाग्नि (एसिडिटी) में तीखे मसाले घटाए जाते हैं।',
      },
    ],
    modernBridge: {
      en: 'Agni aligns with digestive enzyme adequacy, gastric acid balance, gut microbiome health, and insulin/thyroid-mediated cellular energy utilization.',
      hi: 'अग्नि की तुलना पाचक एंजाइम, आंत के माइक्रोबायोम और इंसुलिन व थायरॉइड द्वारा नियंत्रित कोशिकीय ऊर्जा चयापचय से की जा सकती है।',
    },
  },
  {
    id: 'prakriti',
    order: '07',
    sanskritTerm: 'प्रकृति',
    title: {
      en: 'Prakriti (Constitutional Tendency)',
      hi: 'प्रकृति (व्यक्तिगत शारीरिक-मानसिक प्रवृत्ति)',
    },
    subtitle: {
      en: 'Why Two People Respond Differently to the Same Meal',
      hi: 'एक ही भोजन का दो व्यक्तियों पर अलग-अलग प्रभाव क्यों होता है',
    },
    summary: {
      en: 'Prakriti is an individual’s baseline physiological constitution shaped by Vata, Pitta, and Kapha proportions. It explains why one person thrives on salads while another feels bloated.',
      hi: 'प्रकृति वात, पित्त और कफ के प्राकृतिक अनुपात से बनी व्यक्ति की आधारभूत प्रवृत्ति है। यही बताती है कि क्यों कच्चा सलाद किसी को सूट करता है और किसी को गैस बनाता है।',
    },
    deepExplanation: [
      {
        en: 'Vata-predominant tendencies lean toward dryness, coldness, and variability—benefiting from warm, cooked, gently oiled meals. Pitta-predominant tendencies run warm and intense—benefiting from cooling, mild foods. Kapha-predominant tendencies are steady and fluid-retaining—benefiting from light, spiced, fiber-rich foods.',
        hi: 'वात प्रधान प्रवृत्ति में रूक्षता व अनियमितता अधिक होती है (गर्म व पका भोजन अनुकूल)। पित्त प्रधान में ऊष्मा अधिक होती है (शीतल व सौम्य भोजन अनुकूल)। कफ प्रधान में स्थिरता व भारीपन अधिक होता है (हल्का व मसालेदार सुपाच्य भोजन अनुकूल)।',
      },
      {
        en: 'Because Prakriti interacts with the current imbalance (Vikriti), general Pathya lists on websites should always be treated as educational starting points rather than rigid universal prescriptions.',
        hi: 'प्रकृति और वर्तमान असंतुलन (विकृति) प्रत्येक व्यक्ति में भिन्न होते हैं, इसलिए सामान्य पथ्य सूचियाँ केवल शैक्षिक मार्गदर्शन हैं, कठोर नियम नहीं।',
      },
    ],
    kitchenExamples: [
      {
        en: 'Soaked warm oats with cinnamon suit a cold Vata gut better than iced raw smoothies, whereas bitter greens and barley suit Kapha heaviness.',
        hi: 'दालचीनी के साथ गर्म पका दलिया वात प्रवृत्ति के लिए ठंडे स्मूदी से बेहतर है, जबकि जौ और कड़वी सब्ज़ियाँ कफ की अधिकता में सहायक हैं।',
      },
    ],
    modernBridge: {
      en: 'Modern precision nutrition similarly observes wide inter-individual variation in post-meal glycemic response, gut transit time, and tolerance to raw vs. cooked fiber.',
      hi: 'आधुनिक पर्सनलाइज़्ड न्यूट्रिशन भी मानता है कि समान भोजन पर अलग-अलग लोगों की ग्लूकोज़ प्रतिक्रिया और पाचन सहनशीलता भिन्न होती है।',
    },
  },
  {
    id: 'ritu',
    order: '08',
    sanskritTerm: 'ऋतुचर्या',
    title: {
      en: 'Ritu & Seasonal Diet (Ritucharya)',
      hi: 'ऋतु एवं मौसमी आहार (ऋतुचर्या)',
    },
    subtitle: {
      en: 'Aligning Kitchen Choices with Climate & Digestive Shift',
      hi: 'मौसम और बदलती पाचन शक्ति के अनुरूप भोजन का समायोजन',
    },
    summary: {
      en: 'Ayurveda divides the year into six seasons (Ritus), noting that digestive strength peaks in winter and dips in intense summer and monsoon.',
      hi: 'आयुर्वेद वर्ष को छह ऋतुओं में बाँटता है और बताता है कि शीत ऋतु में पाचन अग्नि प्रबल रहती है, जबकि ग्रीष्म और वर्षा में अपेक्षाकृत कमज़ोर होती है।',
    },
    deepExplanation: [
      {
        en: 'In winter (Hemanta/Shishira), stronger Agni tolerates denser, nourishing grains, nuts, and moderate ghee. In summer (Grishma), light, hydrating, cooling foods protect fluids. In monsoon (Varsha), warm, freshly cooked, lightly spiced meals counter sluggish digestion and dampness.',
        hi: 'सर्दियों में प्रबल अग्नि पौष्टिक अनाज और मेवे पचा लेती है। गर्मियों में हल्का व शीतल जलयुक्त भोजन उपयुक्त है। मानसून (वर्षा) में मंदाग्नि से बचने के लिए ताज़ा, गर्म और हल्के मसालों वाला भोजन श्रेष्ठ रहता है।',
      },
      {
        en: 'Transition periods between seasons (Ritu-sandhi) are traditional times to keep meals especially simple and avoid abrupt heavy dietary shifts.',
        hi: 'दो ऋतुओं के संधिकाल में भोजन विशेष रूप से सरल और सुपाच्य रखना उपयोगी माना जाता है।',
      },
    ],
    kitchenExamples: [
      {
        en: 'Summer: soaked fennel water, bottle gourd, ripe pomegranate. Monsoon: warm moong soup with ginger-cumin. Winter: sesame, soaked almonds, warm millet rotis.',
        hi: 'ग्रीष्म: सौंफ का पानी, लौकी, अनार। वर्षा: अदरक-जीरे वाला गर्म मूँग सूप। शीत: तिल, भीगे बादाम, बाजरा/रागी की गर्म रोटी।',
      },
    ],
    modernBridge: {
      en: 'Seasonal eating naturally emphasizes fresh local harvests, matches hydration needs to ambient heat, and lowers foodborne contamination risks during humid monsoon months.',
      hi: 'मौसमी आहार स्थानीय ताज़ी उपज को प्राथमिकता देता है, गर्मी में जलयोजन बनाए रखता है और बरसात में पाचन संक्रमण का जोखिम कम करता है।',
    },
  },
];

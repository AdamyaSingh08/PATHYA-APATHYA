import type { FoodItem } from '../types/ayurveda';

export const foodsData: FoodItem[] = [
  {
    id: 'barley',
    name: { en: 'Barley (Jau)', hi: 'जौ (यव)' },
    hindiScript: 'जौ / यव',
    sanskritOrBotanical: 'Yava · Hordeum vulgare',
    category: 'grains',
    categoryLabel: { en: 'Grains & Millets', hi: 'अनाज एवं मोटे अनाज' },
    image: '/images/foods/barley.jpg',
    imageAlt: { en: 'Whole pearl barley grains', hi: 'जौ के दाने' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Light, drying, beta-glucan-rich whole grain celebrated in classical texts for metabolic heaviness.',
      hi: 'हल्का, रूक्ष और बीटा-ग्लूकन से भरपूर साबुत अनाज, जो चयापचय संबंधी भारीपन में श्रेष्ठ माना जाता है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Kashaya (Astringent), Madhura (Mildly Sweet)', hi: 'कषाय, ईषत् मधुर' },
      guna: { en: 'Laghu (Light), Ruksha (Drying)', hi: 'लघु, रूक्ष' },
      virya: { en: 'Shita (Cooling)', hi: 'शीत' },
      vipaka: { en: 'Katu (Pungent post-digestive)', hi: 'कटु' },
      doshaNote: {
        en: 'Pacifies Kapha and Pitta; excess un-oiled intake may dry Vata.',
        hi: 'कफ व पित्त शामक; बिना घी या चिकनाई के अधिक मात्रा में लेने पर वात बढ़ा सकता है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Bhavaprakasha / Charaka Dhanya Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (भावप्रकाश / चरक धान्य वर्ग)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 100g raw whole grain (approx.)', hi: 'प्रति 100 ग्राम कच्चा अनाज (अनुमानित)' },
      calories: '354 kcal',
      carbohydrates: '73.5 g',
      fiber: '17.3 g (rich in beta-glucan)',
      protein: '12.5 g',
      fat: '2.3 g',
      keyMicronutrients: {
        en: 'Soluble beta-glucan fiber, selenium, magnesium, manganese, B-vitamins',
        hi: 'घुलनशील बीटा-ग्लूकन फाइबर, सेलेनियम, मैग्नीशियम, बी-विटामिन',
      },
    },
    preparationAndQuantity: {
      en: 'Use as thin barley water (Yava-manda), lightly roasted sattu, or mixed-flour bhakri/roti with warm spices.',
      hi: 'पतले जौ के पानी (यव-मंड), भुने जौ के सत्तू या मिश्रित आटे की रोटी के रूप में उपयोग करें।',
    },
    conditionGuidance: {
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'pathya',
        explanation: {
          en: 'Classical Pathya grain in Prameha-oriented regimens; beta-glucan slows glucose absorption and blunts post-meal spikes.',
          hi: 'प्रमेह-संदर्भ में प्रमुख पथ्य अनाज; बीटा-ग्लूकन भोजन के बाद शुगर बढ़ने की गति धीमी करता है।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'pathya',
        explanation: {
          en: 'Drying, scraping (Lekhana) tendency aligns with soluble fiber binding bile acids to support healthy LDL levels.',
          hi: 'इसका लेखन व रूक्ष गुण पित्त अम्लों को बाँधकर कोलेस्ट्रॉल संतुलन में मदद करता है।',
        },
      },
      pcos: {
        conditionSlug: 'pcos',
        classification: 'pathya',
        explanation: {
          en: 'Low glycemic impact and high satiety help steady insulin signaling without adding Kapha heaviness.',
          hi: 'कम ग्लाइसेमिक प्रभाव और अधिक तृप्ति इंसुलिन संतुलन में सहायक है।',
        },
      },
      hypertension: {
        conditionSlug: 'hypertension',
        classification: 'pathya',
        explanation: {
          en: 'Whole-grain magnesium, potassium, and fiber support vascular tone as part of a low-sodium plate.',
          hi: 'मैग्नीशियम और फाइबर कम नमक वाले आहार के साथ रक्तचाप संतुलन में सहायक हैं।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'context',
        explanation: {
          en: 'High fiber aids stool bulk only when well-hydrated and cooked moistly; dry roasted barley without fluids can worsen Vata dryness.',
          hi: 'पर्याप्त पानी और नमी के साथ पका जौ मल त्याग में सहायक है; सूखा सत्तू पानी के बिना कब्ज बढ़ा सकता है।',
        },
      },
    },
    referenceIds: ['ref-charaka', 'ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'moong-dal',
    name: { en: 'Green Moong Dal', hi: 'हरी मूँग दाल (मुद्ग)' },
    hindiScript: 'हरी मूँग',
    sanskritOrBotanical: 'Mudga · Vigna radiata',
    category: 'legumes',
    categoryLabel: { en: 'Legumes & Pulses', hi: 'दालें एवं फलियां' },
    image: '/images/foods/moong-dal.jpg',
    imageAlt: { en: 'Whole green mung beans', hi: 'हरी मूँग के दाने' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Ayurveda’s benchmark light legume—easy on weak digestion and gentle across most everyday states.',
      hi: 'आयुर्वेद में सबसे सुपाच्य और हल्की दाल—कमज़ोर पाचन और अधिकांश स्थितियों में सुरक्षित।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Kashaya (Astringent), Madhura (Sweet)', hi: 'कषाय, मधुर' },
      guna: { en: 'Laghu (Light), Ruksha (Mildly dry)', hi: 'लघु, ईषत् रूक्ष' },
      virya: { en: 'Shita (Cooling)', hi: 'शीत' },
      vipaka: { en: 'Katu (Light post-digestive)', hi: 'कटु' },
      doshaNote: {
        en: 'Tridosha-friendly when cooked well with cumin and a drop of ghee.',
        hi: 'जीरे व थोड़े घी के साथ अच्छी तरह पकाने पर त्रिदोष-संतुलक।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Charaka / Bhavaprakasha Shimbi Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (चरक / भावप्रकाश शिम्बी वर्ग)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 100g raw dry bean (approx.)', hi: 'प्रति 100 ग्राम कच्ची दाल (अनुमानित)' },
      calories: '347 kcal',
      carbohydrates: '62.6 g',
      fiber: '16.3 g',
      protein: '23.9 g',
      fat: '1.2 g',
      keyMicronutrients: {
        en: 'Folate, non-heme iron, potassium, magnesium, resistant starch',
        hi: 'फोलेट, आयरन, पोटैशियम, मैग्नीशियम, वनस्पति प्रोटीन',
      },
    },
    preparationAndQuantity: {
      en: 'Soak 2–4 hours, skim foam while boiling, temper gently with cumin, coriander, or mild ginger depending on reflux sensitivity.',
      hi: '2–4 घंटे भिगोकर उबालें और स्थिति के अनुसार जीरा, धनिया या हल्के अदरक का तड़का लगाएँ।',
    },
    conditionGuidance: {
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'pathya',
        explanation: {
          en: 'Whole green moong delivers plant protein and soluble fiber with a low glycemic response.',
          hi: 'साबुत हरी मूँग प्रोटीन व फाइबर प्रदान करती है और शुगर धीरे बढ़ाती है।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'pathya',
        explanation: {
          en: 'Unlike heavy urad or spicy rajma, mildly spiced split yellow/green moong soup is cooling and soothing on the gastric lining.',
          hi: 'उड़द या भारी दालों की तुलना में हल्की मूँग दाल का सूप पेट की जलन में शांत और सुपाच्य है।',
        },
      },
      'iron-deficiency-anaemia': {
        conditionSlug: 'iron-deficiency-anaemia',
        classification: 'pathya',
        explanation: {
          en: 'Provides plant iron and folate; pairing with a squeeze of lemon or amla boosts absorption.',
          hi: 'आयरन और फोलेट का अच्छा स्रोत; नींबू या आँवले के साथ लेने से अवशोषण बढ़ता है।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'pathya',
        explanation: {
          en: 'Soft khichdi made with moong and warm ghee provides soothing soluble fiber without bloating.',
          hi: 'मूँग और थोड़े घी की नरम खिचड़ी बिना गैस बनाए मल त्याग को सुगम बनाती है।',
        },
      },
      hypothyroidism: {
        conditionSlug: 'hypothyroidism',
        classification: 'pathya',
        explanation: {
          en: 'Light protein that supports energy without burdening sluggish Agni.',
          hi: 'हल्का प्रोटीन जो मंद अग्नि पर बोझ डाले बिना ऊर्जा देता है।',
        },
      },
    },
    referenceIds: ['ref-charaka', 'ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'bitter-gourd',
    name: { en: 'Bitter Gourd (Karela)', hi: 'करेला (कारवेल्लक)' },
    hindiScript: 'करेला',
    sanskritOrBotanical: 'Karavellaka · Momordica charantia',
    category: 'vegetables',
    categoryLabel: { en: 'Vegetables', hi: 'सब्ज़ियाँ' },
    image: '/images/foods/bitter-gourd.jpg',
    imageAlt: { en: 'Fresh green bitter gourd', hi: 'ताज़ा हरा करेला' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Intensely bitter vegetable prized for Kapha and sugar balance, though too drying for delicate Vata or high acidity.',
      hi: 'कफ और शर्करा संतुलन में उपयोगी तिक्त सब्ज़ी, परंतु अत्यधिक वात या अम्लता में सीमित मात्रा ही उपयुक्त।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Tikta (Bitter), Katu (Mildly Pungent)', hi: 'तिक्त (कड़वा), कटु' },
      guna: { en: 'Laghu (Light), Ruksha (Dry)', hi: 'लघु, रूक्ष' },
      virya: { en: 'Shita (Cooling) / mild metabolic clearing', hi: 'शीत (सामान्यतः)' },
      vipaka: { en: 'Katu (Pungent)', hi: 'कटु' },
      doshaNote: {
        en: 'Reduces Kapha and Pitta; excessive raw juice can aggravate Vata dryness or cause hypoglycemia with drugs.',
        hi: 'कफ व पित्त को घटाता है; अत्यधिक कच्चा रस वात को बढ़ा सकता है या दवाओं संग शुगर बहुत गिरा सकता है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Bhavaprakasha Shaka Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (भावप्रकाश शाक वर्ग)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 100g raw vegetable (approx.)', hi: 'प्रति 100 ग्राम कच्ची सब्ज़ी (अनुमानित)' },
      calories: '17 kcal',
      carbohydrates: '3.7 g',
      fiber: '2.8 g',
      protein: '1.0 g',
      fat: '0.2 g',
      keyMicronutrients: {
        en: 'Vitamin C, folate, charantin, polypeptide-p bioactives',
        hi: 'विटामिन सी, फोलेट, फाइबर और कड़वे फाइटोन्यूट्रिएंट्स',
      },
    },
    preparationAndQuantity: {
      en: 'Lightly sautéed with cumin, turmeric, and onions as a cooked sabzi (1–2 times weekly). Avoid concentrated raw juice alongside glucose-lowering drugs without medical monitoring.',
      hi: 'जीरा, हल्दी और प्याज के साथ पकी सब्ज़ी के रूप में खाएँ। शुगर की दवाओं के साथ अत्यधिक कच्चा जूस बिना चिकित्सकीय सलाह न लें।',
    },
    conditionGuidance: {
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'pathya',
        explanation: {
          en: 'Cooked bitter gourd is a classic Tikta-rasa vegetable supporting glycemic steadiness alongside regular meals.',
          hi: 'पका हुआ करेला तिक्त रस के कारण मधुमेह आहार में पारंपरिक पथ्य माना जाता है।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'pathya',
        explanation: {
          en: 'Low-calorie, high-fiber bitter vegetable supporting lipid-light meals.',
          hi: 'कम कैलोरी और उच्च फाइबर के कारण कोलेस्ट्रॉल-अनुकूल भोजन में सहायक।',
        },
      },
      pcos: {
        conditionSlug: 'pcos',
        classification: 'pathya',
        explanation: {
          en: 'Bitter taste counters Kapha sluggishness and supports insulin sensitivity.',
          hi: 'तिक्त स्वाद कफ भारीपन कम करने और इंसुलिन संवेदनशीलता में मदद करता है।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'context',
        explanation: {
          en: 'Very drying (Ruksha); best cooked with adequate oil/ghee if stools tend to be dry.',
          hi: 'अत्यधिक रूक्ष होने के कारण सूखे मल वाली कब्ज में पर्याप्त तेल/घी से पकाकर ही कम मात्रा में लें।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'context',
        explanation: {
          en: 'Strong bitterness and spices used in cooking may trigger nausea or gastric discomfort in sensitive reflux.',
          hi: 'अधिक कड़वापन और भारी मसालों में पका करेला संवेदनशील एसिडिटी में असुविधा दे सकता है।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'amla',
    name: { en: 'Amla (Indian Gooseberry)', hi: 'आँवला (आमलकी)' },
    hindiScript: 'आँवला',
    sanskritOrBotanical: 'Amalaki · Phyllanthus emblica',
    category: 'fruits',
    categoryLabel: { en: 'Fruits', hi: 'फल' },
    image: '/images/foods/amla.jpg',
    imageAlt: { en: 'Fresh green Indian gooseberries (Amla)', hi: 'ताज़े हरे आँवले' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Unique fruit sour on the tongue yet cooling and soothing post-digestion; a powerhouse of Vitamin C.',
      hi: 'स्वाद में खट्टा होने के बावजूद पाचन के बाद शीतल व मधुर प्रभाव देने वाला और विटामिन सी से भरपूर फल।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Five tastes led by Amla (Sour), plus Kashaya, Madhura', hi: 'अम्ल प्रधान (लवण रहित पंचरस)' },
      guna: { en: 'Laghu (Light), Ruksha (Dry)', hi: 'लघु, रूक्ष' },
      virya: { en: 'Shita (Cooling)', hi: 'शीत' },
      vipaka: { en: 'Madhura (Sweet post-digestive)', hi: 'मधुर' },
      doshaNote: {
        en: 'Celebrated as Tridosha-harmonizing, especially soothing for aggravated Pitta.',
        hi: 'त्रिदोष शामक और विशेष रूप से बढ़े हुए पित्त को शांत करने वाला।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Charaka / Bhavaprakasha Haritakyadi Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (चरक / भावप्रकाश हरीतक्यादि वर्ग)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 100g fresh edible fruit (approx.)', hi: 'प्रति 100 ग्राम ताज़ा फल (अनुमानित)' },
      calories: '44 kcal',
      carbohydrates: '10.2 g',
      fiber: '4.3 g',
      protein: '0.9 g',
      fat: '0.6 g',
      keyMicronutrients: {
        en: 'Very high Vitamin C (~450–600 mg/100g), ellagitannins, gallic acid, polyphenols',
        hi: 'अत्यधिक विटामिन सी, टैनिन और पॉलीफेनॉल एंटीऑक्सीडेंट्स',
      },
    },
    preparationAndQuantity: {
      en: '1 fresh fruit chewed, grated into salads/chutney, or 10–15 ml diluted juice; avoid heavily sugared commercial murabba if managing blood sugar.',
      hi: '1 ताज़ा आँवला चटनी या सलाद में, अथवा 10–15 मि.ली. पानी मिलाकर रस लें; शुगर में मीठा मुरब्बा टालें।',
    },
    conditionGuidance: {
      'iron-deficiency-anaemia': {
        conditionSlug: 'iron-deficiency-anaemia',
        classification: 'pathya',
        explanation: {
          en: 'Rich ascorbic acid dramatically enhances absorption of non-heme iron from lentils, greens, and grains.',
          hi: 'विटामिन सी की प्रचुरता दालों और पत्तेदार सब्ज़ियों के आयरन अवशोषण को कई गुना बढ़ाती है।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'context',
        explanation: {
          en: 'Despite Shita Virya & Madhura Vipaka calming Pitta, raw concentrated sour juice on an empty ulcerated stomach can sting—better taken mildly cooked, as dried churna with warm water, or alongside meals.',
          hi: 'शीत वीर्य होने पर भी बहुत खट्टा कच्चा रस खाली पेट जलन कर सकता है; भोजन के साथ या सूखे आँवले का चूर्ण बेहतर रहता है।',
        },
      },
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'pathya',
        explanation: {
          en: 'Polyphenols and low sugar make fresh unsweetened amla supportive for oxidative and metabolic health.',
          hi: 'बिना चीनी वाला ताज़ा आँवला एंटीऑक्सीडेंट और चयापचय संतुलन के लिए उत्तम पथ्य है।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'pathya',
        explanation: {
          en: 'Antioxidant tannins support vascular and lipid oxidation balance.',
          hi: 'एंटीऑक्सीडेंट गुण लिपिड ऑक्सीकरण और हृदय स्वास्थ्य में सहायक हैं।',
        },
      },
    },
    referenceIds: ['ref-charaka', 'ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'fenugreek',
    name: { en: 'Fenugreek Seeds & Leaves (Methi)', hi: 'मेथी दाना एवं पत्तियाँ' },
    hindiScript: 'मेथी',
    sanskritOrBotanical: 'Methika · Trigonella foenum-graecum',
    category: 'spices',
    categoryLabel: { en: 'Spices & Herbs', hi: 'मसाले एवं जड़ी-बूटियाँ' },
    image: '/images/foods/fenugreek.jpg',
    imageAlt: { en: 'Fresh green fenugreek leaves and stems', hi: 'ताज़ी हरी मेथी' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Warming, bitter culinary seed and leafy green packed with soluble galactomannan fiber.',
      hi: 'गर्म, तिक्त स्वाद वाला मसाला और साग जो घुलनशील गैलेक्टोमैनन फाइबर से समृद्ध है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Tikta (Bitter), Katu (Slightly pungent)', hi: 'तिक्त, कटु' },
      guna: { en: 'Laghu (Light), Snigdha (Mildly unctuous mucilage)', hi: 'लघु, ईषत् स्निग्ध' },
      virya: { en: 'Ushna (Heating)', hi: 'उष्ण' },
      vipaka: { en: 'Katu (Pungent)', hi: 'कटु' },
      doshaNote: {
        en: 'Pacifies Vata and Kapha; excess seeds may elevate Pitta heat.',
        hi: 'वात और कफ को संतुलित करती है; अधिक मेथी दाना पित्त की गर्मी बढ़ा सकता है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Bhavaprakasha Haritakyadi Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (भावप्रकाश)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 10g soaked seeds (typical culinary/daily serve)', hi: 'प्रति 10 ग्राम भीगा मेथी दाना (सामान्य उपयोग)' },
      calories: '32 kcal',
      carbohydrates: '5.8 g',
      fiber: '2.5 g (soluble mucilage)',
      protein: '2.3 g',
      fat: '0.6 g',
      keyMicronutrients: {
        en: '4-hydroxyisoleucine, saponins, iron, manganese, soluble fiber',
        hi: 'घुलनशील फाइबर, सैपोनिन, आयरन, मैंगनीज',
      },
    },
    preparationAndQuantity: {
      en: 'Soak 1 teaspoon (3–5g) overnight and chew with water, or sauté fresh methi leaves lightly with whole-wheat/millet dough.',
      hi: '1 छोटा चम्मच (3–5 ग्राम) रात भर भिगोकर सुबह पानी संग लें, या ताज़ी मेथी के पत्तों की सब्ज़ी/थेपला बनाएँ।',
    },
    conditionGuidance: {
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'pathya',
        explanation: {
          en: 'Soaked methi seed mucilage slows carbohydrate digestion and supports postprandial glucose control.',
          hi: 'भीगे मेथी दाने का घुलनशील रेशा कार्बोहाइड्रेट अवशोषण को धीमा कर शुगर नियंत्रित करने में मदद करता है।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'pathya',
        explanation: {
          en: 'Saponins and soluble fiber aid cholesterol clearance and reduce Kapha-meda heaviness.',
          hi: 'सैपोनिन और फाइबर कोलेस्ट्रॉल कम करने में सहायक हैं।',
        },
      },
      pcos: {
        conditionSlug: 'pcos',
        classification: 'pathya',
        explanation: {
          en: 'Supports insulin sensitivity and warms sluggish Vata-Kapha pelvic circulation.',
          hi: 'इंसुलिन संवेदनशीलता और वात-कफ संतुलन में उपयोगी।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'context',
        explanation: {
          en: 'Seeds are Ushna (heating), so dry roasted powder can aggravate reflux; however, well-soaked mucilage in small quantity may soothe some people.',
          hi: 'मेथी दाना उष्ण होता है, इसलिए सूखा पाउडर एसिडिटी बढ़ा सकता है; केवल हल्की पकी हरी मेथी या थोड़ी भीगी मात्रा परखें।',
        },
      },
      hypothyroidism: {
        conditionSlug: 'hypothyroidism',
        classification: 'pathya',
        explanation: {
          en: 'Warming and digestive-kindling; fresh cooked methi leaves are gentle daily greens.',
          hi: 'उष्ण और अग्निदीपक होने से मंद चयापचय में सहायक।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'bottle-gourd',
    name: { en: 'Bottle Gourd (Lauki)', hi: 'लौकी (अलाबु)' },
    hindiScript: 'लौकी / घीया',
    sanskritOrBotanical: 'Alabu · Lagenaria siceraria',
    category: 'vegetables',
    categoryLabel: { en: 'Vegetables', hi: 'सब्ज़ियाँ' },
    image: '/images/foods/bottle-gourd.jpg',
    imageAlt: { en: 'Fresh green bottle gourd vegetable', hi: 'ताज़ी लौकी' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Hydrating, cooling, easily digestible gourd ideal for soothing heat, blood pressure, and sensitive digestion.',
      hi: 'जल-समृद्ध, शीतल और अत्यंत सुपाच्य सब्ज़ी जो एसिडिटी, रक्तचाप और संवेदनशील पाचन में श्रेष्ठ है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Mildly Sweet)', hi: 'ईषत् मधुर' },
      guna: { en: 'Laghu (Light), Snigdha (Moist)', hi: 'लघु, स्निग्ध' },
      virya: { en: 'Shita (Cooling)', hi: 'शीत' },
      vipaka: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      doshaNote: {
        en: 'Strongly pacifies Pitta; light enough for daily meals when cooked with cumin.',
        hi: 'पित्त को शांत करती है; जीरे के साथ पकाने पर दैनिक भोजन के लिए अत्यंत सुपाच्य।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna orientation (Sweet/tender Alabu, Bhavaprakasha)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (मीठी व नरम अलाबु)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 100g raw edible portion (approx.)', hi: 'प्रति 100 ग्राम कच्ची लौकी (अनुमानित)' },
      calories: '14 kcal',
      carbohydrates: '3.4 g',
      fiber: '0.5–1.2 g',
      protein: '0.6 g',
      fat: '0.02 g',
      keyMicronutrients: {
        en: 'Over 92% water, potassium, trace vitamin C, very low sodium',
        hi: '92% से अधिक जल, पोटैशियम, अत्यंत कम सोडियम',
      },
    },
    preparationAndQuantity: {
      en: 'Always taste a tiny piece first—discard immediately if bitter (cucurbitacin toxicity risk). Prefer freshly cooked soup or sabzi over raw bottled juices.',
      hi: 'पकाने से पहले थोड़ा चख लें—यदि लौकी कड़वी हो तो बिल्कुल उपयोग न करें। कच्चे जूस की अपेक्षा ताज़ी पकी सब्ज़ी या सूप बेहतर है।',
    },
    conditionGuidance: {
      gerd: {
        conditionSlug: 'gerd',
        classification: 'pathya',
        explanation: {
          en: 'Soft, alkaline-tending, cooling gourd calms esophageal irritation and gastric heat.',
          hi: 'नरम और शीतल लौकी पेट की जलन और अम्लपित्त को शांत करती है।',
        },
      },
      hypertension: {
        conditionSlug: 'hypertension',
        classification: 'pathya',
        explanation: {
          en: 'Naturally high water and potassium with negligible sodium make it ideal for low-salt meals.',
          hi: 'पोटैशियम और जल से भरपूर तथा कम सोडियम होने के कारण रक्तचाप में अत्यंत अनुकूल।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'pathya',
        explanation: {
          en: 'Soft soluble moisture eases dry stools when cooked gently with a teaspoon of ghee.',
          hi: 'थोड़े घी में पकी लौकी आँतों को नमी देकर मल त्याग सरल बनाती है।',
        },
      },
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'pathya',
        explanation: {
          en: 'Very low carbohydrate density allows generous vegetable volume on the plate.',
          hi: 'कम कार्बोहाइड्रेट और कम कैलोरी के कारण थाली में भरपूर मात्रा में शामिल की जा सकती है।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'turmeric',
    name: { en: 'Turmeric (Haldi)', hi: 'हल्दी (हरिद्रा)' },
    hindiScript: 'हल्दी',
    sanskritOrBotanical: 'Haridra · Curcuma longa',
    category: 'spices',
    categoryLabel: { en: 'Spices & Herbs', hi: 'मसाले एवं जड़ी-बूटियाँ' },
    image: '/images/foods/turmeric.jpg',
    imageAlt: { en: 'Fresh golden turmeric rhizomes', hi: 'ताज़ी हल्दी की गाँठें' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Foundational golden spice balancing metabolic sluggishness and inflammation across daily cooking.',
      hi: 'दैनिक रसोई का प्रमुख मसाला जो चयापचय की सुस्ती और सूजन को संतुलित करने में सहायक है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Tikta (Bitter), Katu (Pungent)', hi: 'तिक्त, कटु' },
      guna: { en: 'Ruksha (Dry), Laghu (Light)', hi: 'रूक्ष, लघु' },
      virya: { en: 'Ushna (Warming)', hi: 'उष्ण' },
      vipaka: { en: 'Katu (Pungent)', hi: 'कटु' },
      doshaNote: {
        en: 'Strongly clears Kapha and Ama; culinary pinches suit all Doshas, though high-dose supplements may heat Pitta.',
        hi: 'कफ और आम को कम करती है; रसोई में सामान्य मात्रा सभी के लिए अनुकूल, अधिक सप्लीमेंट पित्त बढ़ा सकते हैं।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Bhavaprakasha Haritakyadi Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (भावप्रकाश)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 5g ground spice (~1 tsp culinary use)', hi: 'प्रति 5 ग्राम पिसी हल्दी (~1 छोटा चम्मच)' },
      calories: '16 kcal',
      carbohydrates: '3.2 g',
      fiber: '1.1 g',
      protein: '0.5 g',
      fat: '0.2 g',
      keyMicronutrients: {
        en: 'Curcuminoids, volatile turmerones, manganese, iron (trace)',
        hi: 'करक्यूमिनॉइड्स, वाष्पशील तेल, मैंगनीज',
      },
    },
    preparationAndQuantity: {
      en: 'Use 1/4 to 1/2 tsp daily in cooked vegetables/dal with a little healthy fat (and black pepper when reflux is absent) to aid curcumin absorption.',
      hi: 'दाल या सब्ज़ी में 1/4 से 1/2 छोटा चम्मच थोड़े घी/तेल के साथ पकाएँ (एसिडिटी न हो तो चुटकी भर काली मिर्च अवशोषण बढ़ाती है)।',
    },
    conditionGuidance: {
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'pathya',
        explanation: {
          en: 'Classically paired with Amla (Nishamalaki) in Prameha-oriented traditions to counter metabolic heaviness.',
          hi: 'पारंपरिक रूप से प्रमेह-संदर्भ में आँवले के साथ (निशामलकी) इसका विशेष महत्व है।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'pathya',
        explanation: {
          en: 'Supports hepatic lipid metabolism and Kapha-meda balance.',
          hi: 'लिवर में लिपिड चयापचय और कफ संतुलन में सहायक।',
        },
      },
      pcos: {
        conditionSlug: 'pcos',
        classification: 'pathya',
        explanation: {
          en: 'Warming, anti-inflammatory culinary spice aligning with Kapha-clearing dietary habits.',
          hi: 'कफ कम करने वाले और सूजन-रोधी गुणों के कारण पीसीओएस आहार में उपयोगी।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'context',
        explanation: {
          en: 'Small culinary pinches in cooked food are fine, but concentrated turmeric-pepper shots can irritate active acid reflux.',
          hi: 'सब्ज़ी में सामान्य मात्रा ठीक है, किंतु तेज़ हल्दी-काली मिर्च का काढ़ा सक्रिय एसिडिटी में जलन कर सकता है।',
        },
      },
    },
    referenceIds: ['ref-charaka', 'ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'ginger',
    name: { en: 'Ginger (Adrak / Shunthi)', hi: 'अदरक एवं सोंठ (आर्द्रक / शुण्ठी)' },
    hindiScript: 'अदरक / सोंठ',
    sanskritOrBotanical: 'Ardraka / Shunthi · Zingiber officinale',
    category: 'spices',
    categoryLabel: { en: 'Spices & Herbs', hi: 'मसाले एवं जड़ी-बूटियाँ' },
    image: '/images/foods/ginger.jpg',
    imageAlt: { en: 'Fresh ginger rhizome', hi: 'ताज़ा अदरक' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Universal Agni-kindling root—precious for sluggish digestion and cold stiffness, yet counterproductive in active acid reflux.',
      hi: 'पाचन अग्नि जगाने वाला प्रमुख मसाला—मंद पाचन में अत्यंत उपयोगी, पर सक्रिय एसिडिटी में सीमित रखना चाहिए।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Katu (Pungent)', hi: 'कटु' },
      guna: { en: 'Laghu (Light), Snigdha (Dry ginger) / Guru-Ruksha if excessive fresh', hi: 'लघु, स्निग्ध (सोंठ)' },
      virya: { en: 'Ushna (Heating)', hi: 'उष्ण' },
      vipaka: { en: 'Madhura (Dry Shunthi is gentle post-digestion)', hi: 'मधुर (सोंठ)' },
      doshaNote: {
        en: 'Excellent for Vata and Kapha; aggravates high Pitta / active bleeding or burning.',
        hi: 'वात और कफ के लिए श्रेष्ठ; बढ़े हुए पित्त और जलन में सावधानी आवश्यक।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Bhavaprakasha Haritakyadi Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (भावप्रकाश)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 10g fresh root (culinary slice)', hi: 'प्रति 10 ग्राम ताज़ा अदरक' },
      calories: '8 kcal',
      carbohydrates: '1.8 g',
      fiber: '0.2 g',
      protein: '0.2 g',
      fat: '0.1 g',
      keyMicronutrients: {
        en: 'Gingerols, shogaols, potassium, volatile aromatics',
        hi: 'जिंजरोल्स, शोगोल्स, पाचक वाष्पशील तत्व',
      },
    },
    preparationAndQuantity: {
      en: 'Use 1/2 tsp grated fresh ginger in cooking or warm herbal tea. Dry ginger (Shunthi) is gentler in winter and sluggish digestion.',
      hi: 'भोजन या हर्बल चाय में 1/2 छोटा चम्मच उपयोग करें; मंद पाचन में सोंठ अधिक सौम्य रहती है।',
    },
    conditionGuidance: {
      hypothyroidism: {
        conditionSlug: 'hypothyroidism',
        classification: 'pathya',
        explanation: {
          en: 'Supports sluggish Mandagni, cold intolerance, and digestive motility.',
          hi: 'मंद अग्नि, ठंड के प्रति संवेदनशीलता और सुस्त पाचन को सक्रिय करने में सहायक।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'pathya',
        explanation: {
          en: 'Helps digest heavier meals cleanly and supports peripheral circulation.',
          hi: 'भोजन के पाचन और रक्त परिसंचरण में सहायक।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'pathya',
        explanation: {
          en: 'Warm ginger tea or ginger in khichdi gently stimulates Vata gut motility without harsh laxatives.',
          hi: 'गर्म अदरक चाय या खिचड़ी में अदरक आंतों की गति को सहज रूप से बढ़ाता है।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'apathya',
        explanation: {
          en: 'Ushna Virya and pungent gingerols can worsen lower esophageal burning during active acid reflux flares.',
          hi: 'तीक्ष्ण व उष्ण होने के कारण सक्रिय एसिड रिफ्लक्स और सीने की जलन को बढ़ा सकता है।',
        },
      },
    },
    referenceIds: ['ref-charaka', 'ref-bhavaprakasha'],
  },
  {
    id: 'buttermilk',
    name: { en: 'Spiced Diluted Buttermilk (Takra)', hi: 'तक्र / पतली मट्ठा छाछ' },
    hindiScript: 'छाछ / तक्र',
    sanskritOrBotanical: 'Takra · Churned diluted fermented milk',
    category: 'dairy',
    categoryLabel: { en: 'Dairy & Fats', hi: 'दुग्ध उत्पाद एवं वसा' },
    image: '/images/foods/buttermilk.jpg',
    imageAlt: { en: 'Glass of fresh spiced buttermilk', hi: 'भुने जीरे वाली ताज़ी छाछ' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Distinct from thick curd: churning with water and cumin transforms heavy yogurt into a light digestive elixir.',
      hi: 'गाढ़े दही से भिन्न—पानी और जीरे के साथ मथने पर यह भारी दही को हल्के पाचक पेय में बदल देता है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Amla (Mildly Sour), Kashaya (Astringent)', hi: 'ईषत् अम्ल, कषाय' },
      guna: { en: 'Laghu (Light), Grahi (Gut-regulating)', hi: 'लघु, ग्राही' },
      virya: { en: 'Ushna (Mildly warming when spiced)', hi: 'ईषत् उष्ण' },
      vipaka: { en: 'Madhura / Amla depending on sourness', hi: 'खटास के अनुसार मधुर/अम्ल' },
      doshaNote: {
        en: 'Fresh, non-sour buttermilk pacifies Kapha and Vata; avoid overly sour buttermilk in active Pitta reflux.',
        hi: 'ताज़ी व कम खट्टी छाछ वात-कफ शांत करती है; अधिक खट्टी छाछ अम्लपित्त में टालें।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Sushruta / Charaka Takra Vidhi)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (सुश्रुत / चरक तक्र विधि)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 200ml diluted home-style glass (approx.)', hi: 'प्रति 200 मि.ली. पतली घर की छाछ' },
      calories: '45–60 kcal',
      carbohydrates: '4.5 g',
      fiber: '0 g',
      protein: '3.2 g',
      fat: '1.5 g (skimmed)',
      keyMicronutrients: {
        en: 'Live lactic acid probiotics, calcium, vitamin B12, riboflavin',
        hi: 'प्रोबायोटिक लैक्टिक एसिड बैक्टीरिया, कैल्शियम, विटामिन B12',
      },
    },
    preparationAndQuantity: {
      en: 'Churn 1 part fresh sweet curd with 3–4 parts water, remove butter globules, add roasted cumin and coriander leaves. Drink at midday lunch, not late at night.',
      hi: '1 भाग ताज़े दही में 3–4 भाग पानी मिलाकर मथें, मक्खन हटाएँ और भुना जीरा व हरा धनिया डालकर दोपहर में पिएँ।',
    },
    conditionGuidance: {
      constipation: {
        conditionSlug: 'constipation',
        classification: 'pathya',
        explanation: {
          en: 'Probiotics and warm cumin-hing seasoning support gut flora and smooth midday digestion.',
          hi: 'प्रोबायोटिक्स और जीरा-हींग पाचन व आंतों की सेहत को बेहतर बनाते हैं।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'pathya',
        explanation: {
          en: 'Fat-skimmed Takra replaces heavy dairy while supplying probiotics and gentle satiety.',
          hi: 'मक्खन निकली पतली छाछ भारी डेयरी का हल्का व कोलेस्ट्रॉल-अनुकूल विकल्प है।',
        },
      },
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'pathya',
        explanation: {
          en: 'Low glycemic fermented drink taken at lunch without sugar.',
          hi: 'बिना चीनी के दोपहर में ली जाने वाली कम ग्लाइसेमिक पेय।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'context',
        explanation: {
          en: 'Must be freshly made, very dilute, and non-sour with cooling coriander; sour fermented buttermilk triggers reflux.',
          hi: 'ताज़ी, अत्यंत पतली और बिना खटास वाली छाछ धनिया मिलाकर लें; खट्टी छाछ एसिडिटी बढ़ा सकती है।',
        },
      },
      hypertension: {
        conditionSlug: 'hypertension',
        classification: 'context',
        explanation: {
          en: 'Beneficial low-fat fermented dairy when prepared WITHOUT excess table salt or kala namak.',
          hi: 'बिना अतिरिक्त नमक डाले पीने पर यह कम वसा वाला उपयोगी पेय है।',
        },
      },
    },
    referenceIds: ['ref-sushruta', 'ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'curd',
    name: { en: 'Whole Curd / Yogurt (Dahi)', hi: 'दही (दधि)' },
    hindiScript: 'दही',
    sanskritOrBotanical: 'Dadhi · Fermented whole milk curd',
    category: 'dairy',
    categoryLabel: { en: 'Dairy & Fats', hi: 'दुग्ध उत्पाद एवं वसा' },
    image: '/images/foods/curd.jpg',
    imageAlt: { en: 'Traditional bowl of curd served with meal', hi: 'भोजन के साथ परोसा गया दही' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Classic context-dependent food: probiotic and nourishing, yet heavy and channel-obstructing if eaten daily at night or unspiced.',
      hi: 'संदर्भ-सापेक्ष आहार का प्रमुख उदाहरण: प्रोबायोटिक होते हुए भी रात में या अधिक मात्रा में लेने पर कफ व भारीपन बढ़ा सकता है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Amla (Sour), Madhura (Sweet when fresh)', hi: 'अम्ल, मधुर' },
      guna: { en: 'Guru (Heavy), Snigdha (Unctuous), Abhishyandi (Moisture-retaining)', hi: 'गुरु, स्निग्ध, अभिष्यंदी' },
      virya: { en: 'Ushna (Heating in Ayurveda)', hi: 'उष्ण (आयुर्वेदिक मान्यता अनुसार)' },
      vipaka: { en: 'Amla (Sour)', hi: 'अम्ल' },
      doshaNote: {
        en: 'Pacifies Vata; increases Kapha and Pitta if sour, cold, or consumed at night.',
        hi: 'वात को शांत करता है; खट्टा होने या रात में खाने पर कफ और पित्त बढ़ाता है।',
      },
      propertyBasis: {
        en: 'Classical Charaka Sutrasthana Dadhi rules (not at night, not heated, not daily in Kapha states)',
        hi: 'चरक संहिता दधि नियम (रात्रि में, गर्म करके या कफ में नित्य सेवन वर्जित)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 100g plain whole-milk curd (approx.)', hi: 'प्रति 100 ग्राम सादा दही (अनुमानित)' },
      calories: '60–70 kcal',
      carbohydrates: '4.5 g',
      fiber: '0 g',
      protein: '3.5 g',
      fat: '3.8 g',
      keyMicronutrients: {
        en: 'Probiotics, calcium, phosphorus, vitamin B2 & B12, saturated milk fat',
        hi: 'प्रोबायोटिक्स, कैल्शियम, विटामिन B12, दुग्ध वसा',
      },
    },
    preparationAndQuantity: {
      en: 'Prefer fresh, non-sour curd diluted into Takra, or eat a small bowl (75–100g) at lunch only—never heated and avoid at dinner.',
      hi: 'ताज़ा व कम खट्टा दही केवल दोपहर में सीमित मात्रा (75–100 ग्राम) में लें या छाछ बनाकर उपयोग करें; रात में व गर्म करके न लें।',
    },
    conditionGuidance: {
      gerd: {
        conditionSlug: 'gerd',
        classification: 'apathya',
        explanation: {
          en: 'Sour Amla-vipaka and Ushna nature in Ayurveda often provoke acid reflux and throat heaviness, especially when sour or eaten late.',
          hi: 'अम्ल विपाक और खट्टापन अम्लपित्त व गले में खट्टा पानी आने की समस्या बढ़ा सकता है।',
        },
      },
      pcos: {
        conditionSlug: 'pcos',
        classification: 'apathya',
        explanation: {
          en: 'Heavy Abhishyandi quality increases Kapha congestion; diluted spiced buttermilk is preferred.',
          hi: 'गुरु और अभिष्यंदी गुण कफ व भारीपन बढ़ाते हैं; इसके स्थान पर पतली छाछ बेहतर है।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'context',
        explanation: {
          en: 'Full-fat whole curd adds saturated fat and Kapha heaviness; low-fat curd or skimmed buttermilk in small lunch portions fits better.',
          hi: 'पूर्ण वसा वाला दही भारी होता है; मलाई हटाकर पतली छाछ लेना अधिक उचित है।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'context',
        explanation: {
          en: 'Probiotics help gut flora, though thick unspiced curd can slow sluggish bowels—diluted spiced Takra is gentler.',
          hi: 'प्रोबायोटिक लाभ के लिए गाढ़े दही की अपेक्षा पतली छाछ अधिक सहायक है।',
        },
      },
    },
    referenceIds: ['ref-charaka', 'ref-icmr-nin'],
  },
  {
    id: 'spinach',
    name: { en: 'Spinach (Palak)', hi: 'पालक (पालक्या)' },
    hindiScript: 'पालक',
    sanskritOrBotanical: 'Palakya · Spinacia oleracea',
    category: 'vegetables',
    categoryLabel: { en: 'Vegetables', hi: 'सब्ज़ियाँ' },
    image: '/images/foods/spinach.jpg',
    imageAlt: { en: 'Fresh green spinach leaves', hi: 'ताज़े हरे पालक के पत्ते' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Folate and potassium powerhouse that shines when cooked lightly with spices and Vitamin C, rather than eaten raw in large bowls.',
      hi: 'फोलेट और पोटैशियम से भरपूर पत्तेदार साग; कच्चे के बजाय हल्का पकाकर मसालों व नींबू के साथ लेना श्रेष्ठ है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Mildly sweet), Kashaya (Astringent)', hi: 'मधुर, कषाय' },
      guna: { en: 'Guru (Slightly heavy if raw), Ruksha (Dry)', hi: 'ईषत् गुरु, रूक्ष' },
      virya: { en: 'Shita (Cooling)', hi: 'शीत' },
      vipaka: { en: 'Katu / Madhura', hi: 'कटु / मधुर' },
      doshaNote: {
        en: 'Calms Pitta; raw spinach can aggravate Vata bloating or sluggish bowels.',
        hi: 'पित्त को शांत करता है; कच्चा पालक वात व गैस बढ़ा सकता है।',
      },
      propertyBasis: {
        en: 'Traditional Shaka Varga orientation + modern oxalate/goitrogen context',
        hi: 'पारंपरिक शाक वर्ग संदर्भ एवं आधुनिक ऑक्सालेट समझ',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 100g fresh leaves (approx.)', hi: 'प्रति 100 ग्राम ताज़े पत्ते (अनुमानित)' },
      calories: '23 kcal',
      carbohydrates: '3.6 g',
      fiber: '2.2 g',
      protein: '2.9 g',
      fat: '0.4 g',
      keyMicronutrients: {
        en: 'Folate, potassium, magnesium, beta-carotene, non-heme iron (partially bound by oxalates)',
        hi: 'फोलेट, पोटैशियम, मैग्नीशियम, बीटा-कैरोटीन, आयरन (ऑक्सालेट के कारण आंशिक अवशोषण)',
      },
    },
    preparationAndQuantity: {
      en: 'Blanch or steam lightly and discard excess cooking water if kidney-stone prone; pair with dal + lemon juice rather than paneer/milk (calcium competes with iron).',
      hi: 'हल्का उबालकर या पकाकर पिएँ/खाएँ; आयरन अवशोषण के लिए नींबू के साथ लें, दूध या पनीर के साथ नहीं।',
    },
    conditionGuidance: {
      'iron-deficiency-anaemia': {
        conditionSlug: 'iron-deficiency-anaemia',
        classification: 'context',
        explanation: {
          en: 'Provides folate and modest iron, yet oxalates limit iron uptake; pair with Vitamin C (lemon/amla) and combine with lentils/sesame rather than relying on spinach alone.',
          hi: 'फोलेट और आयरन देता है पर ऑक्सालेट अवशोषण घटाते हैं—इसलिए केवल पालक पर निर्भर न रहकर दाल, तिल व नींबू के साथ खाएँ।',
        },
      },
      hypertension: {
        conditionSlug: 'hypertension',
        classification: 'pathya',
        explanation: {
          en: 'Rich potassium and natural dietary nitrates support healthy endothelial relaxation.',
          hi: 'पोटैशियम और प्राकृतिक नाइट्रेट्स रक्तचाप संतुलन में सहायक हैं।',
        },
      },
      hypothyroidism: {
        conditionSlug: 'hypothyroidism',
        classification: 'context',
        explanation: {
          en: 'Always eat cooked rather than in daily raw green smoothies, as thorough cooking reduces goitrogenic compounds.',
          hi: 'कच्चे स्मूदी के बजाय अच्छी तरह पकाकर ही खाएँ ताकि गॉयट्रोजेनिक प्रभाव कम हो।',
        },
      },
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'pathya',
        explanation: {
          en: 'Ultra-low glycemic load leafy green adding bulk and micronutrients to meals.',
          hi: 'अत्यंत कम ग्लाइसेमिक भार के साथ पोषक तत्व और फाइबर देता है।',
        },
      },
    },
    referenceIds: ['ref-icmr-nin', 'ref-who-nutrition'],
  },
  {
    id: 'pomegranate',
    name: { en: 'Pomegranate (Anaar / Dadima)', hi: 'अनार (दाड़िम)' },
    hindiScript: 'अनार',
    sanskritOrBotanical: 'Dadima · Punica granatum',
    category: 'fruits',
    categoryLabel: { en: 'Fruits', hi: 'फल' },
    image: '/images/foods/pomegranate.jpg',
    imageAlt: { en: 'Opened fresh ruby pomegranate', hi: 'ताज़ा अनार के दाने' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Classical heart-friendly and blood-supporting fruit (Rakta-prasadan) that balances heat without provoking acidity.',
      hi: 'हृदय और रक्त-पोषण के लिए उत्तम शास्त्रीय फल, जो बिना अम्लता बढ़ाए शीतलता देता है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Sweet), Kashaya (Astringent), mild Amla', hi: 'मधुर, कषाय, ईषत् अम्ल' },
      guna: { en: 'Laghu (Light), Snigdha (Gently moist)', hi: 'लघु, स्निग्ध' },
      virya: { en: 'Anushna / Shita (Not heating; sweet variety is soothing)', hi: 'अनुष्ण / शीत (मीठा अनार)' },
      vipaka: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      doshaNote: {
        en: 'Sweet Dadima is famed as Tridosha-pacifying and supportive for Pitta and Rakta.',
        hi: 'मीठा अनार त्रिदोष शामक और पित्त व रक्त के लिए विशेष अनुकूल है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Charaka / Bhavaprakasha Phala Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (चरक / भावप्रकाश फल वर्ग)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 100g fresh arils (approx.)', hi: 'प्रति 100 ग्राम अनार दाने (अनुमानित)' },
      calories: '83 kcal',
      carbohydrates: '18.7 g',
      fiber: '4.0 g',
      protein: '1.7 g',
      fat: '1.2 g',
      keyMicronutrients: {
        en: 'Punicalagins, anthocyanins, potassium, vitamin C, vitamin K',
        hi: 'प्यूनिकैलाजिन्स, एंथोसायनिन, पोटैशियम, विटामिन सी',
      },
    },
    preparationAndQuantity: {
      en: 'Eat whole fresh arils (about 1/2 to 1 small bowl) rather than strained commercial juice so the fiber stays intact.',
      hi: 'डिब्बाबंद जूस के बजाय फाइबर सहित ताज़े दाने (आधी से एक छोटी कटोरी) खाएँ।',
    },
    conditionGuidance: {
      'iron-deficiency-anaemia': {
        conditionSlug: 'iron-deficiency-anaemia',
        classification: 'pathya',
        explanation: {
          en: 'Vitamin C and polyphenols support iron absorption and classical Rakta-tissue nourishment.',
          hi: 'विटामिन सी और पॉलीफेनॉल आयरन अवशोषण व रक्त-धातु पोषण में सहायक हैं।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'pathya',
        explanation: {
          en: 'Choose sweet ruby varieties (not overly sour ones); gentle astringency cools gastric irritation.',
          hi: 'मीठा अनार चुनें—इसका कषाय-मधुर स्वाद पेट की जलन को शांत करता है।',
        },
      },
      hypertension: {
        conditionSlug: 'hypertension',
        classification: 'pathya',
        explanation: {
          en: 'Polyphenols and potassium support healthy vascular nitric oxide activity.',
          hi: 'पॉलीफेनॉल और पोटैशियम रक्त वाहिकाओं की सेहत में सहायक हैं।',
        },
      },
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'context',
        explanation: {
          en: 'Whole seeds in modest 1/2-cup portion offer fiber and antioxidants; avoid strained pomegranate juice which spikes blood sugar.',
          hi: 'सीमित मात्रा में फाइबर सहित दाने लिए जा सकते हैं, लेकिन छना हुआ जूस शुगर बढ़ा सकता है।',
        },
      },
    },
    referenceIds: ['ref-charaka', 'ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'almonds',
    name: { en: 'Soaked & Peeled Almonds (Badam)', hi: 'भीगे व छिले बादाम (वाताद)' },
    hindiScript: 'भीगे बादाम',
    sanskritOrBotanical: 'Vatada · Prunus dulcis',
    category: 'nuts-seeds',
    categoryLabel: { en: 'Nuts & Seeds', hi: 'मेवे एवं बीज' },
    image: '/images/foods/almonds.jpg',
    imageAlt: { en: 'Raw almonds in a small bowl', hi: 'कटोरी में बादाम' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Nourishing monounsaturated-fat nut—soaking and peeling softens its heating, tannin-rich skin for calmer digestion.',
      hi: 'स्वास्थ्यवर्धक वसा से युक्त मेवा—भिगोकर छीलने से इसकी उष्ण और टैनिन युक्त परत हट जाती है, जिससे यह सुपाच्य बनता है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      guna: { en: 'Guru (Heavy), Snigdha (Unctuous)', hi: 'गुरु, स्निग्ध' },
      virya: { en: 'Ushna (Mildly warming; softer when soaked & peeled)', hi: 'ईषत् उष्ण (भिगोने पर सौम्य)' },
      vipaka: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      doshaNote: {
        en: 'Nourishes Vata; large handfuls can weigh down Kapha or heat Pitta if unsoaked.',
        hi: 'वात को पोषण देता है; अधिक मात्रा कफ बढ़ा सकती है, और बिना छिलका उतारे पित्त को गर्म कर सकता है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna orientation + practical kitchen Samskara',
        hi: 'पारंपरिक द्रव्यगुण एवं आहार संस्कार पद्धति',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 10g (~8–9 almonds)', hi: 'प्रति 10 ग्राम (~8–9 बादाम)' },
      calories: '58 kcal',
      carbohydrates: '2.2 g',
      fiber: '1.2 g',
      protein: '2.1 g',
      fat: '5.0 g (mostly MUFA)',
      keyMicronutrients: {
        en: 'Vitamin E, magnesium, manganese, monounsaturated fatty acids',
        hi: 'विटामिन E, मैग्नीशियम, मोनोअनसैचुरेटेड फैटी एसिड',
      },
    },
    preparationAndQuantity: {
      en: 'Soak 5–8 almonds overnight, peel off the brown skin in the morning, and chew thoroughly.',
      hi: '5–8 बादाम रात भर भिगोकर सुबह छिलका उतारकर अच्छी तरह चबाकर खाएँ।',
    },
    conditionGuidance: {
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'pathya',
        explanation: {
          en: 'Small measured portion (6–8 soaked almonds) provides heart-healthy MUFA and vitamin E when replacing refined snacks.',
          hi: 'सीमित मात्रा (6–8 भीगे बादाम) तले नाश्ते के स्थान पर हृदय-अनुकूल वसा देती है।',
        },
      },
      pcos: {
        conditionSlug: 'pcos',
        classification: 'pathya',
        explanation: {
          en: 'Magnesium, fiber, and healthy fats steady morning blood sugar and energy.',
          hi: 'मैग्नीशियम और स्वस्थ वसा सुबह की ऊर्जा व शुगर को स्थिर रखते हैं।',
        },
      },
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'pathya',
        explanation: {
          en: 'Low carbohydrate nut that curbs mid-morning glucose dips and cravings.',
          hi: 'कम कार्बोहाइड्रेट होने से भूख नियंत्रित करता है और शुगर नहीं बढ़ाता।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'context',
        explanation: {
          en: 'Eat only 4–5 soaked & peeled almonds; dry roasted salted almonds with skin can trigger reflux.',
          hi: 'केवल 4–5 भीगे और छिले हुए बादाम ही लें; भुने व नमकीन बादाम जलन बढ़ा सकते हैं।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'ghee',
    name: { en: 'Cow Ghee (Clarified Butter)', hi: 'गाय का घी (गोघृत)' },
    hindiScript: 'गाय का घी',
    sanskritOrBotanical: 'Goghrita · Clarified milk fat',
    category: 'dairy',
    categoryLabel: { en: 'Dairy & Fats', hi: 'दुग्ध उत्पाद एवं वसा' },
    image: '/images/foods/ghee.jpg',
    imageAlt: { en: 'Traditional vessel for serving clarified butter ghee', hi: 'पारंपरिक पात्र में घी' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Revered digestive and tissue lubricator in small doses—soothing for dry constipation and acidity, yet requires strict portion restraint in high cholesterol.',
      hi: 'सीमित मात्रा में पाचन व आँतों के लिए स्निग्ध पोषक—कब्ज व जलन में सहायक, पर उच्च कोलेस्ट्रॉल में अत्यंत सीमित रखना आवश्यक।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      guna: { en: 'Snigdha (Unctuous), Mridu (Soft), Guru in excess', hi: 'स्निग्ध, मृदु, अधिक मात्रा में गुरु' },
      virya: { en: 'Shita (Cooling)', hi: 'शीत' },
      vipaka: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      doshaNote: {
        en: 'Balances Vata and Pitta gracefully in measured drops; excess increases Kapha and Medas.',
        hi: 'सीमित मात्रा में वात व पित्त को संतुलित करता है; अधिक सेवन कफ व मेद बढ़ाता है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Charaka / Ashtanga Hridaya)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (चरक / अष्टांग हृदय)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 5g (~1 small teaspoon)', hi: 'प्रति 5 ग्राम (~1 छोटा चम्मच)' },
      calories: '45 kcal',
      carbohydrates: '0 g',
      fiber: '0 g',
      protein: '0 g',
      fat: '5.0 g (~3.1 g saturated fat)',
      keyMicronutrients: {
        en: 'Butyric acid (short-chain fat), fat-soluble vitamins A, D, E, K',
        hi: 'ब्यूटिरिक एसिड, वसा-घुलनशील विटामिन A, D, E, K',
      },
    },
    preparationAndQuantity: {
      en: 'Measure deliberately: 1/2 to 1 teaspoon on warm dal or khichdi; avoid deep-frying in ghee or adding pools of ghee over heavy sweets.',
      hi: 'मात्रा नापकर लें: गर्म दाल या खिचड़ी में 1/2 से 1 छोटा चम्मच; घी में गहरे तले व्यंजनों से बचें।',
    },
    conditionGuidance: {
      constipation: {
        conditionSlug: 'constipation',
        classification: 'pathya',
        explanation: {
          en: '1 teaspoon of warm ghee in evening khichdi or warm water/milk softens dry Vata stools.',
          hi: 'खिचड़ी या गुनगुने पानी के साथ 1 चम्मच घी वात-जन्य सूखी कब्ज को नरम करता है।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'context',
        explanation: {
          en: 'Small 1/2 tsp trace in mild meals is cooling (Shita Virya), whereas heavy oily curries slow gastric emptying and worsen reflux.',
          hi: 'हल्के भोजन में आधा चम्मच घी शीतल है, पर अधिक चिकनाई पाचन धीमा कर रिफ्लक्स बढ़ा सकती है।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'apathya',
        explanation: {
          en: 'High saturated-fat density (~62% saturated) can raise LDL cholesterol when added liberally; restrict or substitute with unsaturated seed oils.',
          hi: 'संतृप्त वसा की अधिकता एलडीएल कोलेस्ट्रॉल बढ़ा सकती है; डिस्लिपिडेमिया में इसे बहुत सीमित या बंद रखें।',
        },
      },
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'context',
        explanation: {
          en: 'A tiny 1/2 tsp with whole grains lowers glycemic spike slightly, but excess calories worsen insulin resistance.',
          hi: 'रोटी पर आधा चम्मच ठीक है, लेकिन अधिक मात्रा कैलोरी और इंसुलिन प्रतिरोध बढ़ा सकती है।',
        },
      },
    },
    referenceIds: ['ref-charaka', 'ref-ashtanga', 'ref-icmr-nin'],
  },
  {
    id: 'cinnamon',
    name: { en: 'True Cinnamon (Dalchini)', hi: 'दालचीनी (त्वक्)' },
    hindiScript: 'दालचीनी',
    sanskritOrBotanical: 'Tvak · Cinnamomum verum',
    category: 'spices',
    categoryLabel: { en: 'Spices & Herbs', hi: 'मसाले एवं जड़ी-बूटियाँ' },
    image: '/images/foods/cinnamon.jpg',
    imageAlt: { en: 'Rolled Ceylon cinnamon bark quills', hi: 'दालचीनी की छाल' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Aromatic warming bark prized for sluggish metabolism and glucose support, though warming spices require caution in reflux.',
      hi: 'सुगंधित और उष्ण छाल जो धीमे चयापचय व शुगर संतुलन में सहायक है, पर एसिडिटी में सावधानी आवश्यक है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Katu (Pungent), Tikta (Bitter), Madhura (Sweet undertone)', hi: 'कटु, तिक्त, ईषत् मधुर' },
      guna: { en: 'Laghu (Light), Ruksha (Dry), Tikshna (Penetrating)', hi: 'लघु, रूक्ष, तीक्ष्ण' },
      virya: { en: 'Ushna (Heating)', hi: 'उष्ण' },
      vipaka: { en: 'Katu (Pungent)', hi: 'कटु' },
      doshaNote: {
        en: 'Pacifies Kapha and Vata; excess can provoke Pitta heat.',
        hi: 'कफ व वात को कम करती है; अधिक मात्रा पित्त बढ़ा सकती है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Bhavaprakasha Karpuradi Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (भावप्रकाश)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 2g pinch/stick (~1/2 tsp)', hi: 'प्रति 2 ग्राम (~1/2 छोटा चम्मच)' },
      calories: '5 kcal',
      carbohydrates: '1.6 g',
      fiber: '1.1 g',
      protein: '0.1 g',
      fat: '0 g',
      keyMicronutrients: {
        en: 'Cinnamaldehyde, polyphenols; prefer true Ceylon cinnamon (lower coumarin)',
        hi: 'सिनामाल्डिहाइड, पॉलीफेनॉल (सिलोन दालचीनी अधिक सुरक्षित)',
      },
    },
    preparationAndQuantity: {
      en: 'Steep a 1-inch Ceylon cinnamon stick in herbal tea or oats (up to 1/4–1/2 tsp daily); avoid mega-dosing cassia cinnamon.',
      hi: 'चाय या दलिया में 1 इंच का टुकड़ा या 1/4–1/2 छोटा चम्मच डालें; अत्यधिक मात्रा न लें।',
    },
    conditionGuidance: {
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'pathya',
        explanation: {
          en: 'Aromatic polyphenols support insulin sensitivity and add natural sweetness without sugar.',
          hi: 'बिना चीनी के प्राकृतिक मिठास और इंसुलिन संवेदनशीलता में सहायक।',
        },
      },
      pcos: {
        conditionSlug: 'pcos',
        classification: 'pathya',
        explanation: {
          en: 'Supports Kapha clearing and steady glucose metabolism.',
          hi: 'कफ संतुलन और ग्लूकोज़ चयापचय में उपयोगी।',
        },
      },
      hypothyroidism: {
        conditionSlug: 'hypothyroidism',
        classification: 'pathya',
        explanation: {
          en: 'Warming spice that stimulates circulation and digestive warmth.',
          hi: 'उष्ण प्रकृति के कारण मंद चयापचय और पाचन को ऊर्जा देती है।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'apathya',
        explanation: {
          en: 'Tikshna and Ushna qualities can aggravate mucosal burning in active acid reflux.',
          hi: 'तीक्ष्ण व उष्ण होने से सक्रिय अम्लपित्त में जलन बढ़ा सकती है।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'cumin',
    name: { en: 'Cumin Seeds (Jeera)', hi: 'जीरा (जीरक)' },
    hindiScript: 'जीरा',
    sanskritOrBotanical: 'Jiraka · Cuminum cyminum',
    category: 'spices',
    categoryLabel: { en: 'Spices & Herbs', hi: 'मसाले एवं जड़ी-बूटियाँ' },
    image: '/images/foods/cumin.jpg',
    imageAlt: { en: 'Whole dried cumin seeds', hi: 'साबुत जीरा' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Everyday digestive anchor (Dipana-Pachana) gentle enough to soothe bloating without fiery irritation.',
      hi: 'रसोई का नित्य पाचक मसाला जो बिना अधिक जलन के गैस, भारीपन और अपच को शांत करता है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Katu (Pungent)', hi: 'कटु' },
      guna: { en: 'Laghu (Light), Ruksha (Dry)', hi: 'लघु, रूक्ष' },
      virya: { en: 'Ushna (Mildly warm, far gentler than chili)', hi: 'ईषत् उष्ण (सौम्य)' },
      vipaka: { en: 'Katu (Pungent)', hi: 'कटु' },
      doshaNote: {
        en: 'Balances Vata and Kapha gently; small roasted quantities are tolerated even by Pitta.',
        hi: 'वात और कफ को संतुलित करता है; भुने हुए जीरे की हल्की मात्रा पित्त के लिए भी सहज है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Bhavaprakasha Haritakyadi Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (भावप्रकाश)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 5g (~1 tsp roasted seeds)', hi: 'प्रति 5 ग्राम (~1 छोटा चम्मच भुना जीरा)' },
      calories: '19 kcal',
      carbohydrates: '2.2 g',
      fiber: '0.5 g',
      protein: '0.9 g',
      fat: '1.1 g',
      keyMicronutrients: {
        en: 'Cuminaldehyde, thymol, iron (high concentration per weight), manganese',
        hi: 'क्यूमिनैल्डिहाइड, आयरन, मैंगनीज',
      },
    },
    preparationAndQuantity: {
      en: 'Dry roast lightly and crush for buttermilk, or temper gently in 1/2 tsp oil/ghee for dals and vegetables.',
      hi: 'हल्का भूनकर छाछ में मिलाएँ या दाल-सब्ज़ी में तड़के के रूप में उपयोग करें।',
    },
    conditionGuidance: {
      constipation: {
        conditionSlug: 'constipation',
        classification: 'pathya',
        explanation: {
          en: 'Warm cumin-coriander-fennel tea eases trapped gas and supports smooth peristalsis.',
          hi: 'जीरा-धनिया-सौंफ का गुनगुना पानी गैस कम कर मल त्याग सहज बनाता है।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'pathya',
        explanation: {
          en: 'In moderation (especially boiled jeera water or roasted jeera with coriander), calms bloating without the burn of chili or pepper.',
          hi: 'धनिया व सौंफ के साथ हल्का जीरा पानी बिना जलन के पेट फूलना कम करता है।',
        },
      },
      'iron-deficiency-anaemia': {
        conditionSlug: 'iron-deficiency-anaemia',
        classification: 'pathya',
        explanation: {
          en: 'Enhances digestive fire (Agni) to absorb nutrients cleanly and adds trace iron.',
          hi: 'पाचन अग्नि को प्रबल कर पोषक तत्वों के अवशोषण में मदद करता है।',
        },
      },
      hypothyroidism: {
        conditionSlug: 'hypothyroidism',
        classification: 'pathya',
        explanation: {
          en: 'Gentle everyday Dipana spice that keeps sluggish digestion moving.',
          hi: 'मंद पाचन को सक्रिय रखने वाला सहज दैनिक मसाला।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'black-pepper',
    name: { en: 'Black Pepper (Kali Mirch)', hi: 'काली मिर्च (मरिच)' },
    hindiScript: 'काली मिर्च',
    sanskritOrBotanical: 'Maricha · Piper nigrum',
    category: 'spices',
    categoryLabel: { en: 'Spices & Herbs', hi: 'मसाले एवं जड़ी-बूटियाँ' },
    image: '/images/foods/black-pepper.jpg',
    imageAlt: { en: 'Whole dried black peppercorns', hi: 'काली मिर्च के दाने' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Sharply penetrating spice that clears Kapha and boosts bioavailability, yet strongly unsuitable in acid reflux.',
      hi: 'कफ व भारीपन काटने वाला तीक्ष्ण मसाला, जो पोषक तत्वों का अवशोषण बढ़ाता है पर एसिडिटी में वर्जित है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Katu (Pungent)', hi: 'कटु' },
      guna: { en: 'Laghu (Light), Tikshna (Sharp), Ruksha (Dry)', hi: 'लघु, तीक्ष्ण, रूक्ष' },
      virya: { en: 'Ushna (Heating)', hi: 'उष्ण' },
      vipaka: { en: 'Katu (Pungent)', hi: 'कटु' },
      doshaNote: {
        en: 'Strong Kapha-Vata reducer; aggravates Pitta and mucosal burning.',
        hi: 'कफ और वात का नाशक; पित्त और जलन को बढ़ाती है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Trikatu component, Bhavaprakasha)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (त्रिकटु घटक, भावप्रकाश)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 2g freshly cracked (~1/2 tsp)', hi: 'प्रति 2 ग्राम ताज़ी कुटी काली मिर्च' },
      calories: '5 kcal',
      carbohydrates: '1.3 g',
      fiber: '0.5 g',
      protein: '0.2 g',
      fat: '0.1 g',
      keyMicronutrients: {
        en: 'Piperine (enhances curcumin & nutrient absorption), manganese',
        hi: 'पाइपरिन (करक्यूमिन अवशोषण सहायक), मैंगनीज',
      },
    },
    preparationAndQuantity: {
      en: 'A light pinch (2–3 cracked peppercorns) over warm soups or turmeric dishes; avoid in fiery spicy blends if prone to heartburn.',
      hi: 'सूप या हल्दी वाले भोजन में चुटकी भर (2–3 दाने) डालें; सीने में जलन हो तो टालें।',
    },
    conditionGuidance: {
      hypothyroidism: {
        conditionSlug: 'hypothyroidism',
        classification: 'pathya',
        explanation: {
          en: 'Supports sluggish digestion and Kapha heaviness when used in measured culinary pinches.',
          hi: 'मंद पाचन और कफ भारीपन में सीमित रसोई मात्रा में सहायक।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'pathya',
        explanation: {
          en: 'Sharp clearing quality supports fat digestion and curbs Kapha accumulation.',
          hi: 'तीक्ष्ण गुण वसा पाचन और कफ-मेद कम करने में सहायक हैं।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'apathya',
        explanation: {
          en: 'Pungent piperine and Ushna-Tikshna qualities stimulate gastric acid and irritate inflamed mucosa.',
          hi: 'तीक्ष्ण व उष्ण गुण आमाशय में अम्ल स्राव और जलन बढ़ाते हैं।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'jaggery',
    name: { en: 'Unrefined Jaggery (Gud)', hi: 'गुड़ (गुड)' },
    hindiScript: 'गुड़',
    sanskritOrBotanical: 'Guda · Unrefined sugarcane concentrate',
    category: 'sweeteners-beverages',
    categoryLabel: { en: 'Sweeteners & Beverages', hi: 'मीठे पदार्थ एवं पेय' },
    image: '/images/foods/jaggery.jpg',
    imageAlt: { en: 'Traditional golden-brown jaggery blocks', hi: 'पारंपरिक गुड़ की भेली' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Old unrefined jaggery offers trace minerals over white sugar, yet remains a concentrated sugar unsuitable in diabetes or high triglycerides.',
      hi: 'सफेद चीनी की तुलना में खनिज युक्त होते हुए भी यह सघन शर्करा है—मधुमेह व उच्च ट्राइग्लिसराइड्स में यह अपथ्य है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      guna: { en: 'Guru (Heavy), Snigdha (Fresh jaggery); lighter when aged (Purana Guda)', hi: 'नया गुड़ गुरु-स्निग्ध; पुराना गुड़ अपेक्षाकृत लघु' },
      virya: { en: 'Ushna (Mildly warming)', hi: 'ईषत् उष्ण' },
      vipaka: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      doshaNote: {
        en: 'Small amounts of aged jaggery soothe Vata; fresh or large amounts increase Kapha and Medas.',
        hi: 'थोड़ी मात्रा वात शांत करती है; अधिक या नया गुड़ कफ व मेद बढ़ाता है।',
      },
      propertyBasis: {
        en: 'Traditional Ikshu Varga principles (Charaka / Sushruta)',
        hi: 'पारंपरिक इक्षु वर्ग नियम (चरक / सुश्रुत)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 10g (~2 tsp grated)', hi: 'प्रति 10 ग्राम (~2 छोटे चम्मच)' },
      calories: '38 kcal',
      carbohydrates: '9.8 g (mostly sucrose)',
      fiber: '0 g',
      protein: '0.04 g',
      fat: '0 g',
      keyMicronutrients: {
        en: 'Trace iron (~1 mg/10g), potassium, magnesium (varies widely by processing)',
        hi: 'सूक्ष्म आयरन, पोटैशियम, मैग्नीशियम (प्रसंस्करण अनुसार भिन्न)',
      },
    },
    preparationAndQuantity: {
      en: 'If metabolically healthy, limit to a small 5–10g piece after a winter meal; do not treat jaggery as a "free sugar-free food" for diabetes.',
      hi: 'स्वस्थ चयापचय में भोजन के बाद केवल छोटा टुकड़ा (5–10 ग्राम) लें; इसे मधुमेह-सुरक्षित न समझें।',
    },
    conditionGuidance: {
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'apathya',
        explanation: {
          en: 'Despite being unrefined, jaggery is ~95% sucrose/glucose-fructose and spikes blood glucose just like sugar.',
          hi: 'अपरिष्कृत होने के बावजूद गुड़ में लगभग 95% शर्करा होती है, जो शुगर को तेज़ी से बढ़ाती है।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'apathya',
        explanation: {
          en: 'Concentrated simple sugars promote hepatic triglyceride synthesis.',
          hi: 'अतिरिक्त सरल शर्करा लिवर में ट्राइग्लिसराइड्स बढ़ा सकती है।',
        },
      },
      pcos: {
        conditionSlug: 'pcos',
        classification: 'apathya',
        explanation: {
          en: 'Rapid insulin spikes from sweet snacks worsen hyperinsulinemia in PCOS.',
          hi: 'मीठे से होने वाला तेज़ इंसुलिन उछाल पीसीओएस में हार्मोनल असंतुलन बढ़ाता है।',
        },
      },
      'iron-deficiency-anaemia': {
        conditionSlug: 'iron-deficiency-anaemia',
        classification: 'context',
        explanation: {
          en: 'Often paired with roasted sesame or chana as a traditional iron helper, though iron content per safe serving is modest—never rely on jaggery alone for anaemia.',
          hi: 'तिल या भुने चने के साथ पारंपरिक रूप से लिया जाता है, पर एक सीमित टुकड़े में आयरन कम ही होता है—अकेले गुड़ पर निर्भर न रहें।',
        },
      },
    },
    referenceIds: ['ref-charaka', 'ref-icmr-nin', 'ref-who-nutrition'],
  },
  {
    id: 'banana',
    name: { en: 'Ripe Banana (Kela)', hi: 'पका केला (कदली फल)' },
    hindiScript: 'केला',
    sanskritOrBotanical: 'Kadali · Musa paradisiaca',
    category: 'fruits',
    categoryLabel: { en: 'Fruits', hi: 'फल' },
    image: '/images/foods/banana.jpg',
    imageAlt: { en: 'Ripe yellow bananas', hi: 'पके पीले केले' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Potassium-rich, cooling fruit that soothes acid reflux and builds bulk—yet heavy and glycemic when overconsumed.',
      hi: 'पोटैशियम युक्त और शीतल फल जो एसिडिटी में शांत करता है, पर मधुमेह और भारी कफ में मात्रा सीमित रखनी पड़ती है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Sweet), Kashaya (Astringent undertone)', hi: 'मधुर, ईषत् कषाय' },
      guna: { en: 'Guru (Heavy), Snigdha (Unctuous)', hi: 'गुरु, स्निग्ध' },
      virya: { en: 'Shita (Cooling)', hi: 'शीत' },
      vipaka: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      doshaNote: {
        en: 'Calms Pitta and mild Vata; increases Kapha heaviness if eaten chilled or in excess.',
        hi: 'पित्त को शांत करता है; अधिक खाने या रात में लेने पर कफ बढ़ाता है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Bhavaprakasha Phala Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (भावप्रकाश फल वर्ग)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 100g ripe fruit (~1 medium-small banana)', hi: 'प्रति 100 ग्राम पका केला' },
      calories: '89 kcal',
      carbohydrates: '22.8 g',
      fiber: '2.6 g',
      protein: '1.1 g',
      fat: '0.3 g',
      keyMicronutrients: {
        en: 'Potassium (~358 mg), vitamin B6, magnesium, soluble pectin',
        hi: 'पोटैशियम (~358 मिग्रा), विटामिन B6, पेक्टिन फाइबर',
      },
    },
    preparationAndQuantity: {
      en: 'Choose spotted, naturally ripe (not unripe astringent) bananas during midday; a pinch of cardamom helps digestion.',
      hi: 'दोपहर में अच्छी तरह पका केला (चुटकी भर इलायची के साथ) खाएँ; कच्चा केला कब्ज बढ़ा सकता है।',
    },
    conditionGuidance: {
      gerd: {
        conditionSlug: 'gerd',
        classification: 'pathya',
        explanation: {
          en: 'Soft, low-acid, cooling texture coats the stomach lining gently during mild reflux.',
          hi: 'कम अम्लीय और शीतल होने से पेट की परत को सौम्य सुरक्षा देता है।',
        },
      },
      hypertension: {
        conditionSlug: 'hypertension',
        classification: 'pathya',
        explanation: {
          en: 'High potassium content supports sodium-potassium fluid balance.',
          hi: 'पोटैशियम की अधिकता रक्तचाप संतुलन में सहायक है।',
        },
      },
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'context',
        explanation: {
          en: 'Overripe bananas have higher free sugars; only half a small firm-ripe banana paired with nuts/protein may fit individual glucose targets.',
          hi: 'अधिक पका केला शुगर बढ़ाता है; आवश्यकतानुसार केवल आधा मध्यम केला मेवों के साथ लिया जा सकता है।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'context',
        explanation: {
          en: 'Fully ripe banana softens stools with pectin, whereas unripe/semi-ripe banana is astringent and constipating.',
          hi: 'पूर्ण पका केला मल नरम करता है, किंतु कच्चा/अधपका केला कब्ज बढ़ा सकता है।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'refined-snacks',
    name: { en: 'Deep-Fried & Refined-Flour Snacks', hi: 'मैदे व गहरे तले नाश्ते (समोसा/पकौड़े)' },
    hindiScript: 'तले व मैदा युक्त व्यंजन',
    sanskritOrBotanical: 'Guru-Vidahi Ahara · Refined wheat + oxidized oils',
    category: 'grains',
    categoryLabel: { en: 'Grains & Processed Foods', hi: 'अनाज एवं प्रसंस्कृत आहार' },
    image: '/images/foods/refined-snacks.jpg',
    imageAlt: { en: 'Deep fried Indian samosa snack', hi: 'तला हुआ समोसा' },
    generalClassification: 'apathya',
    shortSummary: {
      en: 'Classic Apathya across modern metabolic and digestive disorders: heavy, low-fiber, oil-dense, and Pitta-Kapha aggravating.',
      hi: 'चयापचय और पाचन रोगों में प्रमुख अपथ्य: भारी, रेशा-रहित, अधिक वसायुक्त और पित्त-कफ को कुपित करने वाला।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Lavana (Excess salty), Madhura (Refined starch)', hi: 'अति लवण, विकृत मधुर' },
      guna: { en: 'Guru (Heavy), Snigdha/Ati-snigdha (Excess oily), Vidahi (Burning)', hi: 'गुरु, अति-स्निग्ध, विदाही' },
      virya: { en: 'Ushna (Irritating when fried in reused oil)', hi: 'उष्ण (तले तेल के कारण विदाही)' },
      vipaka: { en: 'Amla / Guru (Acidifying & channel-clogging)', hi: 'विदाही अम्ल प्रभाव' },
      doshaNote: {
        en: 'Simultaneously burdens Agni, builds Ama, elevates Kapha-Medas, and irritates Pitta.',
        hi: 'अग्नि को मंद कर आम बनाता है तथा कफ, मेद और पित्त तीनों में विकार बढ़ाता है।',
      },
      propertyBasis: {
        en: 'Classical Vidahi / Guru Ahara principles + modern ultra-processed food guidance',
        hi: 'शास्त्रीय विदाही/गुरु आहार सिद्धांत एवं आधुनिक पोषण चेतावनी',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 100g typical fried pastry snack (approx.)', hi: 'प्रति 100 ग्राम तला नाश्ता (अनुमानित)' },
      calories: '300–380 kcal',
      carbohydrates: '34 g (refined starch)',
      fiber: '<1.5 g',
      protein: '5.0 g',
      fat: '18–22 g (risk of trans/oxidized fats)',
      keyMicronutrients: {
        en: 'High sodium, refined carbohydrate load, oxidized frying oils',
        hi: 'उच्च सोडियम, रिफाइंड कार्बोहाइड्रेट और बार-बार गर्म किया तेल',
      },
    },
    preparationAndQuantity: {
      en: 'Avoid regular consumption; for occasional social meals, replace with roasted chana, steamed dhokla, or baked whole-grain options.',
      hi: 'नियमित सेवन से बचें; इसके स्थान पर भुना चना, स्टीम्ड ढोकला या रोस्टेड मखाना चुनें।',
    },
    conditionGuidance: {
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'apathya',
        explanation: {
          en: 'Refined white flour spikes glucose rapidly while deep-fried fat prolongs insulin resistance.',
          hi: 'मैदा शुगर को तेज़ी से बढ़ाता है और तला तेल इंसुलिन प्रतिरोध को बढ़ाता है।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'apathya',
        explanation: {
          en: 'Oxidized and trans fats directly elevate LDL and triglycerides.',
          hi: 'तला और बार-बार गरम किया गया तेल सीधे कोलेस्ट्रॉल और ट्राइग्लिसराइड्स बढ़ाता है।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'apathya',
        explanation: {
          en: 'High fat delays stomach emptying while spicy crusts provoke severe heartburn (Vidahi).',
          hi: 'अधिक तेल पेट को देर से खाली करता है और तीखे मसाले तीव्र सीने की जलन पैदा करते हैं।',
        },
      },
      hypertension: {
        conditionSlug: 'hypertension',
        classification: 'apathya',
        explanation: {
          en: 'High hidden sodium and frying fats strain blood pressure regulation.',
          hi: 'अधिक सोडियम और वसा रक्तचाप नियंत्रण में बाधा डालते हैं।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'apathya',
        explanation: {
          en: 'Refined flour lacks insoluble bulk fiber and slows bowel transit.',
          hi: 'मैदे में फाइबर की कमी आँतों की गति को धीमा कर कब्ज बढ़ाती है।',
        },
      },
    },
    referenceIds: ['ref-charaka', 'ref-who-nutrition', 'ref-icmr-nin'],
  },
  {
    id: 'coriander',
    name: { en: 'Coriander Leaves & Seeds (Dhaniya)', hi: 'धनिया पत्ता एवं बीज (धान्यक)' },
    hindiScript: 'धनिया',
    sanskritOrBotanical: 'Dhanyaka · Coriandrum sativum',
    category: 'spices',
    categoryLabel: { en: 'Spices & Herbs', hi: 'मसाले एवं जड़ी-बूटियाँ' },
    image: '/images/foods/coriander.jpg',
    imageAlt: { en: 'Fresh green coriander cilantro bunches', hi: 'ताज़ा हरा धनिया' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Rare cooling digestive herb—kindles mild appetite without adding Pitta heat, ideal for GERD and metabolic balance.',
      hi: 'शीतल होते हुए भी पाचन सुधारने वाली अनूठी जड़ी-बूटी—एसिडिटी व थायरॉइड-सहायक पेय दोनों में उपयोगी।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Kashaya (Astringent), Tikta (Bitter), Madhura', hi: 'कषाय, तिक्त, मधुर' },
      guna: { en: 'Laghu (Light), Snigdha (Mildly moist)', hi: 'लघु, स्निग्ध' },
      virya: { en: 'Shita (Fresh leaves/soaked seed infusion) / Ushna-balanced', hi: 'शीत (ताज़ा धनिया/धनिया जल)' },
      vipaka: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      doshaNote: {
        en: 'Famed Tridosha-calming herb that cools burning without dampening Agni.',
        hi: 'त्रिदोष शामक; अग्नि को मंद किए बिना शरीर की अनावश्यक गर्मी शांत करता है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Bhavaprakasha Haritakyadi Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (भावप्रकाश)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 15g fresh leaves / 5g seeds', hi: 'प्रति 15 ग्राम ताज़ी पत्तियाँ / 5 ग्राम बीज' },
      calories: '4–15 kcal',
      carbohydrates: '0.6–2.7 g',
      fiber: '0.4–2.1 g',
      protein: '0.3–0.6 g',
      fat: '0.1–0.9 g',
      keyMicronutrients: {
        en: 'Linalool, quercetin, vitamin K, vitamin C (fresh leaves)',
        hi: 'लिनालूल, क्वेरसेटिन, विटामिन K और C',
      },
    },
    preparationAndQuantity: {
      en: 'Soak 1 tbsp lightly crushed coriander seeds in water overnight and sip in the morning for cooling hydration, or garnish meals generously with fresh leaves.',
      hi: '1 बड़ा चम्मच कुटा साबुत धनिया रात को पानी में भिगोकर सुबह छानकर पिएँ, या ताज़ी पत्तियाँ भोजन में मिलाएँ।',
    },
    conditionGuidance: {
      gerd: {
        conditionSlug: 'gerd',
        classification: 'pathya',
        explanation: {
          en: 'Soaked coriander seed infusion cools gastric burning and relieves gas simultaneously.',
          hi: 'भीगे धनिया बीजों का पानी पेट की जलन और गैस दोनों को शांत करता है।',
        },
      },
      hypothyroidism: {
        conditionSlug: 'hypothyroidism',
        classification: 'pathya',
        explanation: {
          en: 'Gentle traditional herbal water (Dhanyaka Hima/decoction) supports fluid balance and sluggish comfort.',
          hi: 'धनिया बीज का काढ़ा या जल शरीर के जलीय संतुलन और चयापचय में सहायक माना जाता है।',
        },
      },
      hypertension: {
        conditionSlug: 'hypertension',
        classification: 'pathya',
        explanation: {
          en: 'Aromatic herb that boosts flavour naturally so meals need far less salt.',
          hi: 'सुगंधित स्वाद के कारण भोजन में कम नमक की आवश्यकता महसूस होती है।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'flaxseed',
    name: { en: 'Roasted Flaxseeds (Alsi)', hi: 'भुनी अलसी (अतसी)' },
    hindiScript: 'अलसी',
    sanskritOrBotanical: 'Atasi · Linum usitatissimum',
    category: 'nuts-seeds',
    categoryLabel: { en: 'Nuts & Seeds', hi: 'मेवे एवं बीज' },
    image: '/images/foods/flaxseed.jpg',
    imageAlt: { en: 'Brown flaxseeds closeup', hi: 'भूरे अलसी के बीज' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Plant omega-3 and mucilage seed supporting lipid balance, hormonal metabolism, and gentle bowel bulk.',
      hi: 'ओमेगा-3 और घुलनशील रेशे से भरपूर बीज जो कोलेस्ट्रॉल, हार्मोनल संतुलन और कब्ज में सहायक है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Mildly nutty-sweet), Tikta (Trace)', hi: 'मधुर, ईषत् तिक्त' },
      guna: { en: 'Snigdha (Unctuous), Picchila (Mucilaginous), Guru', hi: 'स्निग्ध, पिच्छिल, गुरु' },
      virya: { en: 'Ushna (Warming)', hi: 'उष्ण' },
      vipaka: { en: 'Katu (Pungent)', hi: 'कटु' },
      doshaNote: {
        en: 'Lubricates dry Vata; use small roasted 1-tbsp doses so it does not overheat Pitta.',
        hi: 'सूखे वात को चिकनाई देती है; पित्त की अधिकता में केवल 1 चम्मच तक सीमित रखें।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna orientation (Atasi, Bhavaprakasha) + modern ALA data',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (अतसी) एवं आधुनिक ओमेगा-3 डेटा',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 10g (~1 tbsp ground roasted)', hi: 'प्रति 10 ग्राम (~1 बड़ा चम्मच पिसी अलसी)' },
      calories: '53 kcal',
      carbohydrates: '2.9 g',
      fiber: '2.7 g',
      protein: '1.8 g',
      fat: '4.2 g (rich in ALA omega-3)',
      keyMicronutrients: {
        en: 'Alpha-linolenic acid (ALA), lignans, soluble & insoluble fiber, magnesium',
        hi: 'अल्फा-लिनोलेनिक एसिड (ALA), लिग्नांस, फाइबर',
      },
    },
    preparationAndQuantity: {
      en: 'Lightly dry-roast and grind coarsely just before eating (whole seeds pass undigested); always drink an extra glass of water.',
      hi: 'हल्का भूनकर दरदरा पीसकर ही खाएँ (साबुत बीज बिना पचे निकल जाते हैं) और साथ में पर्याप्त पानी पिएँ।',
    },
    conditionGuidance: {
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'pathya',
        explanation: {
          en: 'Soluble fiber and plant omega-3 ALA help lower LDL cholesterol and support arterial health.',
          hi: 'घुलनशील फाइबर और ओमेगा-3 कोलेस्ट्रॉल घटाने में मदद करते हैं।',
        },
      },
      pcos: {
        conditionSlug: 'pcos',
        classification: 'pathya',
        explanation: {
          en: 'Lignans and fiber assist healthy estrogen metabolism and insulin steadiness.',
          hi: 'लिग्नांस और फाइबर हार्मोनल और इंसुलिन संतुलन में सहायक हैं।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'pathya',
        explanation: {
          en: 'Mucilaginous Snigdha fiber softens stools—must be paired with generous warm water.',
          hi: 'चिकना व रेशेदार गुण गुनगुने पानी के साथ लेने पर कब्ज दूर करने में सहायक है।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'context',
        explanation: {
          en: 'Warming Ushna nature and high oil content may feel heavy during active reflux; keep portions small (1 tsp).',
          hi: 'उष्ण प्रकृति के कारण सक्रिय एसिडिटी में बहुत कम मात्रा (1 छोटा चम्मच) ही लें।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'ragi',
    name: { en: 'Finger Millet (Ragi / Nachni)', hi: 'रागी / मडुआ (नर्तकी)' },
    hindiScript: 'रागी / मडुआ',
    sanskritOrBotanical: 'Madhulika / Ragi · Eleusine coracana',
    category: 'grains',
    categoryLabel: { en: 'Grains & Millets', hi: 'अनाज एवं मोटे अनाज' },
    image: '/images/foods/ragi.jpg',
    imageAlt: { en: 'Finger millet ragi seeds', hi: 'रागी के दाने' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Calcium- and iron-dense traditional millet offering slow-release energy and soothing astringency.',
      hi: 'कैल्शियम और आयरन से समृद्ध पारंपरिक मोटा अनाज जो धीरे ऊर्जा देता है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Mild sweet), Kashaya (Astringent)', hi: 'मधुर, कषाय' },
      guna: { en: 'Laghu (Light), Ruksha (Dry)', hi: 'लघु, रूक्ष' },
      virya: { en: 'Shita (Cooling)', hi: 'शीत' },
      vipaka: { en: 'Madhura / Katu', hi: 'मधुर / कटु' },
      doshaNote: {
        en: 'Pacifies Pitta and Kapha; soaking/fermenting or cooking with warm spices prevents Vata dryness.',
        hi: 'पित्त और कफ को संतुलित करती है; वात संतुलन के लिए भिगोकर या थोड़े घी/जीरे के साथ पकाएँ।',
      },
      propertyBasis: {
        en: 'Traditional Kshudra-dhanya orientation + ICMR-NIN millet composition',
        hi: 'पारंपरिक क्षुद्रधान्य वर्ग एवं ICMR-NIN मोटा अनाज डेटा',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 100g whole grain flour (approx.)', hi: 'प्रति 100 ग्राम रागी आटा (अनुमानित)' },
      calories: '320 kcal',
      carbohydrates: '66.8 g',
      fiber: '11.2 g',
      protein: '7.2 g',
      fat: '1.9 g',
      keyMicronutrients: {
        en: 'Exceptional calcium (~364 mg), non-heme iron (~4.6 mg), polyphenols',
        hi: 'प्रचुर कैल्शियम (~364 मिग्रा), आयरन (~4.6 मिग्रा), पॉलीफेनॉल',
      },
    },
    preparationAndQuantity: {
      en: 'Sprout, ferment (idli/dosa/ambil), or cook thoroughly into thin porridge/roti; soaking reduces phytic acid so minerals absorb better.',
      hi: 'अंकुरित या किण्वित करके (इडली/अंबिल) या रोटी बनाकर खाएँ; भिगोने से फाइटिक एसिड कम होकर खनिज बेहतर पचते हैं।',
    },
    conditionGuidance: {
      'iron-deficiency-anaemia': {
        conditionSlug: 'iron-deficiency-anaemia',
        classification: 'pathya',
        explanation: {
          en: 'Sprouted ragi paired with Vitamin C (lemon/amla) boosts bioavailable plant iron.',
          hi: 'अंकुरित रागी को नींबू या आँवले के साथ लेने से आयरन अवशोषण बेहतर होता है।',
        },
      },
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'context',
        explanation: {
          en: 'Whole ragi roti/idli with high-protein dal is supportive, though finely milled ragi porridge cooked without fiber/protein can raise glucose faster.',
          hi: 'दाल व सब्ज़ी के साथ रागी रोटी ठीक है, पर पतला मैदा-जैसा रागी दलिया बिना प्रोटीन के शुगर बढ़ा सकता है।',
        },
      },
      hypothyroidism: {
        conditionSlug: 'hypothyroidism',
        classification: 'context',
        explanation: {
          en: 'Well-cooked ragi in rotation with rice/barley/wheat is nutritious; avoid eating unfermented millets as the sole daily grain.',
          hi: 'अन्य अनाजों के साथ बदल-बदल कर अच्छी तरह पकाकर खाएँ; एकमात्र दैनिक अनाज न बनाएँ।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'pathya',
        explanation: {
          en: 'High dietary fiber supports stool bulk when consumed with sufficient water.',
          hi: 'उच्च फाइबर पर्याप्त पानी के साथ मल त्याग को नियमित रखता है।',
        },
      },
    },
    referenceIds: ['ref-icmr-nin', 'ref-bhavaprakasha'],
  },
  {
    id: 'honey',
    name: { en: 'Raw Honey (Madhu)', hi: 'कच्चा शहद (मधु)' },
    hindiScript: 'शहद',
    sanskritOrBotanical: 'Madhu · Unheated raw floral honey',
    category: 'sweeteners-beverages',
    categoryLabel: { en: 'Sweeteners & Beverages', hi: 'मीठे पदार्थ एवं पेय' },
    image: '/images/foods/honey.jpg',
    imageAlt: { en: 'Jar of golden raw honey', hi: 'कच्चे शहद का जार' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Scraping (Lekhana) natural sweetener in tiny unheated doses, yet strictly never heated and still a free sugar in diabetes.',
      hi: 'बिना गर्म किए सूक्ष्म मात्रा में कफ-नाशक, पर आयुर्वेद में गर्म करना वर्जित है और मधुमेह में भी यह शर्करा बढ़ाता है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Sweet), Kashaya (Astringent)', hi: 'मधुर, कषाय' },
      guna: { en: 'Laghu (Light), Ruksha (Dry), Yogavahi (Carrier)', hi: 'लघु, रूक्ष, योगवाही' },
      virya: { en: 'Shita (Cooling) / balanced', hi: 'शीत' },
      vipaka: { en: 'Madhura / Katu', hi: 'मधुर / कटु' },
      doshaNote: {
        en: 'Rare sweetener that reduces Kapha in tiny unheated quantities; strictly Apathya when heated or cooked.',
        hi: 'सूक्ष्म मात्रा में कफ कम करता है; गर्म करने या पकाने पर अत्यंत अपथ्य माना जाता है।',
      },
      propertyBasis: {
        en: 'Classical Charaka / Sushruta Madhu rules (never heat honey or mix with equal-weight ghee)',
        hi: 'शास्त्रीय मधु नियम (शहद कभी गर्म न करें, सम-मात्रा घी के साथ न मिलाएँ)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 10g (~1/2 tbsp)', hi: 'प्रति 10 ग्राम (~1/2 बड़ा चम्मच)' },
      calories: '30 kcal',
      carbohydrates: '8.2 g (fructose & glucose)',
      fiber: '0 g',
      protein: '0 g',
      fat: '0 g',
      keyMicronutrients: {
        en: 'Floral polyphenols, enzymes (heat-sensitive), free sugars',
        hi: 'फूलों के पॉलीफेनॉल, प्राकृतिक एंजाइम, सरल शर्करा',
      },
    },
    preparationAndQuantity: {
      en: 'NEVER boil, bake, or stir honey into hot boiling tea—add at most 1 tsp only after liquid cools to lukewarm.',
      hi: 'शहद को कभी उबलते पानी या चाय में न डालें और न ही पकाएँ—गुनगुने से ठंडे होने पर ही 1 छोटा चम्मच मिलाएँ।',
    },
    conditionGuidance: {
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'apathya',
        explanation: {
          en: 'Despite traditional Prameha mentions of aged honey in classical medicine, modern clinical nutrition classifies honey as a concentrated free sugar (~82% carb) that raises blood glucose.',
          hi: 'आधुनिक पोषण के अनुसार शहद में ~82% शर्करा होती है जो ब्लड शुगर बढ़ाती है—मधुमेह में इसे सामान्य विकल्प न मानें।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'context',
        explanation: {
          en: 'Tiny 1 tsp unheated in warm water may fit better than sugary drinks, but excess fructose raises triglycerides.',
          hi: 'केवल 1 चम्मच बिना गर्म किया उपयोग मीठे पेयों से बेहतर है, पर अधिकता ट्राइग्लिसराइड्स बढ़ा सकती है।',
        },
      },
      pcos: {
        conditionSlug: 'pcos',
        classification: 'context',
        explanation: {
          en: 'Prefer minimal 1/2–1 tsp unheated if needed, avoiding frequent sweet drinks.',
          hi: 'यदि आवश्यक हो तो केवल 1/2–1 चम्मच बिना गर्म किए लें; बार-बार मीठे पेय टालें।',
        },
      },
    },
    referenceIds: ['ref-charaka', 'ref-who-nutrition'],
  },
  {
    id: 'black-sesame',
    name: { en: 'Sesame Seeds (Til)', hi: 'तिल (तिल बीज)' },
    hindiScript: 'तिल',
    sanskritOrBotanical: 'Tila · Sesamum indicum',
    category: 'nuts-seeds',
    categoryLabel: { en: 'Nuts & Seeds', hi: 'मेवे एवं बीज' },
    image: '/images/foods/black-sesame.jpg',
    imageAlt: { en: 'Roasted sesame seeds closeup', hi: 'तिल के बीज' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Mineral-dense seed rich in iron, calcium, and healthy fats—prized for Vata nourishment and anaemia, yet warming in excess for Pitta reflux.',
      hi: 'आयरन, कैल्शियम और स्वस्थ वसा से समृद्ध बीज—वात व रक्ताल्पता में उपयोगी, पर पित्त व एसिडिटी में सीमित रखें।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Sweet), Kashaya (Astringent), Tikta (Subtle)', hi: 'मधुर, कषाय, ईषत् तिक्त' },
      guna: { en: 'Guru (Heavy), Snigdha (Unctuous)', hi: 'गुरु, स्निग्ध' },
      virya: { en: 'Ushna (Heating)', hi: 'उष्ण' },
      vipaka: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      doshaNote: {
        en: 'Strongly pacifies Vata; excess can provoke Pitta heat.',
        hi: 'वात का श्रेष्ठ शामक; अधिक मात्रा पित्त की गर्मी बढ़ा सकती है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Bhavaprakasha Dhanya Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (भावप्रकाश धान्य वर्ग)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 15g (~1.5 tbsp lightly roasted)', hi: 'प्रति 15 ग्राम (~1.5 बड़ा चम्मच भुना तिल)' },
      calories: '86 kcal',
      carbohydrates: '3.5 g',
      fiber: '1.8 g',
      protein: '2.7 g',
      fat: '7.4 g (rich in PUFA & MUFA)',
      keyMicronutrients: {
        en: 'Non-heme iron (~2.2 mg), calcium (~145 mg), copper, zinc, selenium',
        hi: 'आयरन (~2.2 मिग्रा), कैल्शियम (~145 मिग्रा), कॉपर, जिंक, सेलेनियम',
      },
    },
    preparationAndQuantity: {
      en: 'Dry roast lightly and sprinkle 1 tbsp over salads/rotis, or soak and grind into tahini/chutney. Avoid thick sugary til-laddoos in diabetes.',
      hi: 'हल्का भूनकर 1 बड़ा चम्मच सलाद या रोटी पर बुरकें; मधुमेह में चीनी-गुड़ वाले तिल के लड्डू टालें।',
    },
    conditionGuidance: {
      'iron-deficiency-anaemia': {
        conditionSlug: 'iron-deficiency-anaemia',
        classification: 'pathya',
        explanation: {
          en: 'Rich plant iron and copper (which aids hemoglobin iron mobilization); pair with Vitamin C.',
          hi: 'आयरन और कॉपर से भरपूर, जो हीमोग्लोबिन निर्माण में सहायक हैं; विटामिन सी के साथ लें।',
        },
      },
      hypothyroidism: {
        conditionSlug: 'hypothyroidism',
        classification: 'pathya',
        explanation: {
          en: 'Supplies zinc, copper, and selenium alongside warming Vata-balancing nourishment.',
          hi: 'जिंक, कॉपर और सेलेनियम के साथ वात-संतुलन और ऊष्मा प्रदान करता है।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'pathya',
        explanation: {
          en: 'Natural Snigdha oils soften dry Vata intestines in modest 1 tbsp amounts.',
          hi: 'प्राकृतिक स्निग्ध वसा सूखी आंतों को नमी देकर मल त्याग में मदद करती है।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'apathya',
        explanation: {
          en: 'Ushna Virya and oil-dense Guru nature can trigger heartburn during active reflux.',
          hi: 'उष्ण और भारी होने के कारण सक्रिय एसिडिटी व सीने की जलन बढ़ा सकता है।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'fennel',
    name: { en: 'Fennel Seeds (Saunf)', hi: 'सौंफ (मिश्रेया)' },
    hindiScript: 'सौंफ',
    sanskritOrBotanical: 'Mishreya / Shatapushpa · Foeniculum vulgare',
    category: 'spices',
    categoryLabel: { en: 'Spices & Herbs', hi: 'मसाले एवं जड़ी-बूटियाँ' },
    image: '/images/foods/fennel.jpg',
    imageAlt: { en: 'Aromatic green fennel seeds', hi: 'हरी सौंफ के बीज' },
    generalClassification: 'pathya',
    shortSummary: {
      en: 'Sweet, cooling post-meal digestive seed that calms acidity, bloating, and spasms without aggravating Pitta.',
      hi: 'मीठी और शीतल पाचक सौंफ जो बिना पित्त बढ़ाए गैस, ऐंठन और एसिडिटी को शांत करती है।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Sweet), Katu (Mild aromatic), Tikta', hi: 'मधुर, ईषत् कटु, तिक्त' },
      guna: { en: 'Laghu (Light), Snigdha (Mildly moist)', hi: 'लघु, स्निग्ध' },
      virya: { en: 'Shita (Cooling / balanced in traditional culinary use)', hi: 'शीत / समशीतोष्ण' },
      vipaka: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      doshaNote: {
        en: 'Calms Vata bloating and Pitta acidity gently.',
        hi: 'वात की गैस और पित्त की जलन दोनों को सौम्य रूप से शांत करती है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Bhavaprakasha Haritakyadi Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (भावप्रकाश)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 5g (~1 tsp chewed or steeped)', hi: 'प्रति 5 ग्राम (~1 छोटा चम्मच)' },
      calories: '17 kcal',
      carbohydrates: '2.6 g',
      fiber: '2.0 g',
      protein: '0.8 g',
      fat: '0.7 g',
      keyMicronutrients: {
        en: 'Anethole (antispasmodic volatile oil), potassium, manganese',
        hi: 'एनेथोल (पाचक वाष्पशील तत्व), पोटैशियम, मैंगनीज',
      },
    },
    preparationAndQuantity: {
      en: 'Chew 1/2 tsp plain dry-roasted unsweetened fennel after meals, or steep in lukewarm water (skip sugar-coated restaurant saunf).',
      hi: 'भोजन के बाद 1/2 चम्मच बिना चीनी वाली सादी सौंफ चबाएँ या गुनगुने पानी में भिगोकर पिएँ।',
    },
    conditionGuidance: {
      gerd: {
        conditionSlug: 'gerd',
        classification: 'pathya',
        explanation: {
          en: 'Cools gastric heat and eases post-meal belching without irritating esophageal tissue.',
          hi: 'पेट की जलन शांत करती है और भोजन के बाद खट्टी डकार कम करती है।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'pathya',
        explanation: {
          en: 'Relaxes intestinal smooth-muscle cramping and eases gas retention.',
          hi: 'आंतों की ऐंठन और गैस से राहत दिलाती है।',
        },
      },
      pcos: {
        conditionSlug: 'pcos',
        classification: 'pathya',
        explanation: {
          en: 'Mild phytoestrogenic and digestive support when taken unsweetened.',
          hi: 'बिना चीनी के सेवन करने पर पाचन और हार्मोनल संतुलन में सहज सहायक।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'dates',
    name: { en: 'Soaked Dates (Khajoor)', hi: 'भीगा खजूर (खर्जूर)' },
    hindiScript: 'खजूर',
    sanskritOrBotanical: 'Kharjura · Phoenix dactylifera',
    category: 'fruits',
    categoryLabel: { en: 'Fruits', hi: 'फल' },
    image: '/images/foods/dates.jpg',
    imageAlt: { en: 'Whole soft dates', hi: 'ताज़े खजूर' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Nourishing, cooling strength-builder for anaemia and dry constipation—yet naturally concentrated in sugars for diabetes or PCOS.',
      hi: 'रक्ताल्पता और सूखी कब्ज में बलवर्धक व शीतल, परंतु प्राकृतिक शर्करा की अधिकता से मधुमेह में सीमित या वर्जित।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Madhura (Sweet), Kashaya (Trace)', hi: 'मधुर, ईषत् कषाय' },
      guna: { en: 'Guru (Heavy), Snigdha (Unctuous)', hi: 'गुरु, स्निग्ध' },
      virya: { en: 'Shita (Cooling)', hi: 'शीत' },
      vipaka: { en: 'Madhura (Sweet)', hi: 'मधुर' },
      doshaNote: {
        en: 'Calms Vata and Pitta; excess increases Kapha.',
        hi: 'वात और पित्त शामक; अधिक मात्रा कफ बढ़ाती है।',
      },
      propertyBasis: {
        en: 'Traditional Dravyaguna consensus (Bhavaprakasha Phala Varga)',
        hi: 'पारंपरिक द्रव्यगुण संदर्भ (भावप्रकाश फल वर्ग)',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 2 medium dates (~30g)', hi: 'प्रति 2 मध्यम खजूर (~30 ग्राम)' },
      calories: '83 kcal',
      carbohydrates: '22.5 g (natural sugars)',
      fiber: '2.0 g',
      protein: '0.6 g',
      fat: '0.1 g',
      keyMicronutrients: {
        en: 'Potassium (~200 mg), copper, iron (~0.3–0.9 mg), magnesium, B6',
        hi: 'पोटैशियम, कॉपर, आयरन, मैंगनीज, प्राकृतिक फाइबर',
      },
    },
    preparationAndQuantity: {
      en: 'Soak 2 pitted dates overnight and eat in the morning when aiming to nourish tissues or ease dry bowels.',
      hi: 'रात भर पानी में 2 बीज-रहित खजूर भिगोकर सुबह सेवन करें।',
    },
    conditionGuidance: {
      'iron-deficiency-anaemia': {
        conditionSlug: 'iron-deficiency-anaemia',
        classification: 'pathya',
        explanation: {
          en: 'Classical Rakta-tissue nourishing fruit providing copper, trace iron, and energy when fatigue accompanies anaemia.',
          hi: 'थकान व रक्ताल्पता में ऊर्जा, कॉपर और सूक्ष्म आयरन प्रदान करने वाला पारंपरिक पोषक फल।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'pathya',
        explanation: {
          en: 'Soaked dates supply moist soluble and insoluble fiber that gently eases dry stools.',
          hi: 'भीगे हुए खजूर नमी और रेशे के साथ सूखी कब्ज में लाभ देते हैं।',
        },
      },
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'apathya',
        explanation: {
          en: 'Concentrated dried fruit sugars (~75% carbohydrate) raise blood sugar quickly when eaten freely.',
          hi: 'सूखे खजूर में सघन प्राकृतिक शर्करा होती है जो ब्लड शुगर को तेज़ी से बढ़ा सकती है।',
        },
      },
      pcos: {
        conditionSlug: 'pcos',
        classification: 'context',
        explanation: {
          en: 'Limit to at most 1 date paired with soaked almonds/walnuts to blunt insulin surge.',
          hi: 'इंसुलिन उछाल से बचने के लिए केवल 1 खजूर मेवों के साथ ही सीमित मात्रा में लें।',
        },
      },
    },
    referenceIds: ['ref-bhavaprakasha', 'ref-icmr-nin'],
  },
  {
    id: 'pickles',
    name: { en: 'Salty Pickles & Packaged Namkeen (Achar)', hi: 'अधिक नमक वाले अचार एवं पैकेट नमकीन' },
    hindiScript: 'अचार / नमकीन',
    sanskritOrBotanical: 'Ati-Lavana & Amla-Vidahi · High-sodium preserved foods',
    category: 'sweeteners-beverages',
    categoryLabel: { en: 'Condiments & Packaged Snacks', hi: 'अचार एवं प्रसंस्कृत स्नैक्स' },
    image: '/images/foods/pickles.jpg',
    imageAlt: { en: 'Mango pieces prepared for spicy salted Indian pickle', hi: 'अचार बनाने के लिए तैयार आम के टुकड़े' },
    generalClassification: 'apathya',
    shortSummary: {
      en: 'High-sodium, fermented/oily condiments that quickly aggravate blood pressure, acid reflux, and Pitta inflammation.',
      hi: 'अधिक नमक, खटास और तेल युक्त अचार व नमकीन—जो उच्च रक्तचाप और एसिड रिफ्लक्स में प्रमुख अपथ्य हैं।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Lavana (Excess Salty), Amla (Intense Sour), Katu', hi: 'अति लवण, अम्ल, कटु' },
      guna: { en: 'Tikshna (Sharp), Vidahi (Burning)', hi: 'तीक्ष्ण, विदाही' },
      virya: { en: 'Ushna (Heating)', hi: 'उष्ण' },
      vipaka: { en: 'Amla (Sour-acidifying)', hi: 'अम्ल' },
      doshaNote: {
        en: 'Aggravates Pitta and Rakta; excess salt drives water retention and vascular stiffness.',
        hi: 'पित्त और रक्त को कुपित करते हैं; अत्यधिक नमक जल-प्रतिधारण व रक्तचाप बढ़ाता है।',
      },
      propertyBasis: {
        en: 'Classical Ati-Lavana (excess salt) guidelines in Charaka Sutrasthana',
        hi: 'चरक संहिता में अति-लवण एवं विदाही आहार निषेध सिद्धांत',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 20g pickle / 30g salty namkeen', hi: 'प्रति 20 ग्राम अचार / 30 ग्राम नमकीन' },
      calories: '65–160 kcal',
      carbohydrates: '2–15 g',
      fiber: '0.5–1 g',
      protein: '0.3–3 g',
      fat: '4–10 g',
      keyMicronutrients: {
        en: 'Very high sodium (400–1000+ mg per small serving), refined/saturated oils',
        hi: 'अत्यधिक सोडियम (400–1000+ मिग्रा प्रति छोटी मात्रा), अधिक तेल',
      },
    },
    preparationAndQuantity: {
      en: 'Replace heavy salted pickles with fresh homemade mint-coriander chutney or fresh lemon-ginger relish (low salt).',
      hi: 'नमक वाले अचार के बजाय घर की ताज़ी पुदीना-धनिया चटनी (कम नमक) अपनाएँ।',
    },
    conditionGuidance: {
      hypertension: {
        conditionSlug: 'hypertension',
        classification: 'apathya',
        explanation: {
          en: 'Concentrated sodium triggers fluid retention and directly elevates arterial blood pressure.',
          hi: 'अत्यधिक सोडियम शरीर में पानी रोकता है और सीधे रक्तचाप बढ़ाता है।',
        },
      },
      gerd: {
        conditionSlug: 'gerd',
        classification: 'apathya',
        explanation: {
          en: 'Vinegar/sour mango, chili, and salt provoke immediate heartburn and mucosal irritation.',
          hi: 'तीखी मिर्च, खटास और अधिक नमक तुरंत सीने की जलन और अम्लता बढ़ाते हैं।',
        },
      },
      dyslipidemia: {
        conditionSlug: 'dyslipidemia',
        classification: 'apathya',
        explanation: {
          en: 'Packaged fried namkeen brings oxidized fats, refined starch, and excess sodium.',
          hi: 'पैकेट बंद नमकीन में रिफाइंड आटा, खराब वसा और अधिक नमक होता है।',
        },
      },
    },
    referenceIds: ['ref-charaka', 'ref-who-nutrition', 'ref-icmr-nin'],
  },
  {
    id: 'tea',
    name: { en: 'Caffeinated Tea / Chai (Chaha)', hi: 'चाय (दुग्ध/काली चाय)' },
    hindiScript: 'चाय',
    sanskritOrBotanical: 'Camellia sinensis · Caffeinated tea infusion',
    category: 'sweeteners-beverages',
    categoryLabel: { en: 'Sweeteners & Beverages', hi: 'मीठे पदार्थ एवं पेय' },
    image: '/images/foods/tea.jpg',
    imageAlt: { en: 'Cup of traditional Indian spiced chai tea', hi: 'पारंपरिक भारतीय चाय का कप' },
    generalClassification: 'context',
    shortSummary: {
      en: 'Stimulating, astringent-bitter beverage—timing, sugar load, and stomach sensitivity decide whether a small cup fits or acts as Apathya.',
      hi: 'उत्तेजक व कषाय-तिक्त पेय—सेवन का समय, चीनी की मात्रा और पाचन संवेदनशीलता तय करती है कि यह कब अनुकूल है और कब अपथ्य।',
    },
    ayurvedicProperties: {
      rasa: { en: 'Kashaya (Astringent), Tikta (Bitter); Madhura if sweetened', hi: 'कषाय, तिक्त (चीनी के साथ मधुर)' },
      guna: { en: 'Laghu (Light), Ruksha (Drying), Tikshna (Stimulating)', hi: 'लघु, रूक्ष, तीक्ष्ण' },
      virya: { en: 'Ushna (Heating/stimulating)', hi: 'उष्ण' },
      vipaka: { en: 'Katu (Pungent/drying)', hi: 'कटु' },
      doshaNote: {
        en: 'Aggravates Vata dryness and Pitta heat/acidity when taken on an empty stomach, late at night, or in multiple strong cups.',
        hi: 'खाली पेट, रात में या अधिक बार पीने से वात की रूक्षता और पित्त की अम्लता बढ़ाती है।',
      },
      propertyBasis: {
        en: 'Applied Dravyaguna orientation (Ruksha-Kashaya-Tikshna) + modern caffeine/tannin data',
        hi: 'व्यावहारिक द्रव्यगुण (रूक्ष-कषाय-तीक्ष्ण) एवं आधुनिक कैफीन-टैनिन समझ',
      },
    },
    modernNutrition: {
      servingBasis: { en: 'Per 150ml cup brewed milk tea (unsweetened vs. 1 tsp sugar)', hi: 'प्रति 150 मि.ली. कप चाय' },
      calories: '35–75 kcal (0–5 kcal plain black tea)',
      carbohydrates: '4–10 g (with milk/sugar)',
      fiber: '0 g',
      protein: '1.5 g (with milk)',
      fat: '1.5 g (with milk)',
      keyMicronutrients: {
        en: 'Caffeine (30–50 mg), polyphenols/catechins, tannins (bind non-heme iron)',
        hi: 'कैफीन (30–50 मिग्रा), पॉलीफेनॉल, टैनिन (आयरन अवशोषण रोकने वाले तत्व)',
      },
    },
    preparationAndQuantity: {
      en: 'Limit to 1–2 mild cups during daytime, avoid on a completely empty waking stomach or late at night, keep sugar minimal, and separate from iron-rich meals by 60–90 min.',
      hi: 'दिन में 1–2 हल्के कप तक सीमित रखें; सुबह बिल्कुल खाली पेट या देर रात न पिएँ और भोजन के 60–90 मिनट आगे-पीछे लें।',
    },
    conditionGuidance: {
      gerd: {
        conditionSlug: 'gerd',
        classification: 'apathya',
        explanation: {
          en: 'Caffeine relaxes the lower esophageal sphincter and strong tannins/milk tea on an empty stomach or at night provoke reflux.',
          hi: 'कैफीन व खाली पेट या रात की कड़क चाय एसिड रिफ्लक्स और सीने की जलन को बढ़ाती है।',
        },
      },
      'iron-deficiency-anaemia': {
        conditionSlug: 'iron-deficiency-anaemia',
        classification: 'context',
        explanation: {
          en: 'Polyphenols and tannins strongly block plant iron absorption—keep tea at least 60–90 minutes away from main meals.',
          hi: 'चाय के टैनिन भोजन के आयरन अवशोषण को रोकते हैं; मुख्य भोजन से कम से कम 60–90 मिनट की दूरी रखें।',
        },
      },
      hypothyroidism: {
        conditionSlug: 'hypothyroidism',
        classification: 'context',
        explanation: {
          en: 'Never take morning tea within 45–60 minutes of levothyroxine tablets, as it impairs medicine absorption.',
          hi: 'सुबह की थायरॉइड दवा के 45–60 मिनट के भीतर चाय बिल्कुल न लें।',
        },
      },
      constipation: {
        conditionSlug: 'constipation',
        classification: 'context',
        explanation: {
          en: 'Excess astringent (Kashaya), drying milk tea can worsen Vata dryness and sluggish bowels; warm plain water is preferred first.',
          hi: 'अधिक कषाय व रूक्ष चाय आँतों में सूखापन बढ़ा सकती है; पहले गुनगुना पानी पिएँ।',
        },
      },
      'type-2-diabetes': {
        conditionSlug: 'type-2-diabetes',
        classification: 'context',
        explanation: {
          en: 'Unsweetened light tea fits moderately; sugary masala chai with biscuits adds rapid refined carbs.',
          hi: 'बिना चीनी की हल्की चाय सीमित मात्रा में ठीक है, पर मीठी चाय व बिस्कुट शुगर बढ़ाते हैं।',
        },
      },
    },
    referenceIds: ['ref-icmr-nin', 'ref-editorial-note'],
  },
];

import type { Condition } from '../types/ayurveda';

export const conditionsData: Condition[] = [
  {
    slug: 'type-2-diabetes',
    name: { en: 'Type 2 Diabetes', hi: 'टाइप 2 मधुमेह' },
    ayurvedicLensTerm: {
      en: 'Conceptual Lens: Prameha / Madhumeha orientation',
      hi: 'आयुर्वेदिक दृष्टिकोण: प्रमेह / मधुमेह संदर्भ',
    },
    category: 'metabolic',
    categoryLabel: { en: 'Metabolic', hi: 'चयापचय संबंधी' },
    tagline: {
      en: 'Balancing Kapha–Meda heaviness and post-meal blood glucose spikes through high-fiber, bitter, and light grains.',
      hi: 'रेशेदार, तिक्त और हल्के अनाजों द्वारा कफ-मेद भारीपन और भोजन के बाद शुगर उछाल का संतुलन।',
    },
    introduction: {
      en: 'Type 2 Diabetes involves reduced insulin sensitivity and elevated blood glucose over time. Diet plays a central supportive role alongside prescribed medical care by smoothing post-meal sugar surges and easing metabolic sluggishness.',
      hi: 'टाइप 2 मधुमेह में समय के साथ इंसुलिन संवेदनशीलता कम होती है और रक्त शर्करा बढ़ती है। निर्धारित चिकित्सा के साथ संतुलित आहार भोजन के बाद शुगर के अचानक उछाल को कम करने में मुख्य भूमिका निभाता है।',
    },
    generalDietaryConsiderations: [
      {
        en: 'Prioritize intact, high-fiber whole grains (like barley and millets) over finely milled white flour and polished rice.',
        hi: 'मैदा और पॉलिश किए चावल के स्थान पर जौ और मोटे अनाज जैसे रेशेदार साबुत अनाज चुनें।',
      },
      {
        en: 'Begin meals with non-starchy fiber (vegetables/salads) and plant protein (dal) before carbohydrates.',
        hi: 'कार्बोहाइड्रेट से पहले गैर-स्टार्ची सब्ज़ियाँ और दाल (प्रोटीन) शामिल करें।',
      },
      {
        en: 'Avoid liquid sugars—fruit juices, sweetened tea, jaggery syrup, and sugary dairy drinks raise glucose rapidly.',
        hi: 'तरल शर्करा—जैसे फलों का जूस, मीठी चाय, गुड़ का शरबत और मीठे पेय से बचें।',
      },
    ],
    pathyaFoods: [
      {
        foodId: 'barley',
        note: {
          en: 'Classical Yava (barley) provides soluble beta-glucan that blunts glucose spikes.',
          hi: 'शास्त्रीय यव (जौ) में मौजूद बीटा-ग्लूकन शुगर बढ़ने की गति को धीमा करता है।',
        },
      },
      {
        foodId: 'bitter-gourd',
        note: {
          en: 'Lightly cooked Tikta (bitter) vegetable aiding meal-level glycemic balance.',
          hi: 'हल्की पकी तिक्त सब्ज़ी जो भोजन में ग्लाइसेमिक संतुलन को सहारा देती है।',
        },
      },
      {
        foodId: 'fenugreek',
        note: {
          en: 'Soaked methi seeds contribute soluble mucilage fiber before meals.',
          hi: 'भीगा मेथी दाना घुलनशील फाइबर द्वारा कार्ब अवशोषण को धीमा करता है।',
        },
      },
      {
        foodId: 'moong-dal',
        note: {
          en: 'Light plant protein and fiber supporting steady satiety.',
          hi: 'हल्का वनस्पति प्रोटीन और फाइबर जो लंबे समय तक तृप्ति देता है।',
        },
      },
      {
        foodId: 'amla',
        note: {
          en: 'Fresh unsweetened amla supports antioxidant defense.',
          hi: 'बिना चीनी का ताज़ा आँवला एंटीऑक्सीडेंट सहायता देता है।',
        },
      },
      {
        foodId: 'turmeric',
        note: {
          en: 'Daily culinary pinches align with classical Nishamalaki (turmeric + amla) wisdom.',
          hi: 'दैनिक भोजन में हल्दी, आँवले के साथ पारंपरिक निशामलकी दृष्टिकोण से मेल खाती है।',
        },
      },
    ],
    apathyaFoods: [
      {
        foodId: 'refined-snacks',
        note: {
          en: 'Refined flour + frying oils intensify both glucose spikes and insulin resistance.',
          hi: 'मैदा और तला तेल शुगर और इंसुलिन प्रतिरोध दोनों को बढ़ाते हैं।',
        },
      },
      {
        foodId: 'jaggery',
        note: {
          en: 'Concentrated sucrose—spite of being unrefined, it raises blood glucose sharply.',
          hi: 'अपरिष्कृत होने के बावजूद गुड़ में सघन शर्करा होती है जो शुगर तेज़ी से बढ़ाती है।',
        },
      },
      {
        foodId: 'dates',
        note: {
          en: 'High concentrated dried-fruit sugar load when eaten casually.',
          hi: 'सूखे खजूर में सघन शर्करा होने से ब्लड शुगर बढ़ सकता है।',
        },
      },
      {
        foodId: 'honey',
        note: {
          en: 'Modern clinical nutrition treats honey as free sugar (~82% carb) requiring strict avoidance/caution.',
          hi: 'आधुनिक पोषण के अनुसार शहद भी सरल शर्करा है, अतः सावधानी आवश्यक है।',
        },
      },
    ],
    contextDependentFoods: [
      {
        foodId: 'banana',
        note: {
          en: 'Overripe bananas spike sugar; only half a firm-ripe banana paired with soaked nuts may fit individual plans.',
          hi: 'अधिक पका केला शुगर बढ़ाता है; आवश्यकतानुसार केवल आधा कम पका केला मेवों के साथ परखा जा सकता है।',
        },
      },
      {
        foodId: 'ragi',
        note: {
          en: 'Whole ragi roti with dal is helpful, whereas finely milled instant ragi malt spikes glucose faster.',
          hi: 'दाल के साथ रागी रोटी उपयोगी है, पर पतला रागी माल्ट शुगर तेज़ी से बढ़ा सकता है।',
        },
      },
      {
        foodId: 'ghee',
        note: {
          en: 'A measured 1/2 tsp on roti slows starch absorption, but excess calories hinder metabolic control.',
          hi: 'रोटी पर आधा चम्मच ठीक है, लेकिन अधिक मात्रा कैलोरी बढ़ा सकती है।',
        },
      },
    ],
    ayurvedicPerspective: {
      summary: {
        en: 'Ayurveda studies chronic metabolic-urinary heaviness under the umbrella of Prameha—characterized by aggravated Kapha, Medas (adipose tissue), and Kleda (excess bodily moisture). Classical dietary logic favors Laghu (light), Ruksha (drying), Tikta (bitter), and Kashaya (astringent) foods such as old barley and green moong.',
        hi: 'आयुर्वेद में चयापचय संबंधी भारीपन को प्रमेह के वैचारिक ढाँचे में समझा जाता है, जिसमें कफ, मेद और क्लेद की अधिकता मानी जाती है। इसमें लघु, रूक्ष, तिक्त और कषाय गुणों वाले आहार (जैसे पुराना जौ, हरी मूँग) अनुकूल बताए जाते हैं।',
      },
      classicalDisclaimer: {
        en: 'Important: Prameha is a broad classical syndrome and is NOT identical to modern Type 2 Diabetes mellitus, though dietary overlap around light, bitter, low-sweetness foods is educationally meaningful.',
        hi: 'महत्वपूर्ण: शास्त्रीय "प्रमेह" एक व्यापक अवधारणा है और आधुनिक "टाइप 2 मधुमेह" के हूबहू समतुल्य नहीं है।',
      },
      keyQualitiesFavoured: [
        { en: 'Laghu (Light) & Ruksha (Drying)', hi: 'लघु (हल्का) एवं रूक्ष (सूखा)' },
        { en: 'Tikta (Bitter) & Kashaya (Astringent)', hi: 'तिक्त (कड़वा) एवं कषाय (कसैला)' },
      ],
      keyQualitiesAvoided: [
        { en: 'Ati-Madhura (Excess Sweet) & Guru (Heavy)', hi: 'अति-मधुर एवं गुरु (भारी)' },
        { en: 'Abhishyandi (Heavy dairy/newly harvested grains)', hi: 'अभिष्यंदी (भारी डेयरी व नया अनाज)' },
      ],
    },
    modernNutritionPerspective: {
      summary: {
        en: 'Evidence-based diabetes nutrition emphasizes glycemic load moderation, high soluble and insoluble fiber (25–40g/day), adequate lean/plant protein, healthy unsaturated fats, and avoiding ultra-processed starches and free sugars.',
        hi: 'आधुनिक मधुमेह पोषण कम ग्लाइसेमिक भार, उच्च फाइबर (25–40 ग्राम/दिन), पर्याप्त प्रोटीन और रिफाइंड शर्करा से दूरी पर ज़ोर देता है।',
      },
      keyDietaryTargets: [
        { en: 'Pair complex carbs with protein & vegetables on every plate', hi: 'हर थाली में जटिल कार्ब्स को प्रोटीन और सब्ज़ियों के साथ संतुलित करें' },
        { en: 'Avoid sugar-sweetened drinks and refined bakery/fried foods', hi: 'मीठे पेय और मैदा/तले पदार्थों से बचें' },
      ],
    },
    lifestyleConsiderations: [
      { en: 'Take a gentle 10–15 minute walk after meals to aid post-meal glucose uptake.', hi: 'भोजन के बाद 10–15 मिनट धीमी सैर करें।' },
      { en: 'Avoid daytime sleeping immediately after lunch (Divaswapna), which classically increases Kapha heaviness.', hi: 'दोपहर के भोजन के तुरंत बाद सोने (दिवास्वप्न) से बचें।' },
      { en: 'Keep consistent meal timings and regular sleep duration.', hi: 'भोजन और नींद का समय नियमित रखें।' },
    ],
    referenceIds: ['ref-charaka', 'ref-icmr-nin', 'ref-who-nutrition', 'ref-editorial-note'],
    featuredFoodId: 'barley',
  },
  {
    slug: 'hypertension',
    name: { en: 'Hypertension', hi: 'उच्च रक्तचाप (हाइपरटेंशन)' },
    ayurvedicLensTerm: {
      en: 'Conceptual Lens: Vata–Pitta & Rakta Gati considerations',
      hi: 'आयुर्वेदिक दृष्टिकोण: वात-पित्त एवं रक्त-गति संतुलन',
    },
    category: 'cardiovascular',
    categoryLabel: { en: 'Cardiovascular', hi: 'हृदय एवं रक्तचाप' },
    tagline: {
      en: 'Calming excess salt (Ati-Lavana) and tension while nourishing potassium-rich, cooling whole foods.',
      hi: 'अधिक नमक (अति-लवण) कम कर पोटैशियम युक्त, शीतल और हल्के आहार द्वारा रक्तचाप संतुलन।',
    },
    introduction: {
      en: 'Hypertension (persistently elevated blood pressure) is influenced by sodium intake, potassium balance, vascular tone, stress, and body weight. Both traditions highlight moderation of excess salt and overly stimulating heavy foods.',
      hi: 'उच्च रक्तचाप सोडियम के स्तर, पोटैशियम संतुलन, तनाव और वजन से प्रभावित होता है। दोनों प्रणालियाँ अतिरिक्त नमक और उत्तेजक भारी भोजन से बचने की सलाह देती हैं।',
    },
    generalDietaryConsiderations: [
      {
        en: 'Cut back hidden sodium from pickles, papad, packaged namkeen, sauces, and restaurant meals.',
        hi: 'अचार, पापड़, पैकेट नमकीन और सॉस में छिपे अतिरिक्त नमक को कम करें।',
      },
      {
        en: 'Use fresh culinary herbs (coriander, mint, cumin, lemon) so food tastes vibrant without extra salt.',
        hi: 'कम नमक में स्वाद बढ़ाने के लिए ताज़ा धनिया, पुदीना, जीरा और नींबू उपयोग करें।',
      },
      {
        en: 'Emphasize potassium- and magnesium-rich gourds, leafy greens, fruits, and whole grains.',
        hi: 'पोटैशियम व मैग्नीशियम युक्त लौकी, हरी पत्तेदार सब्ज़ियाँ और साबुत अनाज बढ़ाएँ।',
      },
    ],
    pathyaFoods: [
      {
        foodId: 'bottle-gourd',
        note: {
          en: 'Hydrating, naturally low-sodium, potassium-rich cooling vegetable.',
          hi: 'कम सोडियम और उच्च पोटैशियम वाली शीतल सब्ज़ी।',
        },
      },
      {
        foodId: 'pomegranate',
        note: {
          en: 'Polyphenol-rich Rakta-prasadan fruit supporting endothelial health.',
          hi: 'पॉलीफेनॉल से भरपूर रक्त-प्रसादन फल जो रक्त वाहिकाओं के लिए अनुकूल है।',
        },
      },
      {
        foodId: 'spinach',
        note: {
          en: 'Provides dietary nitrates, magnesium, and potassium when lightly cooked.',
          hi: 'हल्का पकाने पर नाइट्रेट, मैग्नीशियम और पोटैशियम प्रदान करता है।',
        },
      },
      {
        foodId: 'coriander',
        note: {
          en: 'Cooling herb that elevates flavor naturally and lowers salt cravings.',
          hi: 'शीतल जड़ी-बूटी जो बिना अधिक नमक के स्वाद बढ़ाती है।',
        },
      },
      {
        foodId: 'banana',
        note: {
          en: 'Rich source of potassium assisting fluid balance.',
          hi: 'पोटैशियम का सहज स्रोत जो द्रव संतुलन में मदद करता है।',
        },
      },
    ],
    apathyaFoods: [
      {
        foodId: 'pickles',
        note: {
          en: 'Concentrated Ati-Lavana (excess salt) triggers water retention and arterial pressure.',
          hi: 'अत्यधिक नमक जल-प्रतिधारण और रक्तचाप बढ़ाता है।',
        },
      },
      {
        foodId: 'refined-snacks',
        note: {
          en: 'High sodium plus oxidized frying fats strain cardiovascular tone.',
          hi: 'अधिक नमक व तला तेल हृदय प्रणाली पर दबाव डालते हैं।',
        },
      },
    ],
    contextDependentFoods: [
      {
        foodId: 'buttermilk',
        note: {
          en: 'Supportive low-fat probiotic drink ONLY when prepared with roasted cumin/mint and zero/minimal salt.',
          hi: 'केवल भुने जीरे-पुदीने के साथ बिना अतिरिक्त नमक डाले लेने पर ही अनुकूल।',
        },
      },
      {
        foodId: 'ghee',
        note: {
          en: 'Keep to 1/2–1 tsp total daily if lipids and weight are normal; avoid if combined with high LDL.',
          hi: 'यदि कोलेस्ट्रॉल सामान्य है तो केवल 1/2–1 चम्मच तक सीमित रखें।',
        },
      },
    ],
    ayurvedicPerspective: {
      summary: {
        en: 'Hypertension is a modern blood-pressure measurement rather than a single classical disease name. Educationally, Ayurveda examines vascular tension through Vata (movement/constriction), Pitta/Rakta (heat and pressure), and warnings against Ati-Lavana (excessive salt) in Charaka Sutrasthana.',
        hi: 'उच्च रक्तचाप आधुनिक माप पर आधारित स्थिति है, कोई एकल शास्त्रीय रोग नाम नहीं। आयुर्वेदिक दृष्टिकोण से इसे वात की गति, पित्त-रक्त की ऊष्मा और चरक संहिता में वर्णित "अति-लवण" के निषेध के संदर्भ में समझा जाता है।',
      },
      classicalDisclaimer: {
        en: 'Modern hypertension requires regular blood pressure monitoring and prescribed medical supervision; never stop antihypertensive medication based on food changes.',
        hi: 'आधुनिक उच्च रक्तचाप में नियमित बीपी जांच और चिकित्सकीय देखरेख अनिवार्य है; आहार बदलाव के कारण दवाएं स्वयं बंद न करें।',
      },
      keyQualitiesFavoured: [
        { en: 'Laghu (Light), Shita/Anushna (Cooling-soothing)', hi: 'लघु एवं शीत/सौम्य गुण' },
        { en: 'Low salt, fresh herb-seasoned meals', hi: 'अल्प-लवण एवं ताज़ी जड़ी-बूटियों से युक्त भोजन' },
      ],
      keyQualitiesAvoided: [
        { en: 'Ati-Lavana (Excess salt) & Vidahi (Sharp/fermented condiments)', hi: 'अति-लवण एवं विदाही अचार-पापड़' },
        { en: 'Excess stimulants and late heavy dinners', hi: 'अत्यधिक कैफीन व देर रात का भारी भोजन' },
      ],
    },
    modernNutritionPerspective: {
      summary: {
        en: 'Follows DASH and WHO principles: limit sodium (<5g salt/day), increase potassium-rich vegetables/fruits, include whole grains, and maintain healthy fat quality.',
        hi: 'DASH और WHO दिशानिर्देशों के अनुरूप नमक सीमित करें (<5 ग्राम/दिन), पोटैशियम युक्त फल-सब्ज़ियाँ और साबुत अनाज बढ़ाएँ।',
      },
      keyDietaryTargets: [
        { en: 'Reduce processed salty snacks, pickles, and table salt', hi: 'प्रोसेस्ड नमकीन, अचार और ऊपरी नमक घटाएँ' },
        { en: 'Emphasize colorful vegetables, legumes, and whole fruits', hi: 'ताज़ी सब्ज़ियाँ, दालें और साबुत फल बढ़ाएँ' },
      ],
    },
    lifestyleConsiderations: [
      { en: 'Practice slow diaphragmatic breathing (Pranayama) and daily 30-minute brisk walking.', hi: 'नियमित धीमा प्राणायाम और 30 मिनट की सैर करें।' },
      { en: 'Prioritize 7–8 hours of restorative sleep and stress moderation.', hi: '7–8 घंटे की पर्याप्त नींद लें और तनाव प्रबंधन करें।' },
    ],
    referenceIds: ['ref-charaka', 'ref-who-nutrition', 'ref-icmr-nin'],
    featuredFoodId: 'bottle-gourd',
  },
  {
    slug: 'dyslipidemia',
    name: { en: 'Dyslipidemia', hi: 'डिस्लिपिडेमिया (असंतुलित कोलेस्ट्रॉल)' },
    ayurvedicLensTerm: {
      en: 'Conceptual Lens: Medoroga / Ama-Kapha imbalance',
      hi: 'आयुर्वेदिक दृष्टिकोण: मेदोरोग / आम-कफ असंतुलन',
    },
    category: 'cardiovascular',
    categoryLabel: { en: 'Cardiovascular & Lipid', hi: 'हृदय एवं वसा चयापचय' },
    tagline: {
      en: 'Clearing heavy, stagnant Meda-Kapha accumulation through soluble fiber, plant omega-3s, and Lekhana spices.',
      hi: 'घुलनशील फाइबर, वनस्पति ओमेगा-3 और लेखन मसालों से मेद-कफ के भारीपन को कम करना।',
    },
    introduction: {
      en: 'Dyslipidemia refers to imbalanced blood lipids—such as elevated LDL cholesterol, high triglycerides, or low HDL. Food quality, soluble fiber, fat type, and refined sugar intake strongly shape lipid metabolism.',
      hi: 'डिस्लिपिडेमिया का अर्थ रक्त में वसा (एलडीएल कोलेस्ट्रॉल, ट्राइग्लिसराइड्स या एचडीएल) का असंतुलन है। फाइबर, वसा की गुणवत्ता और सरल शर्करा का सेवन इस पर गहरा प्रभाव डालता है।',
    },
    generalDietaryConsiderations: [
      {
        en: 'Replace saturated/trans frying fats with small measured amounts of cold-pressed mustard/groundnut oil and soaked nuts/seeds.',
        hi: 'संतृप्त और तली वसा के स्थान पर सीमित मात्रा में कच्ची घानी सरसों/मूंगफली तेल और अलसी-बादाम चुनें।',
      },
      {
        en: 'Increase soluble fiber from barley, oats, fenugreek, flaxseed, and legumes to bind bile acids.',
        hi: 'जौ, मेथी, अलसी और दालों से घुलनशील फाइबर बढ़ाएँ।',
      },
      {
        en: 'Cut added sugars (sweets, jaggery desserts, sweetened drinks), which drive high triglycerides.',
        hi: 'मीठी मिठाइयाँ, अधिक गुड़ और मीठे पेय कम करें क्योंकि ये ट्राइग्लिसराइड्स बढ़ाते हैं।',
      },
    ],
    pathyaFoods: [
      {
        foodId: 'barley',
        note: {
          en: 'Classical Lekhana (scraping) grain rich in LDL-lowering beta-glucan.',
          hi: 'बीटा-ग्लूकन से भरपूर शास्त्रीय लेखन अनाज।',
        },
      },
      {
        foodId: 'flaxseed',
        note: {
          en: 'Ground roasted flax provides ALA omega-3 and lignans.',
          hi: 'पिसी भुनी अलसी ओमेगा-3 और फाइबर प्रदान करती है।',
        },
      },
      {
        foodId: 'buttermilk',
        note: {
          en: 'Skimmed spiced Takra gives digestive support without saturated milk fat.',
          hi: 'मक्खन निकली मसालेदार छाछ बिना भारी वसा के पाचन संभालती है।',
        },
      },
      {
        foodId: 'fenugreek',
        note: {
          en: 'Saponins and soluble fiber aid lipid clearance.',
          hi: 'मेथी के सैपोनिन और फाइबर लिपिड संतुलन में सहायक हैं।',
        },
      },
      {
        foodId: 'almonds',
        note: {
          en: '6–8 soaked peeled almonds replace refined snacks with MUFA.',
          hi: '6–8 भीगे बादाम स्वस्थ मोनोअनसैचुरेटेड वसा देते हैं।',
        },
      },
    ],
    apathyaFoods: [
      {
        foodId: 'refined-snacks',
        note: {
          en: 'Reused frying oils and trans fats directly worsen LDL and arterial inflammation.',
          hi: 'तला और बार-बार गरम किया तेल सीधे एलडीएल कोलेस्ट्रॉल बढ़ाता है।',
        },
      },
      {
        foodId: 'ghee',
        note: {
          en: 'High saturated-fat concentration warrants strict restriction when LDL is elevated.',
          hi: 'उच्च एलडीएल की स्थिति में संतृप्त वसा के कारण घी को अत्यंत सीमित रखना आवश्यक है।',
        },
      },
      {
        foodId: 'jaggery',
        note: {
          en: 'Excess simple sucrose fuels hepatic triglyceride synthesis.',
          hi: 'अतिरिक्त शर्करा लिवर में ट्राइग्लिसराइड्स बनाती है।',
        },
      },
    ],
    contextDependentFoods: [
      {
        foodId: 'curd',
        note: {
          en: 'Avoid full-fat night curd; use thin skimmed buttermilk at lunch.',
          hi: 'गाढ़ा फुल-फैट दही रात में न लें; दोपहर में पतली छाछ चुनें।',
        },
      },
      {
        foodId: 'honey',
        note: {
          en: 'Only 1 tsp unheated in lukewarm water if desired—never in large amounts due to fructose.',
          hi: 'केवल 1 छोटा चम्मच बिना गर्म किए सीमित रखें।',
        },
      },
    ],
    ayurvedicPerspective: {
      summary: {
        en: 'Educationally aligned with Medo-dhatu Vriddhi / Medoroga concepts—where sluggish Agni allows unrefined Kapha-Medas accumulation. Classical regimens favor Ruksha (drying), Ushna (metabolism-kindling), and Lekhana (scraping) foods like barley, horse gram, ginger, black pepper, and turmeric.',
        hi: 'आयुर्वेद में इसे मेदोवृद्धि या आम-कफ संचय के दृष्टिकोण से समझा जाता है, जहाँ मंद अग्नि से भारीपन बढ़ता है। इसमें रूक्ष, उष्ण और लेखन गुण वाले आहार (जौ, सोंठ, काली मिर्च, हल्दी) अनुकूल बताए जाते हैं।',
      },
      classicalDisclaimer: {
        en: 'Medoroga is a classical tissue-metabolism concept and does not equate directly to clinical hypercholesterolemia diagnosis.',
        hi: 'शास्त्रीय "मेदोरोग" आधुनिक कोलेस्ट्रॉल जाँच के हूबहू समतुल्य नहीं है।',
      },
      keyQualitiesFavoured: [
        { en: 'Laghu (Light), Ruksha (Non-greasy), Tikta-Katu (Bitter-Pungent)', hi: 'लघु, रूक्ष, तिक्त-कटु स्वाद' },
        { en: 'Warm water & freshly cooked fiber-rich meals', hi: 'गुनगुना जल एवं ताज़ा रेशेदार भोजन' },
      ],
      keyQualitiesAvoided: [
        { en: 'Guru (Heavy), Ati-Snigdha (Excess oily/butter-rich)', hi: 'गुरु एवं अति-स्निग्ध तले पदार्थ' },
        { en: 'Sedentary daytime naps & sugary sweets', hi: 'दिन में सोना और भारी मिठाइयाँ' },
      ],
    },
    modernNutritionPerspective: {
      summary: {
        en: 'Prioritizes reducing saturated fats (<7–10% calories) and eliminating trans fats, boosting viscous soluble fiber, incorporating omega-3 seeds/nuts, and curbing simple sugars.',
        hi: 'संतृप्त और ट्रांस वसा घटाना, घुलनशील फाइबर व ओमेगा-3 बढ़ाना और रिफाइंड शर्करा सीमित करना प्रमुख लक्ष्य हैं।',
      },
      keyDietaryTargets: [
        { en: 'Swap deep-fried snacks & excess butter/ghee for nuts, seeds, and legumes', hi: 'तले नाश्ते व अधिक घी की जगह मेवे, बीज और दालें अपनाएँ' },
        { en: 'Eat 25–35g daily fiber from whole grains and vegetables', hi: 'साबुत अनाज और सब्ज़ियों से 25–35 ग्राम फाइबर लें' },
      ],
    },
    lifestyleConsiderations: [
      { en: 'Aim for 150–210 minutes per week of brisk aerobic movement.', hi: 'सप्ताह में नियमित तेज चाल या व्यायाम करें।' },
      { en: 'Keep dinner light and at least 2–3 hours before sleep.', hi: 'रात का भोजन हल्का और सोने से 2–3 घंटे पहले लें।' },
    ],
    referenceIds: ['ref-charaka', 'ref-who-nutrition', 'ref-icmr-nin'],
    featuredFoodId: 'flaxseed',
  },
  {
    slug: 'pcos',
    name: { en: 'PCOS (Polycystic Ovary Syndrome)', hi: 'पीसीओएस (PCOS)' },
    ayurvedicLensTerm: {
      en: 'Conceptual Lens: Kapha–Vata & Artava-vaha Srotas balance',
      hi: 'आयुर्वेदिक दृष्टिकोण: कफ-वात एवं आर्तववह स्रोतस संतुलन',
    },
    category: 'endocrine',
    categoryLabel: { en: 'Endocrine & Hormonal', hi: 'हार्मोनल एवं अंतःस्रावी' },
    tagline: {
      en: 'Steadying insulin signaling and clearing Kapha stagnation with warm, fiber-rich, anti-inflammatory plates.',
      hi: 'गर्म, रेशेदार और सूजन-रोधी आहार द्वारा इंसुलिन संवेदनशीलता और कफ अवरोध को संतुलित करना।',
    },
    introduction: {
      en: 'PCOS involves complex interplay between insulin sensitivity, androgen balance, ovulatory rhythm, and low-grade inflammation. Consistent low-glycemic, whole-food meals help support metabolic stability.',
      hi: 'पीसीओएस में इंसुलिन संवेदनशीलता, हार्मोन संतुलन और चयापचय की अहम भूमिका होती है। कम ग्लाइसेमिक और ताज़ा संपूर्ण आहार इसमें आधारभूत सहारा देता है।',
    },
    generalDietaryConsiderations: [
      {
        en: 'Anchor every meal with protein (dal, sprouts, paneer/tofu/eggs if taken) and fiber to keep insulin steady.',
        hi: 'इंसुलिन को स्थिर रखने के लिए हर भोजन में प्रोटीन और फाइबर शामिल करें।',
      },
      {
        en: 'Choose warm, freshly cooked meals over cold packaged smoothies, bakery items, and sugary beverages.',
        hi: 'ठंडे पैकेट पेय और बेकरी के स्थान पर ताज़ा पका गर्म भोजन चुनें।',
      },
      {
        en: 'Incorporate seed diversity (flaxseed, sesame) and warming spices like cinnamon, turmeric, and fenugreek.',
        hi: 'अलसी, तिल और दालचीनी, हल्दी, मेथी जैसे मसाले संतुलित मात्रा में लें।',
      },
    ],
    pathyaFoods: [
      {
        foodId: 'barley',
        note: {
          en: 'Low-glycemic, Kapha-clearing whole grain supporting insulin sensitivity.',
          hi: 'कम ग्लाइसेमिक और कफ शामक साबुत अनाज।',
        },
      },
      {
        foodId: 'flaxseed',
        note: {
          en: 'Lignans and omega-3 ALA support hormonal and lipid balance.',
          hi: 'लिग्नांस और ओमेगा-3 हार्मोनल संतुलन में सहायक हैं।',
        },
      },
      {
        foodId: 'cinnamon',
        note: {
          en: 'Warming spice assisting post-meal insulin responsiveness.',
          hi: 'उष्ण मसाला जो इंसुलिन संवेदनशीलता में मदद करता है।',
        },
      },
      {
        foodId: 'fenugreek',
        note: {
          en: 'Bitter-warm seeds supporting metabolic and menstrual regularity.',
          hi: 'चयापचय और हार्मोनल संतुलन के लिए उपयोगी बीज।',
        },
      },
      {
        foodId: 'almonds',
        note: {
          en: 'Magnesium and healthy fats prevent mid-morning sugar crashes.',
          hi: 'मैग्नीशियम और स्वस्थ वसा ऊर्जा को स्थिर रखते हैं।',
        },
      },
    ],
    apathyaFoods: [
      {
        foodId: 'jaggery',
        note: {
          en: 'Concentrated sugar surges insulin, which drives ovarian androgen signaling.',
          hi: 'सघन शर्करा इंसुलिन बढ़ाती है जिससे हार्मोनल असंतुलन बढ़ सकता है।',
        },
      },
      {
        foodId: 'curd',
        note: {
          en: 'Heavy Abhishyandi dairy at night adds Kapha sluggishness; prefer thin spiced buttermilk.',
          hi: 'रात में गाढ़ा दही कफ बढ़ाता है; इसके स्थान पर पतली छाछ चुनें।',
        },
      },
      {
        foodId: 'refined-snacks',
        note: {
          en: 'Refined starches and oxidized oils worsen inflammation and insulin resistance.',
          hi: 'मैदा और तले नाश्ते सूजन और इंसुलिन प्रतिरोध बढ़ाते हैं।',
        },
      },
    ],
    contextDependentFoods: [
      {
        foodId: 'dates',
        note: {
          en: 'Limit to 1 soaked date with nuts rather than sweet snacks.',
          hi: 'मिठाइयों के बजाय केवल 1 भीगा खजूर मेवों के साथ सीमित रखें।',
        },
      },
      {
        foodId: 'honey',
        note: {
          en: 'Use sparingly (1/2 tsp unheated) only if needed, avoiding frequent sweet drinks.',
          hi: 'आवश्यकता होने पर बहुत कम (1/2 चम्मच बिना गर्म किए) उपयोग करें।',
        },
      },
    ],
    ayurvedicPerspective: {
      summary: {
        en: 'Ayurveda approaches irregular cycles and metabolic heaviness through Kapha-Vata clearing and Apana Vayu harmony—avoiding heavy, cold, channel-clogging (Abhishyandi) foods while kindling Agni with warm, mildly spiced, fiber-rich home cooking.',
        hi: 'आयुर्वेद में इसे कफ-अवरोध और अपान वायु के असंतुलन के संदर्भ में समझा जाता है—जहाँ भारी व ठंडे भोजन की जगह हल्के, ताज़े और अग्नि-सहायक भोजन पर बल दिया जाता है।',
      },
      classicalDisclaimer: {
        en: 'PCOS is a modern endocrine diagnosis; Ayurvedic concepts like Artava-dushti offer supportive lifestyle framing rather than direct diagnostic equivalence.',
        hi: 'पीसीओएस एक आधुनिक अंतःस्रावी निदान है; आयुर्वेदिक शब्द केवल पारंपरिक जीवनशैली दृष्टिकोण दर्शाते हैं।',
      },
      keyQualitiesFavoured: [
        { en: 'Warm, freshly cooked, Kapha-lightening & Vata-grounding', hi: 'ताज़ा, हल्का गर्म और कफ-वात संतुलक' },
        { en: 'Bitter greens, legumes, seeds & aromatic spices', hi: 'तिक्त साग, दालें, बीज और सुगंधित मसाले' },
      ],
      keyQualitiesAvoided: [
        { en: 'Cold, heavy dairy, refined flour & sugary snacks', hi: 'ठंडा व भारी डेयरी, मैदा और मीठे स्नैक्स' },
      ],
    },
    modernNutritionPerspective: {
      summary: {
        en: 'Prioritizes low-glycemic-index carbohydrates, 20–30g protein per main meal, anti-inflammatory omega-3 fats, and steady circadian eating windows.',
        hi: 'कम ग्लाइसेमिक कार्बोहाइड्रेट, हर मुख्य भोजन में पर्याप्त प्रोटीन, ओमेगा-3 और नियमित समय पर भोजन पर ध्यान केंद्रित करता है।',
      },
      keyDietaryTargets: [
        { en: 'Replace white flour & sugary tea/snacks with whole grains + nuts/seeds', hi: 'मैदा व मीठे स्नैक्स की जगह साबुत अनाज व बीज अपनाएँ' },
      ],
    },
    lifestyleConsiderations: [
      { en: 'Combine regular strength/resistance exercise with stress-calming sleep routines.', hi: 'नियमित व्यायाम और तनाव-मुक्त नींद की दिनचर्या अपनाएँ।' },
      { en: 'Keep consistent wake and meal rhythms.', hi: 'जागने और भोजन का समय नियमित रखें।' },
    ],
    referenceIds: ['ref-charaka', 'ref-icmr-nin', 'ref-editorial-note'],
    featuredFoodId: 'cinnamon',
  },
  {
    slug: 'hypothyroidism',
    name: { en: 'Hypothyroidism', hi: 'हाइपोथायरॉइडिज़्म (मंद थायरॉइड)' },
    ayurvedicLensTerm: {
      en: 'Conceptual Lens: Mandagni & Kapha–Vata sluggishness',
      hi: 'आयुर्वेदिक दृष्टिकोण: मंदाग्नि एवं कफ-वात मंदता',
    },
    category: 'endocrine',
    categoryLabel: { en: 'Endocrine & Metabolic', hi: 'अंतःस्रावी एवं चयापचय' },
    tagline: {
      en: 'Kindling gentle metabolic warmth (Agni) with cooked, nutrient-dense meals while timing iodine, selenium, and crucifers mindfully.',
      hi: 'संतुलित पके भोजन से मंद अग्नि को सहारा देना तथा पोषक तत्वों और दवा के समय का ध्यान रखना।',
    },
    introduction: {
      en: 'Hypothyroidism slows baseline cellular metabolism, often bringing fatigue, weight gain, cold intolerance, and sluggish bowels. While thyroid hormone replacement (when prescribed) is irreplaceable, thoughtful eating eases digestive heaviness and micronutrient gaps.',
      hi: 'हाइपोथायरॉइडिज़्म में शरीर का चयापचय धीमा हो जाता है, जिससे थकान, ठंड लगना और कब्ज हो सकते हैं। निर्धारित दवा के साथ सुपाच्य, गर्म और पोषक आहार ऊर्जा व पाचन को बेहतर रखता है।',
    },
    generalDietaryConsiderations: [
      {
        en: 'Always take prescribed levothyroxine on an empty stomach with plain water, waiting 45–60 minutes before tea, coffee, fiber-heavy breakfasts, or calcium/iron.',
        hi: 'थायरॉइड की दवा खाली पेट सादे पानी से लें और चाय, कॉफी या भारी नाश्ते से 45–60 मिनट का अंतर रखें।',
      },
      {
        en: 'Favor warm, freshly cooked meals with gentle digestive spices (ginger, cumin, coriander, black pepper).',
        hi: 'अदरक, जीरा, धनिया और काली मिर्च जैसे सौम्य मसालों के साथ ताज़ा पका गर्म भोजन लें।',
      },
      {
        en: 'Cook brassicas/spinach thoroughly rather than drinking raw cruciferous smoothies daily.',
        hi: 'पत्तागोभी, ब्रोकली या पालक को कच्चे स्मूदी के बजाय अच्छी तरह पकाकर ही खाएँ।',
      },
    ],
    pathyaFoods: [
      {
        foodId: 'moong-dal',
        note: {
          en: 'Light protein that nourishes without taxing Mandagni.',
          hi: 'मंद अग्नि पर भार डाले बिना सहज प्रोटीन देता है।',
        },
      },
      {
        foodId: 'ginger',
        note: {
          en: 'Warming Ushna spice countering cold sluggishness and slow digestion.',
          hi: 'उष्ण प्रकृति से ठंड व सुस्त पाचन को सक्रिय करता है।',
        },
      },
      {
        foodId: 'coriander',
        note: {
          en: 'Traditional Dhanyaka seed infusion supports fluid balance and gentle Agni.',
          hi: 'धनिया बीज का गुनगुना जल जलीय संतुलन और पाचन में सहायक है।',
        },
      },
      {
        foodId: 'black-sesame',
        note: {
          en: 'Supplies zinc, copper, and selenium trace minerals.',
          hi: 'जिंक, कॉपर और सेलेनियम जैसे सूक्ष्म खनिज प्रदान करता है।',
        },
      },
      {
        foodId: 'black-pepper',
        note: {
          en: 'Culinary pinches stimulate sluggish gastric warmth.',
          hi: 'सीमित मात्रा में जठराग्नि को जाग्रत करती है।',
        },
      },
    ],
    apathyaFoods: [
      {
        foodId: 'refined-snacks',
        note: {
          en: 'Heavy, low-fiber fried foods deepen sluggishness and weight gain.',
          hi: 'भारी और तले पदार्थ सुस्ती और वजन को बढ़ाते हैं।',
        },
      },
      {
        foodId: 'curd',
        note: {
          en: 'Chilled, heavy curd—especially at night—compounds Kapha lethargy.',
          hi: 'ठंडा और भारी दही (विशेषतः रात में) कफ व सुस्ती बढ़ाता है।',
        },
      },
    ],
    contextDependentFoods: [
      {
        foodId: 'spinach',
        note: {
          en: 'Safe and nutritious when thoroughly cooked; avoid raw large daily spinach smoothies.',
          hi: 'अच्छी तरह पकाकर खाना सुरक्षित है; रोज़ाना कच्चा स्मूदी न लें।',
        },
      },
      {
        foodId: 'ragi',
        note: {
          en: 'Rotate with other grains (barley, wheat, old rice) and cook/ferment thoroughly.',
          hi: 'अन्य अनाजों के साथ बदल-बदल कर अच्छी तरह पकाकर लें।',
        },
      },
    ],
    ayurvedicPerspective: {
      summary: {
        en: 'Hypothyroidism is a modern endocrine entity, explored educationally in Ayurveda via Mandagni (low digestive/metabolic fire) and Kapha-Vata stagnation. Warm, light, lightly spiced food helps prevent Ama build-up and eases constipation and lethargy.',
        hi: 'हाइपोथायरॉइडिज़्म आधुनिक अंतःस्रावी स्थिति है; आयुर्वेद में इसके लक्षणों को मंदाग्नि और कफ-वात मंदता के संदर्भ में समझते हुए हल्के, गर्म और पाचक भोजन को महत्व दिया जाता है।',
      },
      classicalDisclaimer: {
        en: 'Diet cannot replace prescribed thyroid hormone therapy when clinically indicated; never alter thyroid medication dosage without your physician.',
        hi: 'आहार निर्धारित थायरॉइड दवा का विकल्प नहीं है; डॉक्टर की सलाह के बिना दवा में कोई बदलाव न करें।',
      },
      keyQualitiesFavoured: [
        { en: 'Ushna (Warm), Laghu (Light), Agni-deepana (Digestive-kindling)', hi: 'उष्ण, लघु एवं अग्निदीपक गुण' },
      ],
      keyQualitiesAvoided: [
        { en: 'Ati-Shita (Iced/refrigerated), Guru (Heavy processed foods)', hi: 'अति-शीत (फ्रिज का ठंडा) एवं भारी भोजन' },
      ],
    },
    modernNutritionPerspective: {
      summary: {
        en: 'Focuses on adequate protein, iodized salt (in moderation), selenium- and zinc-containing seeds/grains, high fiber for bowel regularity, and strict timing separation from levothyroxine.',
        hi: 'पर्याप्त प्रोटीन, संतुलित आयोडीन, सेलेनियम-जिंक युक्त आहार, कब्ज-रोधी फाइबर और दवा के सही समय पर ध्यान केंद्रित करता है।',
      },
      keyDietaryTargets: [
        { en: 'Protect medication absorption window (45–60 min pre-breakfast)', hi: 'दवा और नाश्ते के बीच 45–60 मिनट का अंतर रखें' },
        { en: 'Cook cruciferous & leafy greens rather than eating raw in bulk', hi: 'पत्तेदार और क्रूसिफेरस सब्ज़ियाँ पकाकर खाएँ' },
      ],
    },
    lifestyleConsiderations: [
      { en: 'Morning sunlight exposure and brisk movement counteract sluggish circadian rhythm.', hi: 'सुबह की धूप और नियमित व्यायाम चयापचय को सक्रिय रखते हैं।' },
      { en: 'Avoid daytime napping and hydrate with warm water.', hi: 'दिन में सोने से बचें और गुनगुना पानी पिएँ।' },
    ],
    referenceIds: ['ref-ashtanga', 'ref-icmr-nin', 'ref-editorial-note'],
    featuredFoodId: 'ginger',
  },
  {
    slug: 'constipation',
    name: { en: 'Constipation', hi: 'कब्ज (विबंध / कोष्ठबद्धता)' },
    ayurvedicLensTerm: {
      en: 'Conceptual Lens: Vibandha / Apana Vata dryness',
      hi: 'आयुर्वेदिक दृष्टिकोण: विबंध / अपान वायु की रूक्षता',
    },
    category: 'digestive',
    categoryLabel: { en: 'Digestive & GI', hi: 'पाचन संबंधी' },
    tagline: {
      en: 'Restoring warmth, lubrication (Snigdha), and gentle hydrated fiber to calm Apana Vata.',
      hi: 'गर्म नमी, स्निग्धता और पर्याप्त जल युक्त फाइबर द्वारा अपान वायु को शांत करना।',
    },
    introduction: {
      en: 'Occasional or chronic constipation commonly stems from insufficient fluids, low fiber, irregular meal rhythms, stress, or overly dry, cold meals. Combining gentle moist fiber with natural lubrication relieves straining without harsh dependency.',
      hi: 'कब्ज प्रायः कम पानी, कम फाइबर, अनियमित भोजन, तनाव या अत्यधिक सूखे-ठंडे आहार से होती है। नम फाइबर और सौम्य चिकनाई आंतों की गति को स्वाभाविक बनाती है।',
    },
    generalDietaryConsiderations: [
      {
        en: 'Pair dietary fiber with adequate warm water—dry fiber (bran, dry flax, crackers) without fluids worsens constipation.',
        hi: 'फाइबर के साथ पर्याप्त गुनगुना पानी आवश्यक है; बिना पानी के सूखा फाइबर कब्ज बढ़ा सकता है।',
      },
      {
        en: 'Include warm, moist, lightly oiled meals (khichdi, vegetable soups) rather than dry cold salads or biscuits.',
        hi: 'सूखे बिस्कुट या ठंडे सलाद के बजाय गर्म, नरम खिचड़ी व सूप लें।',
      },
      {
        en: 'Keep regular morning toilet & meal timings to train Apana Vata.',
        hi: 'अपान वायु को नियमित करने के लिए सुबह का समय और भोजन समय निश्चित रखें।',
      },
    ],
    pathyaFoods: [
      {
        foodId: 'moong-dal',
        note: {
          en: 'Soft moong-rice khichdi with ghee is effortlessly soothing on dry bowels.',
          hi: 'थोड़े घी वाली मूँग-चावल की नरम खिचड़ी आंतों को आराम देती है।',
        },
      },
      {
        foodId: 'ghee',
        note: {
          en: '1 tsp warm ghee lubricates dry Vata intestines.',
          hi: '1 चम्मच घी सूखी आंतों को स्निग्धता प्रदान करता है।',
        },
      },
      {
        foodId: 'bottle-gourd',
        note: {
          en: 'Water-rich cooked gourd adds gentle moist bulk.',
          hi: 'जल-समृद्ध पकी लौकी सहज नमी देती है।',
        },
      },
      {
        foodId: 'dates',
        note: {
          en: '2 soaked dates soften stools naturally.',
          hi: '2 भीगे खजूर मल को नरम बनाने में सहायक हैं।',
        },
      },
      {
        foodId: 'flaxseed',
        note: {
          en: 'Ground mucilaginous flaxseed with a tall glass of warm water.',
          hi: 'पर्याप्त गुनगुने पानी के साथ पिसी अलसी उपयोगी है।',
        },
      },
      {
        foodId: 'fennel',
        note: {
          en: 'Eases trapped gas and smooth-muscle tension.',
          hi: 'गैस और आंतों की ऐंठन कम करती है।',
        },
      },
    ],
    apathyaFoods: [
      {
        foodId: 'refined-snacks',
        note: {
          en: 'Maida snacks lack fiber and slow colonic transit.',
          hi: 'मैदे से बने तले नाश्ते रेशा-रहित होकर कब्ज बढ़ाते हैं।',
        },
      },
    ],
    contextDependentFoods: [
      {
        foodId: 'banana',
        note: {
          en: 'Fully spotted ripe bananas help via pectin, whereas unripe/greenish bananas are astringent and bind stools.',
          hi: 'पूर्ण पका केला लाभकारी है, पर कच्चा/अधपका केला कब्ज बढ़ा सकता है।',
        },
      },
      {
        foodId: 'barley',
        note: {
          en: 'Beneficial as moist barley porridge/soup; avoid dry roasted barley sattu without ample water.',
          hi: 'गीले दलिये या सूप के रूप में लें; सूखा सत्तू बिना पानी के कब्ज कर सकता है।',
        },
      },
      {
        foodId: 'curd',
        note: {
          en: 'Diluted spiced buttermilk supports gut microbes better than thick unspiced curd.',
          hi: 'गाढ़े दही की अपेक्षा पतली जीरा-छाछ अधिक उपयुक्त है।',
        },
      },
    ],
    ayurvedicPerspective: {
      summary: {
        en: 'Classically viewed under Vibandha / Udavarta tendencies where dry, cold, Ruksha Vata slows downward Apana Vayu movement. Treatment principles emphasize Snigdha (gently unctuous), Ushna (warm), and Mridu (soft) foods—never relying daily on harsh stimulant laxatives.',
        hi: 'आयुर्वेद में इसे विबंध व अपान वायु की रूक्षता से जोड़कर देखा जाता है। इसमें स्निग्ध, गर्म और नरम आहार (जैसे मूँग खिचड़ी, घी, गुनगुना जल) की सलाह दी जाती है।',
      },
      classicalDisclaimer: {
        en: 'Persistent new constipation, severe pain, or blood in stools requires prompt medical evaluation.',
        hi: 'लंबे समय तक या अचानक शुरू हुई गंभीर कब्ज में चिकित्सकीय जांच आवश्यक है।',
      },
      keyQualitiesFavoured: [
        { en: 'Ushna (Warm), Snigdha (Moist/Lubricating), Drava (Fluid-rich)', hi: 'उष्ण, स्निग्ध एवं द्रव युक्त आहार' },
      ],
      keyQualitiesAvoided: [
        { en: 'Ati-Ruksha (Dry crackers/chips), Shita (Cold leftovers), Maida', hi: 'अति-रूक्ष (बिस्कुट/नमकीन), ठंडा बासी भोजन और मैदा' },
      ],
    },
    modernNutritionPerspective: {
      summary: {
        en: 'Combines soluble and insoluble dietary fiber (25–35g/day), consistent hydration (2–2.5L fluids/day as appropriate), fermented probiotics, and physical movement.',
        hi: 'घुलनशील व अघुलनशील फाइबर, पर्याप्त जलयोजन, प्रोबायोटिक्स और नियमित शारीरिक गतिविधि पर ज़ोर देता है।',
      },
      keyDietaryTargets: [
        { en: 'Increase cooked vegetables, soaked fruits, and whole pulses gradually', hi: 'पकी सब्ज़ियाँ, भीगे फल और छिलके वाली दालें धीरे-धीरे बढ़ाएँ' },
      ],
    },
    lifestyleConsiderations: [
      { en: 'Start mornings with 1–2 glasses of warm water and gentle walking/twisting stretches.', hi: 'सुबह गुनगुने पानी के साथ हल्की सैर और योगासन करें।' },
      { en: 'Never suppress natural urges (Vegadharana).', hi: 'प्राकृतिक मल-त्याग के वेग को न रोकें (वेगधारण से बचें)।' },
    ],
    referenceIds: ['ref-charaka', 'ref-ashtanga', 'ref-icmr-nin'],
    featuredFoodId: 'ghee',
  },
  {
    slug: 'gerd',
    name: { en: 'GERD / Acid Reflux', hi: 'एसिड रिफ्लक्स / अम्लपित्त (GERD)' },
    ayurvedicLensTerm: {
      en: 'Conceptual Lens: Amlapitta (Urdhvaga) considerations',
      hi: 'आयुर्वेदिक दृष्टिकोण: अम्लपित्त संदर्भ',
    },
    category: 'digestive',
    categoryLabel: { en: 'Digestive & GI', hi: 'पाचन संबंधी' },
    tagline: {
      en: 'Cooling Pitta heat and protecting the esophagus with gentle, non-spicy, non-sour meals and calm meal spacing.',
      hi: 'सौम्य, कम मिर्च-खटास वाले शीतल भोजन और सही अंतराल से अम्लपित्त व जलन को शांत करना।',
    },
    introduction: {
      en: 'GERD (gastroesophageal reflux disease) occurs when stomach acid flows upward into the esophagus, causing heartburn, sour belching, and throat discomfort. Meal temperature, spice load, fat heaviness, and posture after eating play decisive roles.',
      hi: 'जीईआरडी (एसिड रिफ्लक्स) में आमाशय का अम्ल ऊपर ग्रासनली में आने से सीने में जलन और खट्टी डकार होती है। भोजन का तीखापन, चिकनाई और खाने के बाद की मुद्रा इस पर सीधा असर डालते हैं।',
    },
    generalDietaryConsiderations: [
      {
        en: 'Eat smaller, calm meals and remain upright for at least 2–3 hours after dinner.',
        hi: 'छोटी मात्रा में शांत मन से भोजन करें और रात के खाने के बाद 2–3 घंटे तक सीधे बैठें/टहलें, तुरंत न लेटें।',
      },
      {
        en: 'Avoid chili, black pepper, sour pickles, vinegar, heavy fried snacks, and late-night coffee/tea.',
        hi: 'लाल मिर्च, काली मिर्च, खट्टा अचार, सिरका, तले व्यंजन और रात की चाय-कॉफी टालें।',
      },
      {
        en: 'Choose cooling, lightly sweet-astringent vegetables and gentle grains (bottle gourd, moong dal, fennel, coriander water).',
        hi: 'लौकी, मूँग दाल, सौंफ और धनिया पानी जैसे शीतल व सौम्य पदार्थ चुनें।',
      },
    ],
    pathyaFoods: [
      {
        foodId: 'bottle-gourd',
        note: {
          en: 'Cooling, soft, water-rich gourd that soothes gastric burning.',
          hi: 'शीतल और नरम लौकी पेट की जलन को शांत करती है।',
        },
      },
      {
        foodId: 'coriander',
        note: {
          en: 'Soaked coriander seed infusion cools Pitta gently.',
          hi: 'धनिया बीज का भीगा जल पित्त को सौम्यता से शांत करता है।',
        },
      },
      {
        foodId: 'fennel',
        note: {
          en: 'Calms sour belching and spasms after meals.',
          hi: 'भोजन के बाद खट्टी डकार और ऐंठन कम करती है।',
        },
      },
      {
        foodId: 'moong-dal',
        note: {
          en: 'Mildly seasoned moong dal digests swiftly without lingering acid burden.',
          hi: 'हल्की मसालेदार मूँग दाल जल्दी पचती है और अम्ल नहीं बढ़ाती।',
        },
      },
      {
        foodId: 'banana',
        note: {
          en: 'Low-acid, cooling ripe banana comforts sensitive stomachs.',
          hi: 'कम अम्लीय पका केला आमाशय को सुकून देता है।',
        },
      },
      {
        foodId: 'pomegranate',
        note: {
          en: 'Sweet ruby arils offer gentle astringent cooling.',
          hi: 'मीठे अनार के दाने शीतल और पित्त-शामक हैं।',
        },
      },
    ],
    apathyaFoods: [
      {
        foodId: 'refined-snacks',
        note: {
          en: 'Greasy Vidahi fried pastries delay stomach emptying and ignite reflux.',
          hi: 'तले और मसालेदार समोसे-पकौड़े पेट में देर तक रुककर तीव्र जलन पैदा करते हैं।',
        },
      },
      {
        foodId: 'pickles',
        note: {
          en: 'Intense salt, sour mango/vinegar, and chili trigger immediate heartburn.',
          hi: 'अचार का नमक, खटास और मिर्च तुरंत अम्लता भड़काते हैं।',
        },
      },
      {
        foodId: 'ginger',
        note: {
          en: 'Heating gingerols irritate an already inflamed esophageal lining.',
          hi: 'उष्ण व तीखा अदरक सक्रिय रिफ्लक्स में जलन बढ़ा सकता है।',
        },
      },
      {
        foodId: 'black-pepper',
        note: {
          en: 'Sharp Tikshna quality provokes burning in active Amlapitta.',
          hi: 'तीक्ष्ण होने के कारण सक्रिय अम्लपित्त में हानिकारक।',
        },
      },
      {
        foodId: 'curd',
        note: {
          en: 'Sour/Amla-vipaka curd aggravates reflux, particularly in the evening.',
          hi: 'खट्टा दही विशेषतः शाम को एसिड रिफ्लक्स बढ़ाता है।',
        },
      },
    ],
    contextDependentFoods: [
      {
        foodId: 'amla',
        note: {
          en: 'Shita Virya calms Pitta, yet sour raw juice on an empty stomach can sting—take dried/cooked or alongside meals.',
          hi: 'शीत वीर्य होने पर भी खाली पेट खट्टा कच्चा रस चुभ सकता है; भोजन के साथ या सूखा चूर्ण लें।',
        },
      },
      {
        foodId: 'buttermilk',
        note: {
          en: 'Fresh, non-sour, very dilute coriander buttermilk at lunch is fine; sour fermented chaas triggers burning.',
          hi: 'ताज़ी और बिना खटास वाली पतली छाछ ही लें; खट्टी छाछ जलन करेगी।',
        },
      },
      {
        foodId: 'ghee',
        note: {
          en: '1/2 tsp cooling ghee in plain khichdi soothes, while heavy greasy curries worsen reflux.',
          hi: 'सादी खिचड़ी में आधा चम्मच घी शांत करता है, पर अधिक तेल-घी रिफ्लक्स बढ़ाता है।',
        },
      },
    ],
    ayurvedicPerspective: {
      summary: {
        en: 'Closely parallel to Amlapitta descriptions—where aggravated Pitta turns overly sour (Amla) and hot (Vidagdha) from irregular meals, suppressed hunger, spicy/fermented foods, and stress. Cooling (Shita), mildly sweet-bitter (Madhura-Tikta), and non-irritating foods restore harmony.',
        hi: 'यह शास्त्रीय अम्लपित्त की अवधारणा से गहराई से जुड़ता है, जहाँ अनियमित भोजन, तीखे-खट्टे पदार्थों और तनाव से पित्त विदग्ध होकर ऊपर उठता है। शीतल, मधुर-तिक्त और सौम्य आहार इसे शांत करता है।',
      },
      classicalDisclaimer: {
        en: 'Red-flag symptoms like difficulty swallowing, unintended weight loss, or persistent chest pain require immediate medical evaluation.',
        hi: 'निगलने में कठिनाई, वजन घटना या सीने में लगातार दर्द होने पर तुरंत डॉक्टर को दिखाएँ।',
      },
      keyQualitiesFavoured: [
        { en: 'Shita (Cooling), Madhura-Kashaya (Gentle sweet-astringent), Laghu', hi: 'शीत, मधुर-कषाय एवं लघु गुण' },
      ],
      keyQualitiesAvoided: [
        { en: 'Vidahi (Burning/spicy), Ati-Amla (Very sour), Guru-oily', hi: 'विदाही (तीखा), अति-अम्ल (खट्टा) और भारी तले पदार्थ' },
      ],
    },
    modernNutritionPerspective: {
      summary: {
        en: 'Reduces triggers that relax the lower esophageal sphincter (high fat, peppermint, chocolate, caffeine, alcohol) or irritate mucosa (chili, citrus/vinegar), while keeping portions moderate.',
        hi: 'अधिक वसा, तीखी मिर्च, खटास, कैफीन और बड़े भोजन जैसे ट्रिगर्स को कम करने पर केंद्रित है।',
      },
      keyDietaryTargets: [
        { en: 'Avoid lying down within 2.5–3 hours of eating', hi: 'खाने के 2.5–3 घंटे तक न लेटें' },
        { en: 'Keep evening meals light, low-fat, and gently seasoned', hi: 'रात का भोजन हल्का, कम चिकना और कम मसालेदार रखें' },
      ],
    },
    lifestyleConsiderations: [
      { en: 'Sleep on your left side or slightly elevate the head of the bed if nocturnal reflux occurs.', hi: 'रात्रि रिफ्लक्स में बाईं करवट सोएँ या सिरहाना थोड़ा ऊँचा रखें।' },
      { en: 'Avoid tight waistbands after meals and manage rushing/stress at mealtime.', hi: 'भोजन के बाद तंग कपड़े न पहनें और शांत मन से खाएँ।' },
    ],
    referenceIds: ['ref-charaka', 'ref-bhavaprakasha', 'ref-icmr-nin'],
    featuredFoodId: 'fennel',
  },
  {
    slug: 'iron-deficiency-anaemia',
    name: { en: 'Iron-deficiency Anaemia', hi: 'आयरन की कमी से रक्ताल्पता (एनीमिया)' },
    ayurvedicLensTerm: {
      en: 'Conceptual Lens: Pandu Roga & Rakta-poshana',
      hi: 'आयुर्वेदिक दृष्टिकोण: पांडु रोग एवं रक्त-पोषण',
    },
    category: 'hematological',
    categoryLabel: { en: 'Hematological', hi: 'रक्त संबंधी' },
    tagline: {
      en: 'Enhancing iron uptake with Vitamin C synergy, sprouted grains, sesame, and strong Agni rather than raw iron alone.',
      hi: 'केवल आयरन लेने के बजाय विटामिन सी, अंकुरित अनाज, तिल और प्रबल पाचन अग्नि द्वारा अवशोषण बढ़ाना।',
    },
    introduction: {
      en: 'Iron-deficiency anaemia reduces hemoglobin capacity, leading to fatigue, pallor, breathlessness, and poor focus. In largely plant-based Indian diets, HOW iron is paired—boosting Vitamin C and lowering tea/coffee tannins near meals—matters as much as raw iron intake.',
      hi: 'आयरन की कमी से हीमोग्लोबिन घटता है, जिससे थकान, पीलापन और कमज़ोरी आती है। भारतीय शाकाहारी आहार में आयरन के साथ विटामिन सी का मेल और भोजन के आसपास चाय-कॉफी से दूरी अवशोषण में निर्णायक भूमिका निभाते हैं।',
    },
    generalDietaryConsiderations: [
      {
        en: 'Always pair plant iron sources (lentils, ragi, sesame, greens) with Vitamin C (amla, lemon juice, guava) in the same meal.',
        hi: 'दाल, रागी, तिल या साग के साथ उसी थाली में आँवला या नींबू (विटामिन सी) अवश्य लें।',
      },
      {
        en: 'Separate tea and coffee by at least 60–90 minutes from iron-rich meals, as tannins block non-heme iron absorption.',
        hi: 'भोजन के 60–90 मिनट आगे-पीछे चाय या कॉफी न पिएँ क्योंकि टैनिन आयरन अवशोषण रोकते हैं।',
      },
      {
        en: 'Soak, sprout, or ferment grains and pulses to break down phytates and ease Agni.',
        hi: 'अनाज व दालों को भिगोकर या अंकुरित करके पकाएँ ताकि फाइटेट कम हों और पाचन सहज रहे।',
      },
    ],
    pathyaFoods: [
      {
        foodId: 'amla',
        note: {
          en: 'Concentrated Vitamin C supercharges non-heme iron absorption.',
          hi: 'प्रचुर विटामिन सी वनस्पति आयरन के अवशोषण को कई गुना बढ़ाता है।',
        },
      },
      {
        foodId: 'pomegranate',
        note: {
          en: 'Classical Rakta-building fruit supplying Vitamin C and polyphenols.',
          hi: 'रक्त-पोषण और विटामिन सी प्रदान करने वाला श्रेष्ठ फल।',
        },
      },
      {
        foodId: 'black-sesame',
        note: {
          en: 'Rich in plant iron and copper for hemoglobin synthesis.',
          hi: 'आयरन और कॉपर से भरपूर बीज जो हीमोग्लोबिन निर्माण में सहायक हैं।',
        },
      },
      {
        foodId: 'ragi',
        note: {
          en: 'Sprouted/fermented ragi delivers iron alongside calcium.',
          hi: 'अंकुरित या किण्वित रागी आयरन और खनिजों का उत्तम स्रोत है।',
        },
      },
      {
        foodId: 'moong-dal',
        note: {
          en: 'Gentle protein and folate supporting red blood cell formation.',
          hi: 'प्रोटीन और फोलेट का सुपाच्य स्रोत।',
        },
      },
      {
        foodId: 'dates',
        note: {
          en: 'Soaked dates nourish depleted energy and supply copper and trace iron.',
          hi: 'भीगे खजूर थकान कम करने में ऊर्जा, कॉपर और सूक्ष्म आयरन देते हैं।',
        },
      },
    ],
    apathyaFoods: [
      {
        foodId: 'refined-snacks',
        note: {
          en: 'Empty calories displace nutrient-dense whole foods and dull Agni.',
          hi: 'पोषण-विहीन मैदा और तले पदार्थ अग्नि को मंद करते हैं।',
        },
      },
    ],
    contextDependentFoods: [
      {
        foodId: 'spinach',
        note: {
          en: 'Offers folate and iron, though oxalates reduce iron uptake—cook lightly with lemon rather than relying on spinach as a magic bullet.',
          hi: 'ऑक्सालेट के कारण अकेला पालक पर्याप्त नहीं; नींबू और दाल-तिल के साथ पकाकर लें।',
        },
      },
      {
        foodId: 'jaggery',
        note: {
          en: 'Traditional pairing with sesame/chana adds trace iron, but safe daily amounts yield small iron—combine with richer sources and medical supplements if prescribed.',
          hi: 'तिल-चने के साथ पारंपरिक सहायक है, पर केवल गुड़ से एनीमिया ठीक नहीं होता।',
        },
      },
    ],
    ayurvedicPerspective: {
      summary: {
        en: 'Classical texts describe pallor and weakness under Pandu Roga—emphasizing not just blood-building foods (Rakta-vardhana) like pomegranate, raisins, dates, and amla, but also strengthening Agni with cumin and ginger so nutrients actually assimilate into Rasa and Rakta Dhatu.',
        hi: 'आयुर्वेद में रक्ताल्पता के लक्षणों को पांडु रोग के अंतर्गत देखा गया है—जहाँ अनार, खजूर, आँवला के साथ-साथ जठराग्नि को ठीक रखने पर बल दिया जाता है ताकि रस से रक्त धातु का निर्माण भली-भाँति हो।',
      },
      classicalDisclaimer: {
        en: 'Moderate to severe iron-deficiency anaemia requires blood tests (hemoglobin, ferritin) and physician-guided iron supplementation; diet alone may be insufficient.',
        hi: 'मध्यम या गंभीर एनीमिया में रक्त जांच (हीमोग्लोबिन, फेरिटिन) और डॉक्टर द्वारा दी गई आयरन चिकित्सा आवश्यक होती है।',
      },
      keyQualitiesFavoured: [
        { en: 'Laghu-Snigdha (Lightly nourishing), Rakta-prasadan, Agni-supportive', hi: 'लघु-स्निग्ध, रक्त-प्रसादन एवं अग्नि-सहायक आहार' },
      ],
      keyQualitiesAvoided: [
        { en: 'Excess tea/coffee with meals, heavy junk snacks, clay/chalk cravings', hi: 'भोजन संग चाय-कॉफी, पोषणहीन स्नैक्स और अस्वास्थ्यकर आदतें' },
      ],
    },
    modernNutritionPerspective: {
      summary: {
        en: 'Focuses on iron bioavailability: pairing non-heme iron with ascorbic acid (Vitamin C), addressing folate/B12 co-deficiencies, avoiding calcium/tannin blockers at iron meals, and checking ferritin clinically.',
        hi: 'आयरन की जैव-उपलब्धता बढ़ाने पर केंद्रित है: विटामिन सी के साथ मेल, फोलेट/B12 की पूर्ति और भोजन के पास चाय-कॉफी या कैल्शियम अवरोध से बचाव।',
      },
      keyDietaryTargets: [
        { en: 'Add lemon/amla to dal & greens; keep tea/coffee away from meals', hi: 'दाल-साग में नींबू/आँवला मिलाएँ; चाय-कॉफी को भोजन से दूर रखें' },
      ],
    },
    lifestyleConsiderations: [
      { en: 'Use cast-iron cookware occasionally for mildly acidic cooked dishes (like tomato/amla/tamarind sambhar) where appropriate.', hi: 'संतुलित रूप से लोहे की कड़ाही में पकी सब्ज़ियाँ शामिल की जा सकती हैं।' },
      { en: 'Prioritize rest and gentle restorative pacing while hemoglobin recovers.', hi: 'हीमोग्लोबिन सुधरने तक पर्याप्त विश्राम का ध्यान रखें।' },
    ],
    referenceIds: ['ref-charaka', 'ref-icmr-nin', 'ref-who-nutrition'],
    featuredFoodId: 'amla',
  },
];

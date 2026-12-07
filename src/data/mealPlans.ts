import type { SampleMealPlan } from '../types/ayurveda';

export const sampleMealPlansData: SampleMealPlan[] = [
  {
    conditionSlug: 'type-2-diabetes',
    editorialNote: {
      en: 'Focuses on intact whole grains (barley), bitter-astringent vegetables, soaked fenugreek, and steady protein-fiber pairing.',
      hi: 'साबुत अनाज (जौ), तिक्त-कषाय सब्ज़ियों, भीगी मेथी और संतुलित प्रोटीन-फाइबर मेल पर आधारित।',
    },
    hydrationTip: {
      en: 'Start morning with soaked fenugreek seed water (3–5g soaked overnight) and sip warm plain water between meals.',
      hi: 'सुबह रात भर भीगे मेथी दाने (3–5 ग्राम) का पानी लें और भोजन के बीच गुनगुना सादा पानी पिएँ।',
    },
    foodsMinimized: [
      { en: 'Refined flour snacks, sugar/jaggery sweets, fruit juices, late heavy dinners', hi: 'मैदा नाश्ते, चीनी/गुड़ की मिठाइयाँ, फलों के जूस, देर रात भारी भोजन' },
    ],
    meals: [
      {
        slot: 'breakfast',
        slotLabel: { en: 'Morning / Breakfast', hi: 'प्रातःकाल / नाश्ता' },
        title: { en: 'Moong Dal Chilla with Bitter-Herb Chutney & 5 Soaked Almonds', hi: 'मूँग दाल चीला, धनिया-आँवला चटनी व 5 भीगे बादाम' },
        components: [
          { en: '2 thin green moong dal & grated bottle-gourd chillas seasoned with turmeric and cumin', hi: 'हल्दी-जीरे से बना हरी मूँग और कद्दूकस लौकी का 2 पतला चीला' },
          { en: '1 tbsp fresh coriander-amla chutney (unsweetened)', hi: '1 बड़ा चम्मच ताज़ा धनिया-आँवला चटनी (बिना चीनी)' },
          { en: '5 overnight-soaked & peeled almonds', hi: '5 रात भर भीगे व छिले बादाम' },
        ],
        ayurvedicRationale: {
          en: 'Laghu plant protein + Tikta-Kashaya tones kindle Agni without provoking Kapha heaviness.',
          hi: 'लघु प्रोटीन और तिक्त-कषाय स्वाद कफ बढ़ाए बिना अग्नि को सक्रिय रखते हैं।',
        },
        modernRationale: {
          en: 'High protein and soluble fiber produce a flat morning glycemic curve.',
          hi: 'प्रोटीन और फाइबर सुबह ब्लड शुगर को स्थिर रखते हैं।',
        },
      },
      {
        slot: 'lunch',
        slotLabel: { en: 'Midday / Lunch', hi: 'मध्याह्न / दोपहर का भोजन' },
        title: { en: 'Barley-Wheat Roti, Sautéed Bitter Gourd, Moong Soup & Thin Takra', hi: 'जौ-गेहूँ रोटी, करेला सब्ज़ी, मूँग दाल व पतली छाछ' },
        components: [
          { en: '1–2 multigrain rotis (50% barley flour + 50% whole wheat)', hi: '1–2 जौ-गेहूँ मिश्रित रोटी (50% जौ)' },
          { en: 'Lightly sautéed karela (bitter gourd) with cumin and turmeric', hi: 'जीरा-हल्दी में हल्की पकी करेला सब्ज़ी' },
          { en: '1 bowl green moong dal + cucumber-tomato kachumber with lemon', hi: '1 कटोरी हरी मूँग दाल + नींबू युक्त सलाद' },
          { en: '1 small glass thin roasted-jeera buttermilk (no sugar)', hi: '1 छोटा गिलास भुना जीरा पतली छाछ' },
        ],
        ayurvedicRationale: {
          en: 'Midday when Pitta/Agni peaks is the optimal window for the primary grain meal paired with Yava and Takra.',
          hi: 'दोपहर में प्रबल अग्नि के समय यव (जौ) और तक्र का सेवन सर्वोत्तम रहता है।',
        },
        modernRationale: {
          en: 'Barley beta-glucan plus vegetable pre-load blunts post-lunch glucose surge.',
          hi: 'जौ का बीटा-ग्लूकन और सलाद दोपहर के बाद शुगर उछाल को रोकते हैं।',
        },
      },
      {
        slot: 'dinner',
        slotLabel: { en: 'Evening / Dinner (Light & Early)', hi: 'रात्रि भोजन (हल्का व समय पर)' },
        title: { en: 'Warm Barley–Moong Khichdi with Bottle Gourd & Steamed Greens', hi: 'लौकी युक्त हल्की जौ-मूँग खिचड़ी और भाप पका साग' },
        components: [
          { en: 'Warm cracked-barley and yellow moong khichdi with ginger & turmeric', hi: 'अदरक-हल्दी के साथ दलिया-जौ व मूँग की पतली खिचड़ी' },
          { en: '1 bowl lightly steamed spinach/methi greens with 1/2 tsp sesame', hi: '1 कटोरी हल्का पका पालक/मेथी साग' },
        ],
        ayurvedicRationale: {
          en: 'Early, Laghu dinner prevents overnight Ama accumulation and morning fasting heaviness.',
          hi: 'हल्का और जल्दी लिया गया रात्रि भोजन रात में आम संचय रोकता है।',
        },
        modernRationale: {
          en: 'Lower evening carbohydrate load supports overnight insulin sensitivity.',
          hi: 'शाम को कम कार्बोहाइड्रेट भार रात्रि इंसुलिन संवेदनशीलता में मदद करता है।',
        },
      },
    ],
  },
  {
    conditionSlug: 'hypertension',
    editorialNote: {
      en: 'Designed around low sodium, herb-forward flavor, high potassium gourds/fruits, and calm unhurried meals.',
      hi: 'कम नमक, ताज़ी जड़ी-बूटियों के स्वाद, उच्च पोटैशियम सब्ज़ियों-फलों और शांत भोजन पर आधारित।',
    },
    hydrationTip: {
      en: 'Sip infused coriander-fennel water at room temperature; skip salted lime sodas and packaged soups.',
      hi: 'सामान्य तापमान पर धनिया-सौंफ जल लें; नमकीन सोडा और पैकेट सूप से बचें।',
    },
    foodsMinimized: [
      { en: 'Salted pickles, papad, packaged namkeen, table salt sprinklers, deep-fried snacks', hi: 'नमक वाले अचार, पापड़, पैकेट नमकीन, ऊपरी नमक, तले नाश्ते' },
    ],
    meals: [
      {
        slot: 'breakfast',
        slotLabel: { en: 'Morning / Breakfast', hi: 'प्रातःकाल / नाश्ता' },
        title: { en: 'Vegetable Oats/Barley Upma with Pomegranate & Soaked Almonds', hi: 'सब्ज़ी जौ-ओट्स उपमा, अनार व भीगे बादाम' },
        components: [
          { en: 'Warm barley/oats upma cooked with bottle gourd, carrots, curry leaves & lemon (very low salt)', hi: 'लौकी, गाजर, करी पत्ता व नींबू के साथ कम नमक वाला उपमा' },
          { en: '1/2 bowl fresh pomegranate arils + 5 soaked peeled almonds', hi: 'आधी कटोरी ताज़ा अनार + 5 भीगे बादाम' },
        ],
        ayurvedicRationale: {
          en: 'Rakta-prasadan pomegranate and cooling vegetables soothe vascular heat without excess Lavana.',
          hi: 'रक्त-प्रसादन अनार और शीतल सब्ज़ियाँ बिना अतिरिक्त नमक के संतुलन बनाती हैं।',
        },
        modernRationale: {
          en: 'Delivers potassium, magnesium, polyphenols, and soluble fiber with minimal sodium.',
          hi: 'न्यूनतम सोडियम के साथ पोटैशियम, मैग्नीशियम और पॉलीफेनॉल मिलते हैं।',
        },
      },
      {
        slot: 'lunch',
        slotLabel: { en: 'Midday / Lunch', hi: 'मध्याह्न / दोपहर का भोजन' },
        title: { en: 'Phulka Rotis, Lauki-Chana Dal, Steamed Spinach & Unsalted Mint Chaas', hi: 'फुल्का रोटी, लौकी-दाल, पका पालक व बिना नमक की पुदीना छाछ' },
        components: [
          { en: '2 whole-wheat + barley phulkas (unsalted dough)', hi: '2 बिना नमक वाले आटे की रोटी' },
          { en: 'Bottle gourd (lauki) & moong dal tempered with cumin, coriander & fresh herbs', hi: 'जीरा-धनिया तड़के वाली लौकी व मूँग दाल' },
          { en: 'Lightly cooked spinach with garlic/cumin + 1 glass mint-jeera buttermilk (no added salt)', hi: 'हल्का पका पालक + बिना नमक की पुदीना-जीरा छाछ' },
        ],
        ayurvedicRationale: {
          en: 'Fresh herbs substitute for Ati-Lavana (excess salt) while keeping Vata-Pitta grounded.',
          hi: 'ताज़ी जड़ी-बूटियाँ अतिरिक्त नमक की आवश्यकता कम कर वात-पित्त शांत करती हैं।',
        },
        modernRationale: {
          en: 'DASH-aligned high-potassium, low-sodium plant-forward plate.',
          hi: 'DASH दिशानिर्देशों के अनुरूप उच्च पोटैशियम व कम सोडियम थाली।',
        },
      },
      {
        slot: 'dinner',
        slotLabel: { en: 'Evening / Dinner', hi: 'रात्रि भोजन' },
        title: { en: 'Light Bottle Gourd Soup & Soft Moong Khichdi', hi: 'लौकी का सूप व हल्की मूँग खिचड़ी' },
        components: [
          { en: 'Warm bottle gourd & coriander soup seasoned with lemon zest and cumin', hi: 'नींबू और जीरे से सुगंधित लौकी-धनिया सूप' },
          { en: 'Small bowl soft moong-rice khichdi with 1/2 tsp ghee', hi: 'आधा चम्मच घी के साथ छोटी कटोरी मूँग खिचड़ी' },
        ],
        ayurvedicRationale: {
          en: 'Calms evening Vata tension and avoids heavy salt-induced water retention overnight.',
          hi: 'शाम के वात तनाव को शांत कर रात में जल-प्रतिधारण से बचाता है।',
        },
        modernRationale: {
          en: 'Gentle, low-sodium evening meal supporting restful sleep and morning BP.',
          hi: 'कम सोडियम वाला हल्का रात्रि भोजन आरामदायक नींद में सहायक है।',
        },
      },
    ],
  },
  {
    conditionSlug: 'dyslipidemia',
    editorialNote: {
      en: 'Emphasizes Lekhana grains (barley), ground flaxseed, skimmed buttermilk, and strict restraint on saturated/frying fats and free sugars.',
      hi: 'लेखन अनाज (जौ), पिसी अलसी, मलाई-रहित छाछ तथा तली वसा व शर्करा के नियंत्रण पर आधारित।',
    },
    hydrationTip: {
      en: 'Warm water infused with a pinch of dry ginger or cinnamon stick in the morning (if reflux is absent).',
      hi: 'सुबह सोंठ या दालचीनी के टुकड़े वाला गुनगुना पानी (यदि एसिडिटी न हो)।',
    },
    foodsMinimized: [
      { en: 'Deep-fried snacks, butter/excess ghee, full-fat curd, sweets, jaggery desserts', hi: 'तले नाश्ते, मक्खन/अधिक घी, फुल-फैट दही, मिठाइयाँ' },
    ],
    meals: [
      {
        slot: 'breakfast',
        slotLabel: { en: 'Morning / Breakfast', hi: 'प्रातःकाल / नाश्ता' },
        title: { en: 'Barley Porridge with Ground Flaxseed, Cinnamon & Soaked Almonds', hi: 'जौ का दलिया, पिसी अलसी, दालचीनी व भीगे बादाम' },
        components: [
          { en: 'Warm water-cooked cracked barley porridge topped with 1 tbsp ground roasted flaxseed & pinch of cinnamon', hi: 'पानी में पका जौ का दलिया + 1 बड़ा चम्मच पिसी अलसी व चुटकी भर दालचीनी' },
          { en: '6 soaked & peeled almonds + 1 fresh amla', hi: '6 भीगे बादाम + 1 ताज़ा आँवला' },
        ],
        ayurvedicRationale: {
          en: 'Laghu-Ruksha barley and Ushna cinnamon clear Kapha-Meda sluggishness early in the day.',
          hi: 'लघु-रूक्ष जौ और उष्ण दालचीनी सुबह से कफ-मेद भारीपन को कम करते हैं।',
        },
        modernRationale: {
          en: 'Delivers viscous beta-glucan + ALA omega-3 + MUFA to support healthy LDL clearance.',
          hi: 'बीटा-ग्लूकन, ओमेगा-3 और मोनोअनसैचुरेटेड वसा एलडीएल संतुलन में मदद करते हैं।',
        },
      },
      {
        slot: 'lunch',
        slotLabel: { en: 'Midday / Lunch', hi: 'मध्याह्न / दोपहर का भोजन' },
        title: { en: 'Barley-Millet Roti, Bitter Gourd Sabzi, Green Moong & Skimmed Takra', hi: 'जौ-रागी रोटी, करेला सब्ज़ी, हरी मूँग व पतली छाछ' },
        components: [
          { en: '2 barley-ragi rotis (dry, without ghee spread)', hi: '2 सूखी जौ-रागी रोटी (बिना घी लगाए)' },
          { en: 'Minimal-oil sautéed bitter gourd or lauki with turmeric & black pepper', hi: 'हल्दी-काली मिर्च के साथ कम तेल में पकी करेला या लौकी' },
          { en: '1 bowl green moong dal + fat-skimmed spiced buttermilk', hi: '1 कटोरी हरी मूँग दाल + मक्खन निकली मसालेदार छाछ' },
        ],
        ayurvedicRationale: {
          en: 'Fat-skimmed Takra aids fat digestion without adding Guru saturated milk fat.',
          hi: 'मलाई-रहित तक्र बिना भारी वसा जोड़े पाचन को सहारा देता है।',
        },
        modernRationale: {
          en: 'Zero trans-fat, very low saturated fat, and high soluble fiber.',
          hi: 'न्यूनतम संतृप्त वसा और उच्च घुलनशील फाइबर से भरपूर भोजन।',
        },
      },
      {
        slot: 'dinner',
        slotLabel: { en: 'Evening / Dinner', hi: 'रात्रि भोजन' },
        title: { en: 'Light Vegetable & Moong Dal Soup with Steamed Greens', hi: 'हल्का सब्ज़ी-मूँग दाल सूप और पका साग' },
        components: [
          { en: 'Clear spiced green moong and vegetable soup (ginger, cumin, coriander)', hi: 'अदरक-जीरा-धनिया युक्त हरी मूँग और सब्ज़ियों का गर्म सूप' },
          { en: '1 bowl lightly sautéed fenugreek leaves (methi)', hi: '1 कटोरी हल्की पकी मेथी की भाजी' },
        ],
        ayurvedicRationale: {
          en: 'Keeping dinner light and free of heavy oils respects lower evening Agni.',
          hi: 'रात्रि में तेल-रहित हल्का भोजन शाम की मंद अग्नि के अनुकूल है।',
        },
        modernRationale: {
          en: 'Avoids late-evening triglyceride spikes.',
          hi: 'रात में ट्राइग्लिसराइड्स बढ़ने से रोकता है।',
        },
      },
    ],
  },
  {
    conditionSlug: 'pcos',
    editorialNote: {
      en: 'Steadies morning insulin, minimizes cold/heavy dairy & sugars, and uses warming seeds and spices.',
      hi: 'इंसुलिन को स्थिर रखने, ठंडे-भारी डेयरी व चीनी को घटाने तथा बीज व उष्ण मसालों के उपयोग पर आधारित।',
    },
    hydrationTip: {
      en: 'Warm cinnamon-fennel herbal infusion mid-morning; avoid sweetened cold coffees or juices.',
      hi: 'सुबह के मध्य गुनगुना दालचीनी-सौंफ पेय लें; मीठी कोल्ड कॉफी व जूस से बचें।',
    },
    foodsMinimized: [
      { en: 'White flour bakery items, sweetened tea, night curd, deep-fried snacks', hi: 'मैदा बेकरी, मीठी चाय, रात में दही, तले स्नैक्स' },
    ],
    meals: [
      {
        slot: 'breakfast',
        slotLabel: { en: 'Morning / Breakfast', hi: 'प्रातःकाल / नाश्ता' },
        title: { en: 'Besan-Moong & Methi Chilla with Ground Flax & Soaked Almonds', hi: 'मेथी-मूँग चीला, अलसी व भीगे बादाम' },
        components: [
          { en: '2 savory green moong & chopped methi leaf chillas with turmeric', hi: 'ताज़ी मेथी व हल्दी युक्त 2 मूँग दाल चीला' },
          { en: '1 tbsp ground roasted flaxseed mixed into mint chutney + 6 soaked almonds', hi: 'पुदीना चटनी में 1 चम्मच पिसी अलसी + 6 भीगे बादाम' },
        ],
        ayurvedicRationale: {
          en: 'Warm, protein-rich start counters Kapha sluggishness and grounds morning Vata.',
          hi: 'गर्म और प्रोटीन-युक्त नाश्ता कफ सुस्ती दूर कर वात को संतुलित रखता है।',
        },
        modernRationale: {
          en: 'Low-glycemic protein + ALA/lignans support steady insulin and androgen balance.',
          hi: 'कम ग्लाइसेमिक प्रोटीन और लिग्नांस इंसुलिन व हार्मोन संतुलन में सहायक हैं।',
        },
      },
      {
        slot: 'lunch',
        slotLabel: { en: 'Midday / Lunch', hi: 'मध्याह्न / दोपहर का भोजन' },
        title: { en: 'Barley-Wheat Roti, Bitter/Bottle Gourd Sabzi, Dal & Thin Chaas', hi: 'जौ-गेहूँ रोटी, सब्ज़ी, दाल व पतली छाछ' },
        components: [
          { en: '1–2 barley-wheat rotis with 1 tbsp roasted sesame-coriander dry chutney', hi: '1–2 जौ-गेहूँ रोटी + तिल-धनिया सूखी चटनी' },
          { en: 'Seasonal gourd or bitter gourd sabzi + 1 bowl dal', hi: 'लौकी या करेला सब्ज़ी + 1 कटोरी दाल' },
          { en: '1 small glass thin cumin buttermilk (lunchtime only)', hi: '1 छोटा गिलास पतली जीरा छाछ' },
        ],
        ayurvedicRationale: {
          en: 'Replaces heavy Abhishyandi curd with light Takra and fiber-dense grains.',
          hi: 'भारी दही के बजाय हल्की छाछ और रेशेदार अनाज स्रोतों को स्वच्छ रखते हैं।',
        },
        modernRationale: {
          en: 'Balanced complex carbs, fiber, and micronutrients prevent afternoon energy crashes.',
          hi: 'दोपहर के बाद थकान व मीठे की तलब को रोकता है।',
        },
      },
      {
        slot: 'dinner',
        slotLabel: { en: 'Evening / Dinner', hi: 'रात्रि भोजन' },
        title: { en: 'Warm Vegetable & Moong Khichdi or Dal Bowl with Cooked Spinach', hi: 'सब्ज़ी-मूँग खिचड़ी या दाल के साथ पका पालक' },
        components: [
          { en: 'Light green moong & vegetable bowl seasoned with ginger, cumin & turmeric', hi: 'अदरक-जीरा-हल्दी वाली हरी मूँग और सब्ज़ियाँ' },
          { en: 'Steamed spinach & fennel tea after dinner', hi: 'हल्का पका पालक व भोजन के बाद सादी सौंफ' },
        ],
        ayurvedicRationale: {
          en: 'Warm, light evening food supports Apana Vayu rhythm and restorative sleep.',
          hi: 'हल्का गर्म रात्रि भोजन अपान वायु और अच्छी नींद में सहायक है।',
        },
        modernRationale: {
          en: 'Reduces nocturnal glucose variability.',
          hi: 'रात के समय ग्लूकोज़ उतार-चढ़ाव को कम करता है।',
        },
      },
    ],
  },
  {
    conditionSlug: 'hypothyroidism',
    editorialNote: {
      en: 'Protects morning medication timing, prioritizes warm cooked Agni-friendly meals, and ensures brassicas/spinach are well cooked.',
      hi: 'सुबह की दवा के समय की सुरक्षा, गर्म व पके अग्नि-सहायक भोजन और साग को भली-भाँति पकाने पर केंद्रित।',
    },
    hydrationTip: {
      en: 'Take prescribed thyroid tablet with plain water ONLY; wait 60 min before breakfast. Sip coriander seed or ginger water mid-morning.',
      hi: 'दवा केवल सादे पानी से लें और 60 मिनट बाद ही नाश्ता करें। दिन में धनिया या अदरक का गुनगुना जल पिएँ।',
    },
    foodsMinimized: [
      { en: 'Raw daily cruciferous/spinach smoothies, iced drinks, heavy night curd, fried snacks', hi: 'कच्चे साग-गोभी के स्मूदी, ठंडे पेय, रात का दही, तले नाश्ते' },
    ],
    meals: [
      {
        slot: 'breakfast',
        slotLabel: { en: 'Breakfast (60 min after medicine)', hi: 'नाश्ता (दवा के 60 मिनट बाद)' },
        title: { en: 'Warm Moong Dal & Ginger Vegetable Poha/Dalia with Sesame', hi: 'अदरक-सब्ज़ी युक्त गर्म मूँग दलिया व भुने तिल' },
        components: [
          { en: 'Savory warm porridge of broken wheat/barley & yellow moong with ginger, cumin & black pepper', hi: 'अदरक, जीरा व काली मिर्च से बना गर्म मूँग-दलिया' },
          { en: '1 tbsp lightly roasted sesame seeds + 5 soaked almonds', hi: '1 बड़ा चम्मच भुने तिल + 5 भीगे बादाम' },
        ],
        ayurvedicRationale: {
          en: 'Ushna spices kindle Mandagni gently while Snigdha sesame counters Vata dryness.',
          hi: 'उष्ण मसाले मंदाग्नि को जगाते हैं और तिल वात रूक्षता कम करता है।',
        },
        modernRationale: {
          en: 'Supplies zinc, copper, selenium, protein, and fiber separated cleanly from medication.',
          hi: 'दवा से उचित अंतराल पर जिंक, कॉपर, सेलेनियम और प्रोटीन प्रदान करता है।',
        },
      },
      {
        slot: 'lunch',
        slotLabel: { en: 'Midday / Lunch', hi: 'मध्याह्न / दोपहर का भोजन' },
        title: { en: 'Ragi/Wheat Roti, Well-Cooked Methi-Spinach, Moong Dal & Ginger Chaas', hi: 'रागी-गेहूँ रोटी, पकी मेथी-पालक, मूँग दाल व अदरक छाछ' },
        components: [
          { en: '2 rotis (rotate ragi, barley & whole wheat across the week)', hi: '2 रोटी (रागी, जौ और गेहूँ को बदल-बदल कर लें)' },
          { en: 'Thoroughly cooked methi or spinach sabzi with garlic/ginger', hi: 'अदरक-लहसुन के साथ अच्छी तरह पकी मेथी या पालक सब्ज़ी' },
          { en: '1 bowl moong dal + small glass warm-spiced buttermilk', hi: '1 कटोरी मूँग दाल + हल्की मसालेदार छाछ' },
        ],
        ayurvedicRationale: {
          en: 'Warm cooked textures prevent Kapha stagnation and ease slow bowels.',
          hi: 'गर्म व पका भोजन कफ जड़ता रोककर कब्ज में राहत देता है।',
        },
        modernRationale: {
          en: 'Cooking deactivates goitrogenic enzymes while retaining iron and B-vitamins.',
          hi: 'पकाने से गॉयट्रोजनिक प्रभाव घटता है और आवश्यक खनिज मिलते हैं।',
        },
      },
      {
        slot: 'dinner',
        slotLabel: { en: 'Evening / Dinner', hi: 'रात्रि भोजन' },
        title: { en: 'Warm Moong–Lauki Khichdi with Roasted Cumin & Coriander', hi: 'भुने जीरे-धनिया वाली गर्म मूँग-लौकी खिचड़ी' },
        components: [
          { en: 'Freshly cooked soft moong-rice-lauki khichdi with ginger and 1/2 tsp ghee', hi: 'अदरक व आधे चम्मच घी के साथ मूँग-लौकी की खिचड़ी' },
          { en: 'Warm coriander-ginger herbal infusion before bed', hi: 'सोने से पहले गुनगुना धनिया-अदरक जल' },
        ],
        ayurvedicRationale: {
          en: 'Light, warm, non-chilled evening meal prevents morning heaviness.',
          hi: 'हल्का व गर्म रात्रि भोजन सुबह की सुस्ती को कम करता है।',
        },
        modernRationale: {
          en: 'Supports overnight gut motility and avoids calorie excess.',
          hi: 'रात्रि पाचन को सहज रखता है।',
        },
      },
    ],
  },
  {
    conditionSlug: 'constipation',
    editorialNote: {
      en: 'Combines moist hydrated fiber, warm lubricating ghee, soaked dates, and ground flaxseed with ample warm fluids.',
      hi: 'नम रेशा, गुनगुना घी, भीगे खजूर, पिसी अलसी और पर्याप्त गुनगुने जल पर आधारित।',
    },
    hydrationTip: {
      en: 'Drink 1–2 glasses of plain warm water upon waking; sip warm cumin-fennel water through the morning.',
      hi: 'जागने पर 1–2 गिलास गुनगुना सादा पानी पिएँ; दिन में जीरा-सौंफ जल लें।',
    },
    foodsMinimized: [
      { en: 'Maida biscuits/snacks, unripe green bananas, dry roasted crackers without water, iced drinks', hi: 'मैदा बिस्कुट, कच्चा केला, बिना पानी सूखा भोजन, बर्फ वाले पेय' },
    ],
    meals: [
      {
        slot: 'breakfast',
        slotLabel: { en: 'Morning / Breakfast', hi: 'प्रातःकाल / नाश्ता' },
        title: { en: 'Moist Vegetable Dalia with 2 Soaked Dates & Ground Flaxseed', hi: 'नम सब्ज़ी दलिया, 2 भीगे खजूर व पिसी अलसी' },
        components: [
          { en: '2 overnight-soaked dates upon waking + 1/2 ripe spotted banana', hi: 'सुबह 2 भीगे खजूर + आधा पूर्ण पका केला' },
          { en: 'Warm moist barley/wheat dalia cooked with lauki, 1/2 tsp ghee & 1 tbsp ground flaxseed', hi: 'लौकी, आधे चम्मच घी और 1 चम्मच पिसी अलसी के साथ नरम दलिया' },
        ],
        ayurvedicRationale: {
          en: 'Snigdha (moist/unctuous) and Ushna qualities soften dry Vata stagnation in the colon.',
          hi: 'स्निग्ध और उष्ण गुण आंतों में सूखे वात को नरम बनाते हैं।',
        },
        modernRationale: {
          en: 'Combines soluble mucilage + insoluble fiber + fluid to add gentle stool bulk.',
          hi: 'घुलनशील व अघुलनशील फाइबर और पानी मिलकर मल को मुलायम बनाते हैं।',
        },
      },
      {
        slot: 'lunch',
        slotLabel: { en: 'Midday / Lunch', hi: 'मध्याह्न / दोपहर का भोजन' },
        title: { en: 'Soft Rotis with Ghee, Lauki Sabzi, Moong Dal & Spiced Chaas', hi: 'घी लगी नरम रोटी, लौकी सब्ज़ी, मूँग दाल व जीरा छाछ' },
        components: [
          { en: '2 soft ragi-wheat rotis brushed with 1/2 tsp warm ghee', hi: 'आधे चम्मच घी लगी 2 नरम रागी-गेहूँ रोटी' },
          { en: '1 bowl moist bottle-gourd sabzi + 1 bowl well-cooked moong dal', hi: '1 कटोरी रसेदार लौकी सब्ज़ी + 1 कटोरी मूँग दाल' },
          { en: '1 glass fresh diluted cumin-hing buttermilk', hi: '1 गिलास ताज़ी जीरा-हींग छाछ' },
        ],
        ayurvedicRationale: {
          en: 'Takra probiotics + moist cooked vegetables soothe Apana Vata.',
          hi: 'तक्र के प्रोबायोटिक्स और पकी सब्ज़ियाँ अपान वायु को सहज करती हैं।',
        },
        modernRationale: {
          en: 'Balanced hydration, fiber, and live cultures support healthy transit.',
          hi: 'जल, फाइबर और प्रोबायोटिक्स आंतों की गति सुधारते हैं।',
        },
      },
      {
        slot: 'dinner',
        slotLabel: { en: 'Evening / Dinner', hi: 'रात्रि भोजन' },
        title: { en: 'Soft Moong–Rice Khichdi with 1 tsp Ghee & Fennel Tea', hi: '1 चम्मच घी युक्त नरम मूँग खिचड़ी व सौंफ जल' },
        components: [
          { en: 'Soupy warm green moong & rice khichdi with spinach/lauki and 1 tsp cow ghee', hi: 'पालक/लौकी और 1 चम्मच गाय के घी के साथ पतली मूँग खिचड़ी' },
          { en: 'Warm fennel seed infusion 45 min after dinner', hi: 'भोजन के 45 मिनट बाद गुनगुना सौंफ जल' },
        ],
        ayurvedicRationale: {
          en: 'Warm, lubricated evening meal promotes effortless morning elimination.',
          hi: 'गर्म और स्निग्ध रात्रि भोजन सुबह सहज मल त्याग में मदद करता है।',
        },
        modernRationale: {
          en: 'Low digestive friction with soothing soluble fiber.',
          hi: 'पाचन पर कम भार और सहज घुलनशील फाइबर।',
        },
      },
    ],
  },
  {
    conditionSlug: 'gerd',
    editorialNote: {
      en: 'Cooling, non-spicy, non-sour meals with smaller portion sizes and an upright 3-hour window before sleep.',
      hi: 'शीतल, कम मिर्च-खटास, संतुलित मात्रा और सोने से 3 घंटे पहले हल्का भोजन।',
    },
    hydrationTip: {
      en: 'Sip overnight-soaked coriander seed water (Dhanyaka Hima) at room temperature; avoid citrus shots or black coffee on an empty stomach.',
      hi: 'कमरे के तापमान पर भीगे धनिया बीजों का पानी पिएँ; खाली पेट नींबू या ब्लैक कॉफी न लें।',
    },
    foodsMinimized: [
      { en: 'Chili, black pepper, ginger shots, pickles, sour curd, fried samosas, late-night tea/coffee', hi: 'लाल/काली मिर्च, अदरक काढ़ा, अचार, खट्टा दही, तले स्नैक्स, रात की चाय-कॉफी' },
    ],
    meals: [
      {
        slot: 'breakfast',
        slotLabel: { en: 'Morning / Breakfast', hi: 'प्रातःकाल / नाश्ता' },
        title: { en: 'Ripe Banana & Cardamom Porridge + Sweet Pomegranate', hi: 'इलायची युक्त नरम दलिया, पका केला व मीठा अनार' },
        components: [
          { en: 'Warm-cooled gentle porridge of rice/oats with a pinch of green cardamom & 4 peeled soaked almonds', hi: 'हरी इलायची और 4 भीगे-छिले बादाम के साथ सौम्य दलिया' },
          { en: '1/2 bowl sweet ruby pomegranate arils or 1 small ripe banana', hi: 'आधी कटोरी मीठा अनार या 1 छोटा पका केला' },
        ],
        ayurvedicRationale: {
          en: 'Shita Virya and Madhura-Kashaya tastes pacify morning Pitta without irritating the stomach.',
          hi: 'शीत वीर्य और मधुर-कषाय स्वाद आमाशय को शांत रखते हैं।',
        },
        modernRationale: {
          en: 'Low-fat, low-acid, soothing textures minimize esophageal irritation.',
          hi: 'कम वसा और कम अम्लता ग्रासनली की जलन से बचाती है।',
        },
      },
      {
        slot: 'lunch',
        slotLabel: { en: 'Midday / Lunch', hi: 'मध्याह्न / दोपहर का भोजन' },
        title: { en: 'Phulkas, Mild Lauki Sabzi, Plain Moong Dal & Coriander Water', hi: 'सादा फुल्का, हल्की लौकी सब्ज़ी, मूँग दाल व धनिया जल' },
        components: [
          { en: '2 soft whole-wheat phulkas', hi: '2 नरम गेहूँ की रोटी' },
          { en: 'Mildly seasoned bottle gourd (lauki) with cumin, fresh coriander & 1/2 tsp ghee (no chili)', hi: 'बिना मिर्च के जीरा-धनिया व आधे चम्मच घी में पकी लौकी' },
          { en: '1 bowl mild split moong dal + chew 1/2 tsp plain fennel seeds after eating', hi: '1 कटोरी सादी मूँग दाल + भोजन बाद 1/2 चम्मच सादी सौंफ' },
        ],
        ayurvedicRationale: {
          en: 'Eliminates Vidahi (burning) spices while nourishing tissues gently.',
          hi: 'विदाही मसालों को हटाकर सौम्य पोषण प्रदान करता है।',
        },
        modernRationale: {
          en: 'Moderate meal volume prevents excessive gastric distension and sphincter pressure.',
          hi: 'संतुलित मात्रा पेट के ऊपरी वाल्व पर दबाव कम रखती है।',
        },
      },
      {
        slot: 'dinner',
        slotLabel: { en: 'Evening / Dinner (3 hours pre-sleep)', hi: 'रात्रि भोजन (सोने से 3 घंटे पहले)' },
        title: { en: 'Cooling Moong–Lauki Khichdi with Fresh Coriander', hi: 'ताज़े धनिये वाली सौम्य मूँग-लौकी खिचड़ी' },
        components: [
          { en: 'Small portion of soft moong dal & rice khichdi cooked with bottle gourd and cumin only', hi: 'केवल जीरा और लौकी के साथ पकी नरम मूँग खिचड़ी (छोटी मात्रा)' },
          { en: 'Room-temperature fennel infusion', hi: 'सामान्य तापमान पर सौंफ का पानी' },
        ],
        ayurvedicRationale: {
          en: 'Early, non-sour, non-oily dinner avoids nocturnal Urdhvaga Amlapitta.',
          hi: 'जल्दी और हल्का रात्रि भोजन रात में खट्टी डकार व जलन से बचाता है।',
        },
        modernRationale: {
          en: 'Leaves ample gastric emptying time before lying flat.',
          hi: 'लेटने से पहले पेट खाली होने के लिए पर्याप्त समय देता है।',
        },
      },
    ],
  },
  {
    conditionSlug: 'iron-deficiency-anaemia',
    editorialNote: {
      en: 'Focuses on iron-rich plant staples paired directly with Vitamin C (amla/lemon) and keeping tea/coffee far away from meals.',
      hi: 'आयरन युक्त आहार को सीधे विटामिन सी (आँवला/नींबू) के साथ लेने और भोजन के पास चाय-कॉफी टालने पर आधारित।',
    },
    hydrationTip: {
      en: 'Keep tea and coffee at least 90 minutes away from main meals; sip plain water or fresh pomegranate/amla water instead.',
      hi: 'चाय-कॉफी को मुख्य भोजन से कम से कम 90 मिनट दूर रखें; भोजन के साथ सादा जल लें।',
    },
    foodsMinimized: [
      { en: 'Tea/coffee immediately with meals, refined flour junk snacks, unsoaked high-phytate grains', hi: 'भोजन के साथ तुरंत चाय-कॉफी, मैदा स्नैक्स' },
    ],
    meals: [
      {
        slot: 'breakfast',
        slotLabel: { en: 'Morning / Breakfast', hi: 'प्रातःकाल / नाश्ता' },
        title: { en: 'Sprouted Ragi Chilla/Idli with Amla Chutney, Dates & Sesame', hi: 'अंकुरित रागी चीला/इडली, आँवला चटनी, खजूर व तिल' },
        components: [
          { en: '2 fermented/sprouted ragi dosas or chillas with cumin', hi: '2 अंकुरित रागी डोसा या चीला' },
          { en: 'Fresh grated amla-coriander chutney (Vitamin C booster)', hi: 'ताज़ी आँवला-धनिया चटनी (विटामिन सी हेतु)' },
          { en: '2 overnight-soaked dates + 1 tbsp roasted sesame sprinkle', hi: '2 भीगे खजूर + 1 बड़ा चम्मच भुने तिल' },
        ],
        ayurvedicRationale: {
          en: 'Rakta-nourishing dates, amla, and sesame combined with sprouted light grain support Agni.',
          hi: 'खजूर, आँवला, तिल और अंकुरित अनाज रक्त-पोषण और अग्नि दोनों को संभालते हैं।',
        },
        modernRationale: {
          en: 'Sprouting lowers phytates while amla Vitamin C maximizes non-heme iron uptake.',
          hi: 'अंकुरण फाइटेट घटाता है और आँवले का विटामिन सी आयरन अवशोषण बढ़ाता है।',
        },
      },
      {
        slot: 'lunch',
        slotLabel: { en: 'Midday / Lunch', hi: 'मध्याह्न / दोपहर का भोजन' },
        title: { en: 'Green Moong Dal with Lemon, Lightly Cooked Spinach & Whole-Grain Roti', hi: 'नींबू युक्त मूँग दाल, पका पालक व साबुत अनाज रोटी' },
        components: [
          { en: '2 whole-wheat/ragi rotis', hi: '2 गेहूँ या रागी रोटी' },
          { en: '1 bowl green moong dal squeezed with fresh lemon juice just before eating', hi: 'खाने से ठीक पहले ताज़ा नींबू निचोड़ी हुई 1 कटोरी मूँग दाल' },
          { en: 'Lightly sautéed spinach with cumin & garlic (paired without milk/curd at the same meal)', hi: 'जीरे में पका पालक (बिना दही/पनीर के)' },
        ],
        ayurvedicRationale: {
          en: 'Cumin & gentle spices support Agni so nutrients convert cleanly into Rasa and Rakta Dhatu.',
          hi: 'जीरा व मसाले अग्नि को प्रबल कर पोषक तत्वों का रस-रक्त में रूपांतरण सुधारते हैं।',
        },
        modernRationale: {
          en: 'Delivers folate + non-heme iron + citric/ascorbic acid while avoiding calcium/tannin blockers.',
          hi: 'फोलेट, आयरन और विटामिन सी का मेल बिना कैल्शियम अवरोध के मिलता है।',
        },
      },
      {
        slot: 'dinner',
        slotLabel: { en: 'Evening / Dinner', hi: 'रात्रि भोजन' },
        title: { en: 'Moong–Vegetable Khichdi + Afternoon/Evening Pomegranate Snack', hi: 'मूँग-सब्ज़ी खिचड़ी + शाम को अनार' },
        components: [
          { en: 'Evening snack (5 pm): 1 small bowl fresh pomegranate arils', hi: 'शाम 5 बजे: 1 छोटी कटोरी ताज़ा अनार' },
          { en: 'Dinner: Warm moong dal & vegetable khichdi with fresh coriander and squeeze of lemon', hi: 'रात्रि भोजन: नींबू व ताज़े धनिये के साथ गर्म मूँग-सब्ज़ी खिचड़ी' },
        ],
        ayurvedicRationale: {
          en: 'Rakta-prasadan pomegranate and easy-to-digest evening khichdi conserve energy.',
          hi: 'अनार और सुपाच्य खिचड़ी ऊर्जा और रक्त-पोषण बनाए रखते हैं।',
        },
        modernRationale: {
          en: 'Gentle protein and micronutrients across the day without heavy digestive burden.',
          hi: 'दिन भर सहज प्रोटीन और सूक्ष्म पोषक तत्व प्रदान करता है।',
        },
      },
    ],
  },
];

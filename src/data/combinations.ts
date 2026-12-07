import type { BilingualText, FoodItem } from '../types/ayurveda';

export type CombinationVerdict = 'good' | 'caution' | 'avoid';

export interface CombinationRule {
  id: string;
  requiredFoodIds: string[];
  /** Optional: if true, triggers if ANY food in groupA combines with ANY in groupB */
  verdict: CombinationVerdict;
  title: BilingualText;
  ayurvedicPrinciple: BilingualText;
  ayurvedicExplanation: BilingualText;
  modernExplanation: BilingualText;
  betterAlternative: BilingualText;
}

export const curatedCombinationRules: CombinationRule[] = [
  {
    id: 'iron-vitc-synergy',
    requiredFoodIds: ['moong-dal', 'amla'],
    verdict: 'good',
    title: {
      en: 'Classic Iron & Vitamin C Synergy (Moong Dal + Amla)',
      hi: 'उत्तम आयरन एवं विटामिन सी संयोग (मूँग दाल + आँवला)',
    },
    ayurvedicPrinciple: {
      en: 'Laghu-Kashaya Protein + Tridosha-harmonizing Amalaki',
      hi: 'लघु प्रोटीन + त्रिदोष शामक आमलकी',
    },
    ayurvedicExplanation: {
      en: 'Green moong is light (Laghu) on Agni while amla has Madhura Vipaka and cooling potency—supporting clean Rasa and Rakta Dhatu nourishment without heaviness.',
      hi: 'हरी मूँग पचने में हल्की है और आँवला मधुर विपाक व शीत वीर्य के साथ बिना भारीपन दिए रस और रक्त धातु का पोषण करता है।',
    },
    modernExplanation: {
      en: 'Ascorbic acid in amla converts plant (non-heme) iron in moong dal into a far more absorbable form, boosting bioavailability significantly.',
      hi: 'आँवले का विटामिन सी मूँग दाल के वनस्पति आयरन को आसानी से अवशोषित होने योग्य रूप में बदल देता है।',
    },
    betterAlternative: {
      en: 'Add grated fresh amla chutney or a squeeze of fresh lemon just before serving warm moong dal.',
      hi: 'गर्म मूँग दाल परोसते समय ताज़ी आँवला चटनी या नींबू का रस मिलाएँ।',
    },
  },
  {
    id: 'tea-iron-antagonism',
    requiredFoodIds: ['tea', 'moong-dal'],
    verdict: 'avoid',
    title: {
      en: 'Tea with Iron-Rich Dal Meal — Tannin Absorption Conflict',
      hi: 'दाल भोजन के साथ चाय — आयरन अवशोषण में अवरोध',
    },
    ayurvedicPrinciple: {
      en: 'Ati-Kashaya & Ruksha interference during active digestion',
      hi: 'भोजन के साथ कषाय-रूक्ष पेय का हस्तक्षेप',
    },
    ayurvedicExplanation: {
      en: 'Drinking astringent, drying brewed tea alongside a cooked legume meal cools and interferes with smooth nutrient assimilation and can trigger bloating or acidity.',
      hi: 'पकी दाल के भोजन के साथ कषाय और रूक्ष चाय पीने से पाचन और पोषक तत्वों के अवशोषण में बाधा आती है।',
    },
    modernExplanation: {
      en: 'Polyphenols and tannins in tea strongly bind non-heme iron from lentils and greens, cutting iron absorption by up to 50–70% when taken together.',
      hi: 'चाय के टैनिन दालों और साग से मिलने वाले आयरन से जुड़कर उसके अवशोषण को काफी कम कर देते हैं।',
    },
    betterAlternative: {
      en: 'Enjoy your tea 60–90 minutes before or after meals, and pair dal meals with lemon or amla instead.',
      hi: 'चाय भोजन से 60–90 मिनट आगे-पीछे लें और भोजन के साथ नींबू या आँवला शामिल करें।',
    },
  },
  {
    id: 'tea-spinach-conflict',
    requiredFoodIds: ['tea', 'spinach'],
    verdict: 'avoid',
    title: {
      en: 'Tea + Spinach — Double Iron Blockade',
      hi: 'चाय + पालक — दोहरा आयरन अवरोध',
    },
    ayurvedicPrinciple: {
      en: 'Astringent Tannin + Oxalate Assimilation Clash',
      hi: 'कषाय टैनिन एवं ऑक्सालेट का प्रतिकूल मेल',
    },
    ayurvedicExplanation: {
      en: 'Both tea and raw/heavy leafy preparations carry astringent-drying qualities that strain delicate Agni when taken together.',
      hi: 'चाय और पालक दोनों के कषाय-रूक्ष गुण एक साथ लेने पर पाचन व अवशोषण को प्रभावित करते हैं।',
    },
    modernExplanation: {
      en: 'Spinach already contains oxalates that limit iron uptake; adding tea tannins further prevents mineral absorption.',
      hi: 'पालक में पहले से ऑक्सालेट होते हैं, ऊपर से चाय के टैनिन आयरन और खनिज अवशोषण को लगभग रोक देते हैं।',
    },
    betterAlternative: {
      en: 'Cook spinach lightly with cumin and pair with lemon juice, keeping tea separate by at least 1 hour.',
      hi: 'पालक को जीरे में हल्का पकाकर नींबू के साथ लें और चाय को कम से कम 1 घंटे दूर रखें।',
    },
  },
  {
    id: 'honey-ghee-viruddha',
    requiredFoodIds: ['honey', 'ghee'],
    verdict: 'avoid',
    title: {
      en: 'Honey + Ghee (Classical Matra-Viruddha Caution)',
      hi: 'शहद + घी (शास्त्रीय मात्रा-विरुद्ध सावधानी)',
    },
    ayurvedicPrinciple: {
      en: 'Matra Viruddha (Incompatible in Equal Weight)',
      hi: 'मात्रा विरुद्ध आहार (सम-मात्रा में घी व मधु वर्जित)',
    },
    ayurvedicExplanation: {
      en: 'Classical texts (Charaka & Sushruta) explicitly warn against mixing honey and ghee in equal proportions by weight, noting the combination becomes metabolically discordant and Ama-producing.',
      hi: 'चरक एवं सुश्रुत संहिता में समान भार में शहद और घी मिलाने को स्पष्ट रूप से "मात्रा विरुद्ध" बताया गया है।',
    },
    modernExplanation: {
      en: 'Combining concentrated free sugars directly with saturated milk fat adds dense calories without fiber and stresses glycemic and lipid balance.',
      hi: 'सघन सरल शर्करा और संतृप्त वसा का सीधा मेल बिना फाइबर के कैलोरी और चयापचय भार बढ़ाता है।',
    },
    betterAlternative: {
      en: 'Use small unheated honey separately in lukewarm herbal water, and keep ghee strictly for warm cooked grains or khichdi.',
      hi: 'शहद का उपयोग गुनगुने जल में अलग से करें और घी को केवल गर्म दाल-खिचड़ी में सीमित रखें।',
    },
  },
  {
    id: 'curd-banana-viruddha',
    requiredFoodIds: ['curd', 'banana'],
    verdict: 'avoid',
    title: {
      en: 'Curd + Banana (Heavy Kapha–Agni Viruddha)',
      hi: 'दही + केला (कफ एवं अग्नि-विरुद्ध संयोग)',
    },
    ayurvedicPrinciple: {
      en: 'Samyoga & Guna Overload (Guru + Abhishyandi + Shita/Ushna clash)',
      hi: 'संयोग व गुण अतिभार (गुरु + अभिष्यंदी संयोग)',
    },
    ayurvedicExplanation: {
      en: 'Combining heavy, fermented, sour-vipaka curd with sweet, heavy banana dampens Agni, increases Kapha mucus/heaviness, and classically exemplifies incompatible fruit-dairy pairing.',
      hi: 'भारी और खट्टे विपाक वाले दही के साथ मीठा-गुरु केला मिलाने से अग्नि मंद होती है, कफ बढ़ता है और आम बन सकता है।',
    },
    modernExplanation: {
      en: 'Slow-digesting fermented milk proteins and fats combined with sweet fruit starch often trigger post-meal sluggishness, bloating, or reflux.',
      hi: 'गाढ़े दही की वसा-प्रोटीन और मीठे फल का मेल पाचन को धीमा कर भारीपन व गैस बढ़ा सकता है।',
    },
    betterAlternative: {
      en: 'Eat ripe banana separately as a mid-morning snack with a pinch of cardamom, and enjoy diluted spiced buttermilk at lunch.',
      hi: 'पका केला अलग से सुबह इलायची के साथ खाएँ, और दोपहर भोजन में पतली जीरा छाछ लें।',
    },
  },
  {
    id: 'buttermilk-cumin-synergy',
    requiredFoodIds: ['buttermilk', 'cumin'],
    verdict: 'good',
    title: {
      en: 'Buttermilk + Roasted Cumin (Classical Takra Digestive)',
      hi: 'छाछ + भुना जीरा (शास्त्रीय तक्र पाचक संयोग)',
    },
    ayurvedicPrinciple: {
      en: 'Samskara Synergy — Light Probiotic Dipana',
      hi: 'संस्कार सिद्धि — लघु प्रोबायोटिक दीपन-पाचन',
    },
    ayurvedicExplanation: {
      en: 'Roasted cumin transforms diluted churned buttermilk (Takra) into a gentle Agni-supporting midday digestive that calms bloating and Kapha heaviness.',
      hi: 'भुना जीरा पतली छाछ को अत्यंत सुपाच्य बनाकर पेट की गैस, भारीपन और मंदाग्नि को शांत करता है।',
    },
    modernExplanation: {
      en: 'Live probiotic cultures pair with cumin’s carminative volatile oils (cuminaldehyde) to soothe gut motility with very few calories.',
      hi: 'छाछ के प्रोबायोटिक्स और जीरे के वाष्पशील तत्व आंतों की सेहत और पाचन में सहायक होते हैं।',
    },
    betterAlternative: {
      en: 'Add fresh chopped coriander leaves as well for extra cooling aroma during warm months.',
      hi: 'गर्मियों में अतिरिक्त शीतलता के लिए ताज़ा हरा धनिया भी मिलाएँ।',
    },
  },
  {
    id: 'turmeric-black-pepper',
    requiredFoodIds: ['turmeric', 'black-pepper'],
    verdict: 'good',
    title: {
      en: 'Turmeric + Black Pepper (Bioavailability Synergy)',
      hi: 'हल्दी + काली मिर्च (अवशोषण बढ़ाने वाला संयोग)',
    },
    ayurvedicPrinciple: {
      en: 'Ushna–Tikta Kapha-Clearing Culinary Pair',
      hi: 'उष्ण-तिक्त कफ-शामक पाक संयोग',
    },
    ayurvedicExplanation: {
      en: 'A small pinch of black pepper (Maricha) carries turmeric deeper into tissues (Yogavahi-like support) and clears sluggish Kapha—though omit pepper in active GERD.',
      hi: 'चुटकी भर काली मिर्च हल्दी के गुणों को शरीर में पहुँचाने में मदद करती है (परंतु सक्रिय एसिडिटी में काली मिर्च टालें)।',
    },
    modernExplanation: {
      en: 'Piperine in black pepper inhibits rapid hepatic glucuronidation of curcumin, dramatically increasing curcumin bioavailability.',
      hi: 'काली मिर्च में मौजूद पाइपरिन हल्दी के करक्यूमिन के अवशोषण को कई गुना बढ़ा देता है।',
    },
    betterAlternative: {
      en: 'Cook together in 1/2 tsp oil or ghee during normal digestion; skip black pepper if prone to heartburn.',
      hi: 'सामान्य पाचन में थोड़े घी/तेल के साथ पकाएँ; सीने में जलन होने पर काली मिर्च हटा दें।',
    },
  },
  {
    id: 'turmeric-amla-synergy',
    requiredFoodIds: ['turmeric', 'amla'],
    verdict: 'good',
    title: {
      en: 'Turmeric + Amla (Classical Nishamalaki Pair)',
      hi: 'हल्दी + आँवला (शास्त्रीय निशामलकी संयोग)',
    },
    ayurvedicPrinciple: {
      en: 'Haridra + Amalaki Metabolic Harmony',
      hi: 'हरिद्रा + आमलकी चयापचय संतुलन',
    },
    ayurvedicExplanation: {
      en: 'Known traditionally as Nishamalaki, warming-bitter turmeric paired with cooling amla creates a balanced metabolic duo that supports Prameha-oriented regimens without overheating Pitta.',
      hi: 'पारंपरिक निशामलकी संयोग में उष्ण हल्दी और शीतल आँवला मिलकर बिना पित्त बढ़ाए चयापचय का संतुलन करते हैं।',
    },
    modernExplanation: {
      en: 'Combines curcuminoids with potent Vitamin C and ellagitannin polyphenols for complementary antioxidant and glycemic support.',
      hi: 'करक्यूमिन और विटामिन सी युक्त पॉलीफेनॉल्स एक साथ एंटीऑक्सीडेंट और शुगर संतुलन में मदद करते हैं।',
    },
    betterAlternative: {
      en: 'Include turmeric in cooked meals and fresh unsweetened amla alongside meals.',
      hi: 'भोजन में हल्दी और साथ में ताज़ा बिना चीनी वाला आँवला लें।',
    },
  },
  {
    id: 'barley-moong-synergy',
    requiredFoodIds: ['barley', 'moong-dal'],
    verdict: 'good',
    title: {
      en: 'Barley + Green Moong Dal (Light Metabolic Plate)',
      hi: 'जौ + हरी मूँग दाल (हल्का व संतुलित संयोग)',
    },
    ayurvedicPrinciple: {
      en: 'Dual Laghu–Kashaya Nourishment',
      hi: 'द्वि-लघु व कषाय संतुलित आहार',
    },
    ayurvedicExplanation: {
      en: 'Combining Yava (barley) with Mudga (green moong) provides complete, light sustenance ideal for Kapha-Meda heaviness, Type 2 Diabetes, and PCOS.',
      hi: 'जौ और हरी मूँग का संयोग कफ-मेद भारीपन, मधुमेह और पीसीओएस में अत्यंत हल्का व संतुलित पोषण देता है।',
    },
    modernExplanation: {
      en: 'Complementary plant amino acids plus barley’s viscous beta-glucan fiber deliver sustained energy and a low glycemic curve.',
      hi: 'पूर्ण वनस्पति प्रोटीन और बीटा-ग्लूकन फाइबर लंबे समय तक स्थिर ऊर्जा देते हैं।',
    },
    betterAlternative: {
      en: 'Cook as a soft khichdi with cumin and bottle gourd, or pair barley roti with warm moong dal.',
      hi: 'जीरा और लौकी डालकर खिचड़ी बनाएँ या जौ की रोटी के साथ मूँग दाल खाएँ।',
    },
  },
  {
    id: 'coriander-fennel-synergy',
    requiredFoodIds: ['coriander', 'fennel'],
    verdict: 'good',
    title: {
      en: 'Coriander + Fennel (Cooling Digestive Infusion)',
      hi: 'धनिया + सौंफ (शीतल पाचक संयोग)',
    },
    ayurvedicPrinciple: {
      en: 'Shita-Deepana Harmony for Amlapitta / GERD',
      hi: 'शीत-दीपन संयोग (अम्लपित्त शामक)',
    },
    ayurvedicExplanation: {
      en: 'Both herbs calm Pitta burning and relieve trapped Vata gas simultaneously—making them ideal after meals or as soaked room-temperature water.',
      hi: 'ये दोनों जड़ी-बूटियाँ बिना गर्मी बढ़ाए गैस और अम्लता दोनों को शांत करती हैं।',
    },
    modernExplanation: {
      en: 'Linalool and anethole aromatic oils gently relax smooth intestinal muscle without caffeine or gastric acid stimulation.',
      hi: 'इनके सुगंधित वाष्पशील तत्व बिना कैफीन के पाचन ऐंठन को शांत करते हैं।',
    },
    betterAlternative: {
      en: 'Steep 1 tsp each lightly crushed in water overnight or sip lukewarm after lunch and dinner.',
      hi: '1-1 छोटा चम्मच हल्का कूटकर पानी में भिगोएँ और भोजन के बाद पिएँ।',
    },
  },
  {
    id: 'curd-pickles-conflict',
    requiredFoodIds: ['curd', 'pickles'],
    verdict: 'avoid',
    title: {
      en: 'Curd + Salty Sour Pickles (Ati-Amla & Pitta Aggravation)',
      hi: 'दही + अचार (अति-अम्ल एवं पित्त कुपित करने वाला मेल)',
    },
    ayurvedicPrinciple: {
      en: 'Double Amla-Vidahi & Ati-Lavana Load',
      hi: 'दोहरा अम्ल-विदाही एवं अति-लवण भार',
    },
    ayurvedicExplanation: {
      en: 'Combining fermented sour curd with salty, spicy, fermented pickles intensifies heat, Pitta acidity, and fluid retention.',
      hi: 'खट्टे दही और नमकीन-तीखे अचार को साथ खाने से अम्लता, जलन और जल-प्रतिधारण तेज़ी से बढ़ता है।',
    },
    modernExplanation: {
      en: 'Adds high sodium and acidic irritants onto slow-digesting dairy fat—problematic in GERD and hypertension.',
      hi: 'उच्च सोडियम और खटास डेयरी वसा के साथ मिलकर रक्तचाप व एसिड रिफ्लक्स में नुकसानदेह हैं।',
    },
    betterAlternative: {
      en: 'Swap pickles for fresh coriander-mint chutney and replace thick curd with lightly cumin-spiced thin buttermilk.',
      hi: 'अचार की जगह ताज़ी धनिया-पुदीना चटनी और गाढ़े दही की जगह पतली जीरा छाछ चुनें।',
    },
  },
  {
    id: 'spinach-curd-caution',
    requiredFoodIds: ['spinach', 'curd'],
    verdict: 'caution',
    title: {
      en: 'Spinach + Curd (Calcium–Oxalate Mineral Competition)',
      hi: 'पालक + दही (कैल्शियम-ऑक्सालेट खनिज प्रतिस्पर्धा)',
    },
    ayurvedicPrinciple: {
      en: 'Guru–Shita heaviness if eaten raw or chilled',
      hi: 'कच्चे या ठंडे रूप में गुरु-शीत भारीपन',
    },
    ayurvedicExplanation: {
      en: 'While palak raita is a common dish, combining heavy curd with raw or cold spinach can feel heavy for sluggish Agni; always blanch spinach and temper with cumin/garlic at lunch.',
      hi: 'पालक रायता प्रचलित है पर मंद पाचन में भारी हो सकता है; पालक को उबालकर और जीरे का तड़का लगाकर केवल दोपहर में लें।',
    },
    modernExplanation: {
      en: 'Dairy calcium competes with plant iron absorption and binds spinach oxalates—fine for general meals, but avoid pairing them when specifically trying to correct Iron-deficiency Anaemia.',
      hi: 'दही का कैल्शियम पालक के आयरन अवशोषण में प्रतिस्पर्धा करता है; एनीमिया सुधारने के लिए पालक के साथ नींबू लें, दही नहीं।',
    },
    betterAlternative: {
      en: 'For iron absorption, eat cooked spinach with moong dal and lemon juice; keep dairy raita for separate non-iron-focused lunches.',
      hi: 'आयरन बढ़ाने के लिए पालक को दाल व नींबू के साथ खाएँ और दही अलग समय पर लें।',
    },
  },
  {
    id: 'refined-jaggery-overload',
    requiredFoodIds: ['refined-snacks', 'jaggery'],
    verdict: 'avoid',
    title: {
      en: 'Deep-Fried Refined Snacks + Jaggery (Metabolic Overload)',
      hi: 'तले मैदा नाश्ते + गुड़ (चयापचय अतिभार)',
    },
    ayurvedicPrinciple: {
      en: 'Guru + Ati-Snigdha + Ati-Madhura Ama Generator',
      hi: 'गुरु, अति-स्निग्ध और अति-मधुर आम-वर्धक संयोग',
    },
    ayurvedicExplanation: {
      en: 'Pairing heavy fried flour with dense sweetener overwhelms Agni, increases Kapha and Medas, and promotes post-meal lethargy.',
      hi: 'तले मैदे के साथ सघन मीठा लेने से अग्नि मंद होती है और कफ व मेद तेज़ी से बढ़ते हैं।',
    },
    modernExplanation: {
      en: 'Refined starches + oxidized frying oils + concentrated sucrose trigger simultaneous blood glucose, insulin, and triglyceride spikes.',
      hi: 'रिफाइंड कार्ब्स, तला तेल और शर्करा एक साथ शुगर, इंसुलिन और ट्राइग्लिसराइड्स बढ़ाते हैं।',
    },
    betterAlternative: {
      en: 'Choose soaked almonds or roasted barley/ragi with cinnamon or fresh fruit instead.',
      hi: 'भीगे बादाम या दालचीनी युक्त जौ/रागी का विकल्प अपनाएँ।',
    },
  },
  {
    id: 'ginger-lemon-amla-gerd',
    requiredFoodIds: ['ginger', 'black-pepper'],
    verdict: 'caution',
    title: {
      en: 'Ginger + Black Pepper (Potent Agni Booster — Caution in Acidity)',
      hi: 'अदरक + काली मिर्च (प्रबल अग्निदीपक — एसिडिटी में सावधानी)',
    },
    ayurvedicPrinciple: {
      en: 'Trikatu-style Ushna–Tikshna Synergy',
      hi: 'त्रिकटु-सदृश उष्ण-तीक्ष्ण संयोग',
    },
    ayurvedicExplanation: {
      en: 'Excellent in small culinary pinches for Hypothyroidism, winter sluggishness, or Kapha congestion—yet strongly Apathya during active GERD / Amlapitta.',
      hi: 'मंद अग्नि और कफ में अत्यंत उपयोगी, पर सक्रिय अम्लपित्त (एसिडिटी) में जलन बढ़ाने वाला।',
    },
    modernExplanation: {
      en: 'Gingerols and piperine stimulate digestive secretions and thermogenesis, which aids sluggish digestion but can irritate sensitive gastric mucosa.',
      hi: 'पाचक रस और ऊष्मा बढ़ाते हैं, जो सुस्त पाचन में अच्छे हैं पर संवेदनशील आमाशय में जलन कर सकते हैं।',
    },
    betterAlternative: {
      en: 'Keep to tiny cooked pinches if digestion is sluggish; swap for fennel + coriander if reflux occurs.',
      hi: 'मंद पाचन में चुटकी भर उपयोग करें; एसिडिटी होने पर सौंफ-धनिया चुनें।',
    },
  },
];

export interface DynamicCombinationAnalysis {
  verdict: CombinationVerdict;
  headline: BilingualText;
  matchedRules: CombinationRule[];
  ayurvedicSynthesis: BilingualText;
  modernSynthesis: BilingualText;
  practicalTips: BilingualText[];
}

/**
 * Evaluates any set of 2+ selected FoodItems using curated Viruddha/Synergy rules
 * plus dynamic Rasa, Virya, Guna, and nutritional interaction synthesis.
 */
export function analyzeFoodCombination(foods: FoodItem[]): DynamicCombinationAnalysis {
  const ids = new Set(foods.map((f) => f.id));

  const matchedRules = curatedCombinationRules.filter((rule) =>
    rule.requiredFoodIds.every((req) => ids.has(req))
  );

  // Also detect dynamic tea + any iron-rich food (ragi, black-sesame, dates, spinach, moong-dal)
  const ironRichIds = ['ragi', 'black-sesame', 'dates', 'spinach', 'moong-dal'];
  const hasTea = ids.has('tea');
  const matchedIronCount = ironRichIds.filter((id) => ids.has(id)).length;

  const hasHeating = foods.some((f) => f.ayurvedicProperties.virya.en.toLowerCase().includes('ushna') || f.ayurvedicProperties.virya.en.toLowerCase().includes('heating'));
  const hasCooling = foods.some((f) => f.ayurvedicProperties.virya.en.toLowerCase().includes('shita') || f.ayurvedicProperties.virya.en.toLowerCase().includes('cooling'));
  const heavyCount = foods.filter((f) => f.ayurvedicProperties.guna.en.toLowerCase().includes('guru')).length;
  const lightCount = foods.filter((f) => f.ayurvedicProperties.guna.en.toLowerCase().includes('laghu')).length;
  const apathyaGeneralCount = foods.filter((f) => f.generalClassification === 'apathya').length;

  // Determine overall verdict
  let verdict: CombinationVerdict = 'good';
  if (matchedRules.some((r) => r.verdict === 'avoid') || apathyaGeneralCount >= 2 || (hasTea && matchedIronCount > 0)) {
    verdict = 'avoid';
  } else if (
    matchedRules.some((r) => r.verdict === 'caution') ||
    heavyCount >= 2 ||
    (hasHeating && hasCooling && foods.length >= 2) ||
    apathyaGeneralCount === 1
  ) {
    verdict = 'caution';
  }

  let headline: BilingualText;
  if (matchedRules.length > 0) {
    headline = matchedRules[0].title;
  } else if (verdict === 'avoid') {
    headline = {
      en: 'Unfavourable Combination — High Digestive Friction',
      hi: 'प्रतिकूल संयोग — पाचन व अवशोषण में अवरोध',
    };
  } else if (verdict === 'caution') {
    headline = {
      en: 'Context-Dependent Combination — Preparation & Timing Matter',
      hi: 'परिस्थिति-आधारित संयोग — मात्रा व पकाने की विधि पर निर्भर',
    };
  } else {
    headline = {
      en: 'Balanced & Compatible Combination (Pathya Harmony)',
      hi: 'संतुलित एवं अनुकूल आहार संयोग (पथ्य संगति)',
    };
  }

  const viryaNoteEn =
    hasHeating && hasCooling
      ? 'This mix blends warming (Ushna) and cooling (Shita) foods. In small culinary spice quantities (like cumin or ginger with bottle gourd), warming spices balance cooling vegetables; avoid mixing extreme raw cold dairy with fiery foods.'
      : hasHeating
      ? 'Predominantly warming (Ushna) combination—kindles sluggish digestion (Mandagni) well, though keep portions moderate if prone to acid reflux.'
      : 'Predominantly cooling (Shita) combination—soothing on Pitta heat and hydration, best eaten freshly cooked or at midday if digestion tends toward sluggishness.';

  const viryaNoteHi =
    hasHeating && hasCooling
      ? 'इस संयोग में उष्ण और शीत दोनों वीर्य वाले पदार्थ हैं। लौकी जैसी शीतल सब्ज़ी में हल्का जीरा संतुलन बनाता है, पर अत्यंत ठंडे डेयरी और तीखे पदार्थों का तीव्र मेल न करें।'
      : hasHeating
      ? 'यह मुख्यतः उष्ण वीर्य संयोग है—मंदाग्नि को जगाने में उपयोगी, पर एसिडिटी में मात्रा कम रखें।'
      : 'यह मुख्यतः शीत वीर्य संयोग है—पित्त व जलन को शांत करता है; मंद पाचन हो तो ताज़ा व हल्का गर्म पकाकर खाएँ।';

  const gunaNoteEn =
    heavyCount >= 2
      ? `Includes ${heavyCount} heavy (Guru) items, which can slow gastric emptying when eaten together at dinner.`
      : `Balanced toward light (Laghu) digestibility (${lightCount} light components), keeping post-meal lethargy low.`;

  const gunaNoteHi =
    heavyCount >= 2
      ? `इसमें ${heavyCount} गुरु (भारी) पदार्थ शामिल हैं—रात्रि में साथ खाने पर पाचन पर बोझ बढ़ सकता है।`
      : `हल्के (लघु) गुणों के संतुलन के कारण यह संयोग सहज पचने वाला है।`;

  const ayurvedicSynthesis: BilingualText = {
    en: `${viryaNoteEn} ${gunaNoteEn}`,
    hi: `${viryaNoteHi} ${gunaNoteHi}`,
  };

  const hasVitC = foods.some((f) => f.id === 'amla' || f.id === 'pomegranate');
  const hasFiberStar = foods.some((f) => ['barley', 'moong-dal', 'flaxseed', 'fenugreek', 'ragi'].includes(f.id));
  const hasHighSodiumOrFried = foods.some((f) => ['pickles', 'refined-snacks'].includes(f.id));

  const modernPartsEn: string[] = [];
  const modernPartsHi: string[] = [];

  if (hasVitC && matchedIronCount > 0 && !hasTea) {
    modernPartsEn.push('Vitamin C from your fruit selection enhances plant non-heme iron absorption.');
    modernPartsHi.push('फल से मिलने वाला विटामिन सी वनस्पति आयरन के अवशोषण को बढ़ाता है।');
  }
  if (hasTea && matchedIronCount > 0) {
    modernPartsEn.push('Tea tannins inhibit iron absorption from plant staples—separate tea by 60–90 minutes.');
    modernPartsHi.push('चाय के टैनिन अनाज व दालों के आयरन अवशोषण को रोकते हैं—चाय भोजन से 60–90 मिनट अलग रखें।');
  }
  if (hasFiberStar) {
    modernPartsEn.push('Soluble and insoluble fiber from whole grains, pulses, or seeds helps flatten post-meal glucose and lipid curves.');
    modernPartsHi.push('साबुत अनाज, दालों या बीजों का फाइबर भोजन के बाद शुगर और वसा को स्थिर रखता है।');
  }
  if (hasHighSodiumOrFried) {
    modernPartsEn.push('Contains high-sodium or deep-fried elements that raise cardiovascular and reflux load.');
    modernPartsHi.push('इसमें अधिक नमक या तले पदार्थ हैं जो रक्तचाप व एसिड रिफ्लक्स भार बढ़ाते हैं।');
  }
  if (modernPartsEn.length === 0) {
    modernPartsEn.push('Offers complementary micronutrients without major known negative nutrient-absorption conflicts when eaten in moderate portions.');
    modernPartsHi.push('संतुलित मात्रा में लेने पर यह संयोग बिना किसी प्रमुख पोषण अवरोध के पूरक पोषक तत्व प्रदान करता है।');
  }

  const modernSynthesis: BilingualText = {
    en: modernPartsEn.join(' '),
    hi: modernPartsHi.join(' '),
  };

  const practicalTips: BilingualText[] = [
    {
      en: 'Favor midday (lunch) when digestive fire (Agni) is strongest for multi-ingredient combinations.',
      hi: 'अधिक विविधता वाले संयोगों के लिए दोपहर का समय (जब अग्नि प्रबल हो) सबसे उपयुक्त रहता है।',
    },
    {
      en: 'Notice individual Prakriti & response: bloating, heaviness, or heartburn signals the pairing or portion needs adjustment.',
      hi: 'अपनी प्रकृति और प्रतिक्रिया पर ध्यान दें—गैस, भारीपन या जलन होने पर मात्रा या संयोग बदलें।',
    },
  ];

  if (matchedRules[0]?.betterAlternative) {
    practicalTips.unshift(matchedRules[0].betterAlternative);
  }

  return {
    verdict,
    headline,
    matchedRules,
    ayurvedicSynthesis,
    modernSynthesis,
    practicalTips,
  };
}

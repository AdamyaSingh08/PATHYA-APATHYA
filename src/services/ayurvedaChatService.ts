import type { ChatMessage, Language } from '../types/ayurveda';
import { conditionsData } from '../data/conditions';
import { foodsData } from '../data/foods';
import { ayurvedaConceptsData } from '../data/concepts';
import { referencesData } from '../data/references';

export interface ChatResponse {
  text: string;
  citations?: { label: string; linkTo: string }[];
  references?: string[];
  isSafetyNotice?: boolean;
  isOutOfScope?: boolean;
  mode?: 'gemini' | 'local';
}

export interface AyurvedaChatProvider {
  ask(
    query: string,
    preferredLanguage: Language,
    history?: ChatMessage[]
  ): Promise<ChatResponse>;
}

const MEDICAL_SAFETY_KEYWORDS = [
  'diagnose',
  'diagnosis',
  'prescribe',
  'prescription',
  'stop medicine',
  'stop my medicine',
  'stop metformin',
  'stop insulin',
  'stop thyroxine',
  'stop levothyroxine',
  'replace medicine',
  'cure my',
  'dosage',
  'dose of',
  'mg tablet',
  'chest pain',
  'blood in stool',
  'pregnant',
  'pregnancy',
  'निदान',
  'दवा बंद',
  'दवा छोड़',
  'इलाज बताओ',
  'खुराक',
  'पर्ची',
];

const FOOD_SYNONYMS: Record<string, string[]> = {
  barley: ['barley', 'jau', 'yava', 'जौ', 'यव'],
  'moong-dal': ['moong', 'mung', 'mudga', 'मूंग', 'मूँग'],
  'bitter-gourd': ['bitter gourd', 'karela', 'bitter melon', 'करेला'],
  amla: ['amla', 'amalaki', 'gooseberry', 'आंवला', 'आँवला'],
  fenugreek: ['fenugreek', 'methi', 'मेथी'],
  'bottle-gourd': ['bottle gourd', 'lauki', 'ghiya', 'dudhi', 'लौकी', 'घीया'],
  turmeric: ['turmeric', 'haldi', 'haridra', 'हल्दी'],
  ginger: ['ginger', 'adrak', 'shunthi', 'sonth', 'अदरक', 'सोंठ'],
  buttermilk: ['buttermilk', 'takra', 'chaas', 'mattha', 'छाछ', 'तक्र', 'मट्ठा'],
  curd: ['curd', 'yogurt', 'yoghurt', 'dahi', 'dadhi', 'दही'],
  spinach: ['spinach', 'palak', 'पालक'],
  pomegranate: ['pomegranate', 'anaar', 'anar', 'dadima', 'अनार'],
  almonds: ['almond', 'almonds', 'badam', 'बादाम'],
  ghee: ['ghee', 'clarified butter', 'घी'],
  cinnamon: ['cinnamon', 'dalchini', 'दालचीनी'],
  cumin: ['cumin', 'jeera', 'jira', 'जीरा'],
  'black-pepper': ['black pepper', 'kali mirch', 'pepper', 'maricha', 'काली मिर्च'],
  jaggery: ['jaggery', 'gud', 'gur', 'गुड़'],
  banana: ['banana', 'kela', 'केला'],
  'refined-snacks': ['samosa', 'pakora', 'fried', 'maida', 'junk', 'समोसा', 'मैदा', 'तला'],
  coriander: ['coriander', 'dhaniya', 'cilantro', 'धनिया'],
  flaxseed: ['flax', 'flaxseed', 'alsi', 'अलसी'],
  ragi: ['ragi', 'finger millet', 'nachni', 'रागी', 'मडुआ'],
  honey: ['honey', 'madhu', 'शहद'],
  'black-sesame': ['sesame', 'til', 'तिल'],
  fennel: ['fennel', 'saunf', 'सौंफ'],
  dates: ['date', 'dates', 'khajoor', 'खजूर'],
  pickles: ['pickle', 'pickles', 'achar', 'namkeen', 'अचार', 'नमकीन'],
  tea: ['tea', 'chai', 'caffeine', 'चाय'],
};

const CONDITION_SYNONYMS: Record<string, string[]> = {
  'type-2-diabetes': ['diabetes', 'sugar', 'diabetic', 'prameha', 'madhumeha', 'मधुमेह', 'शुगर'],
  hypertension: ['hypertension', 'blood pressure', 'high bp', 'bp', 'रक्तचाप', 'बीपी'],
  dyslipidemia: ['cholesterol', 'dyslipidemia', 'lipid', 'triglyceride', 'ldl', 'कोलेस्ट्रॉल'],
  pcos: ['pcos', 'pcod', 'polycystic', 'पीसीओएस'],
  hypothyroidism: ['thyroid', 'hypothyroid', 'hypothyroidism', 'थायरॉइड'],
  constipation: ['constipation', 'vibandha', 'stool', 'bowel', 'कब्ज', 'विबंध'],
  gerd: ['gerd', 'acid reflux', 'acidity', 'heartburn', 'amlapitta', 'reflux', 'एसिडिटी', 'अम्लपित्त', 'रिफ्लक्स'],
  'iron-deficiency-anaemia': ['anaemia', 'anemia', 'iron', 'hemoglobin', 'pandu', 'एनीमिया', 'रक्ताल्पता', 'आयरन'],
};

const CONCEPT_SYNONYMS: Record<string, string[]> = {
  'pathya-apathya': ['pathya', 'apathya', 'पथ्य', 'अपथ्य'],
  rasa: ['rasa', 'six tastes', 'shad rasa', 'रस', 'षड्रस'],
  guna: ['guna', 'laghu', 'guru', 'ruksha', 'snigdha', 'गुण'],
  virya: ['virya', 'ushna', 'shita', 'potency', 'वीर्य'],
  vipaka: ['vipaka', 'post-digestive', 'विपाक'],
  agni: ['agni', 'ama', 'digestive fire', 'अग्नि', 'आम'],
  prakriti: ['prakriti', 'dosha', 'vata', 'pitta', 'kapha', 'प्रकृति'],
  ritu: ['ritu', 'ritucharya', 'season', 'seasonal', 'ऋतु'],
};

function containsDevanagari(text: string): boolean {
  return /[\u0900-\u097F]/.test(text);
}

function getReferenceNames(ids: string[], lang: Language): string[] {
  return referencesData.filter((r) => ids.includes(r.id)).map((r) => r.title[lang]);
}

function extractLocalLinksAndRefs(query: string, lang: Language) {
  const lower = query.toLowerCase();
  const matchedFoodIds = Object.entries(FOOD_SYNONYMS)
    .filter(([, words]) => words.some((w) => lower.includes(w)))
    .map(([id]) => id);

  const matchedConditionSlugs = Object.entries(CONDITION_SYNONYMS)
    .filter(([, words]) => words.some((w) => lower.includes(w)))
    .map(([slug]) => slug);

  const matchedConceptIds = Object.entries(CONCEPT_SYNONYMS)
    .filter(([, words]) => words.some((w) => lower.includes(w)))
    .map(([id]) => id);

  const citations: { label: string; linkTo: string }[] = [];
  const refIdSet = new Set<string>();

  for (const slug of matchedConditionSlugs.slice(0, 2)) {
    const cond = conditionsData.find((c) => c.slug === slug);
    if (cond) {
      citations.push({ label: cond.name[lang], linkTo: `/conditions/${cond.slug}` });
      cond.referenceIds.forEach((id) => refIdSet.add(id));
    }
  }

  for (const fid of matchedFoodIds.slice(0, 2)) {
    const food = foodsData.find((f) => f.id === fid);
    if (food) {
      citations.push({
        label: lang === 'hi' ? `${food.name.hi} की तुलना करें` : `Compare ${food.name.en}`,
        linkTo: `/compare?a=${food.id}`,
      });
      food.referenceIds.forEach((id) => refIdSet.add(id));
    }
  }

  if (matchedFoodIds.length > 0 && matchedConditionSlugs.length > 0) {
    citations.push({
      label: lang === 'hi' ? 'आहार कोश में फ़िल्टर करें' : 'Open Food Explorer',
      linkTo: `/foods?condition=${matchedConditionSlugs[0]}`,
    });
  } else if (matchedConceptIds.length > 0) {
    citations.push({
      label: lang === 'hi' ? 'आयुर्वेद ज्ञान पढ़ें' : 'Learn Ayurveda',
      linkTo: '/learn',
    });
    refIdSet.add('ref-charaka');
    refIdSet.add('ref-ashtanga');
  }

  return {
    matchedFoodIds,
    matchedConditionSlugs,
    matchedConceptIds,
    citations,
    references: getReferenceNames([...refIdSet], lang),
  };
}

function buildCompactKnowledgeContext(): string {
  const conditionsSummary = conditionsData
    .map((c) => {
      const pathya = c.pathyaFoods.map((p) => p.foodId).join(', ');
      const apathya = c.apathyaFoods.map((a) => a.foodId).join(', ');
      const ctx = c.contextDependentFoods.map((x) => x.foodId).join(', ');
      return `- ${c.name.en} (${c.name.hi}) [${c.ayurvedicLensTerm.en}]: ${c.introduction.en} | Pathya: ${pathya} | Apathya: ${apathya} | Context: ${ctx} | Ayurvedic note: ${c.ayurvedicPerspective.summary.en} (${c.ayurvedicPerspective.classicalDisclaimer.en}) | Modern note: ${c.modernNutritionPerspective.summary.en}`;
    })
    .join('\n');

  const foodsSummary = foodsData
    .map((f) => {
      const condNotes = Object.values(f.conditionGuidance)
        .filter(Boolean)
        .map((g) => `${g!.conditionSlug}=${g!.classification} (${g!.explanation.en})`)
        .join('; ');
      return `- ${f.id} | ${f.name.en} (${f.name.hi}, ${f.sanskritOrBotanical}): Rasa=${f.ayurvedicProperties.rasa.en}; Guna=${f.ayurvedicProperties.guna.en}; Virya=${f.ayurvedicProperties.virya.en}; Vipaka=${f.ayurvedicProperties.vipaka.en}; Nutrition(${f.modernNutrition.servingBasis.en}): ${f.modernNutrition.calories}, Carb ${f.modernNutrition.carbohydrates}, Fiber ${f.modernNutrition.fiber}, Protein ${f.modernNutrition.protein}; Prep: ${f.preparationAndQuantity.en}; Conditions: [${condNotes}]`;
    })
    .join('\n');

  const conceptsSummary = ayurvedaConceptsData
    .map((k) => `- ${k.title.en} (${k.title.hi}): ${k.summary.en} Example: ${k.kitchenExamples[0]?.en ?? ''}`)
    .join('\n');

  const refsSummary = referencesData.map((r) => `- ${r.title.en}: ${r.scopeNote.en}`).join('\n');

  return `CONDITIONS (8):\n${conditionsSummary}\n\nFOODS (${foodsData.length}):\n${foodsSummary}\n\nCONCEPTS (8):\n${conceptsSummary}\n\nREFERENCES:\n${refsSummary}`;
}

const COMPACT_KB_CONTEXT = buildCompactKnowledgeContext();

export class LocalRuleBasedChatProvider implements AyurvedaChatProvider {
  async ask(query: string, preferredLanguage: Language): Promise<ChatResponse> {
    await new Promise((res) => setTimeout(res, 180));

    const trimmed = query.trim();
    const lang: Language = containsDevanagari(trimmed) ? 'hi' : preferredLanguage;
    const lower = trimmed.toLowerCase();

    if (!trimmed) {
      return {
        mode: 'local',
        text:
          lang === 'hi'
            ? 'कृपया पथ्य–अपथ्य, किसी खाद्य पदार्थ, आयुर्वेदिक शब्द या सूचीबद्ध स्वास्थ्य स्थिति के बारे में अपना प्रश्न लिखें।'
            : 'Please enter a question about Pathya–Apathya, a catalogued food, an Ayurvedic term, or one of the eight everyday conditions.',
      };
    }

    if (MEDICAL_SAFETY_KEYWORDS.some((kw) => lower.includes(kw))) {
      return {
        mode: 'local',
        isSafetyNotice: true,
        text:
          lang === 'hi'
            ? 'शैक्षिक सीमा सूचना: मैं रोगों का निदान नहीं कर सकता, दवाइयाँ या उनकी खुराक नहीं लिख सकता, व्यक्तिगत चिकित्सीय आहार योजना नहीं बना सकता, और न ही निर्धारित दवाओं को बंद करने या बदलने की सलाह दे सकता हूँ। कृपया अपने चिकित्सक या योग्य आयुर्वेदिक वैद्य से परामर्श लें।'
            : 'Educational Boundary Notice: I cannot diagnose medical conditions, prescribe treatments or dosages, build a personalized clinical diet plan, or advise stopping or changing prescribed medicines. Please consult a qualified physician or registered Ayurvedic practitioner for medical care.',
      };
    }

    const { matchedFoodIds, matchedConditionSlugs, matchedConceptIds, citations, references } =
      extractLocalLinksAndRefs(trimmed, lang);

    if (matchedFoodIds.length > 0 && matchedConditionSlugs.length > 0) {
      const food = foodsData.find((f) => f.id === matchedFoodIds[0]);
      const cond = conditionsData.find((c) => c.slug === matchedConditionSlugs[0]);
      if (food && cond) {
        const guidance = food.conditionGuidance[cond.slug];
        if (guidance) {
          const badgeLabel =
            guidance.classification === 'pathya'
              ? lang === 'hi'
                ? 'पथ्य (अनुकूल)'
                : 'Pathya (Supportive)'
              : guidance.classification === 'apathya'
              ? lang === 'hi'
                ? 'अपथ्य (प्रतिकूल/सीमित)'
                : 'Apathya (Unsuitable / Minimized)'
              : lang === 'hi'
              ? 'परिस्थिति-आधारित'
              : 'Context-Dependent';

          return {
            mode: 'local',
            text:
              lang === 'hi'
                ? `${cond.name.hi} के संदर्भ में ${food.name.hi} का वर्गीकरण: ${badgeLabel}।\n\n• कारण: ${guidance.explanation.hi}\n• आयुर्वेदिक गुण: रस — ${food.ayurvedicProperties.rasa.hi}; वीर्य — ${food.ayurvedicProperties.virya.hi}; विपाक — ${food.ayurvedicProperties.vipaka.hi}।\n• तैयारी एवं मात्रा: ${food.preparationAndQuantity.hi}`
                : `For ${cond.name.en}, ${food.name.en} is classified as ${badgeLabel}.\n\n• Why: ${guidance.explanation.en}\n• Ayurvedic profile: Rasa — ${food.ayurvedicProperties.rasa.en}; Virya — ${food.ayurvedicProperties.virya.en}; Vipaka — ${food.ayurvedicProperties.vipaka.en}.\n• Preparation & portion: ${food.preparationAndQuantity.en}`,
            citations,
            references,
          };
        }

        return {
          mode: 'local',
          text:
            lang === 'hi'
              ? `हमारे स्थानीय ज्ञान कोष में ${cond.name.hi} के अंतर्गत ${food.name.hi} का विशिष्ट वर्गीकरण दर्ज नहीं है। सामान्य तौर पर: ${food.shortSummary.hi}`
              : `Our local knowledge base does not have a condition-specific override for ${food.name.en} under ${cond.name.en}. Generally: ${food.shortSummary.en}`,
          citations,
          references,
        };
      }
    }

    if (matchedFoodIds.length > 0) {
      const food = foodsData.find((f) => f.id === matchedFoodIds[0]);
      if (food) {
        return {
          mode: 'local',
          text:
            lang === 'hi'
              ? `${food.name.hi} (${food.sanskritOrBotanical})\n\n${food.shortSummary.hi}\n\n• आयुर्वेदिक गुण: रस — ${food.ayurvedicProperties.rasa.hi} | गुण — ${food.ayurvedicProperties.guna.hi} | वीर्य — ${food.ayurvedicProperties.virya.hi} | विपाक — ${food.ayurvedicProperties.vipaka.hi}\n• पोषण (${food.modernNutrition.servingBasis.hi}): ${food.modernNutrition.calories}, फाइबर ${food.modernNutrition.fiber}, प्रोटीन ${food.modernNutrition.protein}\n• तैयारी: ${food.preparationAndQuantity.hi}`
              : `${food.name.en} (${food.sanskritOrBotanical})\n\n${food.shortSummary.en}\n\n• Ayurvedic Properties: Rasa — ${food.ayurvedicProperties.rasa.en} | Guna — ${food.ayurvedicProperties.guna.en} | Virya — ${food.ayurvedicProperties.virya.en} | Vipaka — ${food.ayurvedicProperties.vipaka.en}\n• Modern Nutrition (${food.modernNutrition.servingBasis.en}): ${food.modernNutrition.calories}, Fiber ${food.modernNutrition.fiber}, Protein ${food.modernNutrition.protein}\n• Preparation & portion: ${food.preparationAndQuantity.en}`,
          citations,
          references,
        };
      }
    }

    if (matchedConditionSlugs.length > 0) {
      const cond = conditionsData.find((c) => c.slug === matchedConditionSlugs[0]);
      if (cond) {
        const pathyaNames = cond.pathyaFoods
          .map((p) => foodsData.find((f) => f.id === p.foodId)?.name[lang])
          .filter(Boolean)
          .join(', ');
        const apathyaNames = cond.apathyaFoods
          .map((a) => foodsData.find((f) => f.id === a.foodId)?.name[lang])
          .filter(Boolean)
          .join(', ');

        return {
          mode: 'local',
          text:
            lang === 'hi'
              ? `${cond.name.hi} (${cond.ayurvedicLensTerm.hi})\n\n${cond.introduction.hi}\n\n• पथ्य (अनुकूल आहार): ${pathyaNames}\n• अपथ्य (सीमित/वर्जित): ${apathyaNames}\n• आयुर्वेदिक दृष्टिकोण: ${cond.ayurvedicPerspective.summary.hi}\n\n${cond.ayurvedicPerspective.classicalDisclaimer.hi}`
              : `${cond.name.en} (${cond.ayurvedicLensTerm.en})\n\n${cond.introduction.en}\n\n• Pathya (Supportive examples): ${pathyaNames}\n• Apathya (Minimized examples): ${apathyaNames}\n• Ayurvedic lens: ${cond.ayurvedicPerspective.summary.en}\n\n${cond.ayurvedicPerspective.classicalDisclaimer.en}`,
          citations,
          references,
        };
      }
    }

    if (matchedConceptIds.length > 0) {
      const concept = ayurvedaConceptsData.find((c) => c.id === matchedConceptIds[0]);
      if (concept) {
        return {
          mode: 'local',
          text:
            lang === 'hi'
              ? `${concept.title.hi} (${concept.sanskritTerm})\n\n${concept.summary.hi}\n\n${concept.deepExplanation[0].hi}\n\n• उदाहरण: ${concept.kitchenExamples[0].hi}`
              : `${concept.title.en} (${concept.sanskritTerm})\n\n${concept.summary.en}\n\n${concept.deepExplanation[0].en}\n\n• Kitchen example: ${concept.kitchenExamples[0].en}`,
          citations,
          references,
        };
      }
    }

    if (['hello', 'hi', 'namaste', 'help', 'what can you', 'नमस्ते', 'मदद'].some((g) => lower.includes(g))) {
      return {
        mode: 'local',
        text:
          lang === 'hi'
            ? `नमस्ते! मैं पथ्य–अपथ्य के स्थानीय शैक्षिक ज्ञान कोष से उत्तर देता हूँ। आप मुझसे आठ स्थितियों, ${foodsData.length} खाद्य पदार्थों और रस, गुण, वीर्य, विपाक, अग्नि व ऋतुचर्या के बारे में पूछ सकते हैं।`
            : `Namaste! I answer from the verified PATHYA–APATHYA knowledge base covering 8 everyday conditions, ${foodsData.length} foods, and core concepts like Pathya, Rasa, Guna, Virya, Vipaka, Agni, Prakriti, and Ritucharya.`,
      };
    }

    return {
      mode: 'local',
      isOutOfScope: true,
      text:
        lang === 'hi'
          ? `यह विषय या प्रश्न मेरे वर्तमान स्थानीय शैक्षिक ज्ञान कोष में उपलब्ध नहीं है। मैं अनुमान लगाकर उत्तर नहीं देता। आप हमारे 8 प्रलेखित विकारों, ${foodsData.length} खाद्य पदार्थों या पथ्य–अपथ्य, रस, गुण, वीर्य, विपाक व अग्नि के बारे में पूछ सकते हैं।`
          : `This topic or specific item is outside my current local educational knowledge base, and I do not invent unverified answers. Please ask about our 8 documented conditions, ${foodsData.length} catalogued foods, or core concepts like Pathya, Rasa, Guna, Virya, Vipaka, Agni, Prakriti, and Ritu.`,
      citations: [
        { label: lang === 'hi' ? 'स्वास्थ्य स्थितियाँ' : 'Browse Conditions', linkTo: '/conditions' },
        { label: lang === 'hi' ? 'आहार कोश' : 'Browse Foods', linkTo: '/foods' },
      ],
    };
  }
}

export class GeminiGroundedChatProvider implements AyurvedaChatProvider {
  private readonly apiKey: string;
  private readonly fallback = new LocalRuleBasedChatProvider();

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async ask(
    query: string,
    preferredLanguage: Language,
    history: ChatMessage[] = []
  ): Promise<ChatResponse> {
    const trimmed = query.trim();
    const lang: Language = containsDevanagari(trimmed) ? 'hi' : preferredLanguage;
    const lower = trimmed.toLowerCase();

    if (!trimmed) {
      return this.fallback.ask(query, preferredLanguage);
    }

    // Always enforce deterministic medical safety boundary before external LLM call
    if (MEDICAL_SAFETY_KEYWORDS.some((kw) => lower.includes(kw))) {
      return this.fallback.ask(query, preferredLanguage);
    }

    const { citations, references } = extractLocalLinksAndRefs(trimmed, lang);

    const systemInstruction = [
      'You are the PATHYA-APATHYA Educational Assistant, an articulate Ayurvedic and nutritional educator bridging classical Pathya-Apathya principles with modern nutrition.',
      `Reply in ${lang === 'hi' ? 'clear, natural Hindi (Devanagari script)' : 'clear, warm, insightful English'}.`,
      'GUIDELINES:',
      '1. Prioritize the PATHYA-APATHYA Knowledge Base below whenever the user asks about our 8 conditions, catalogued foods, or core Ayurvedic concepts—explicitly naming Pathya, Apathya, or Context-Dependent status, Rasa/Guna/Virya/Vipaka, and practical preparation/timing tips.',
      '2. If the user asks about an everyday food, drink, spice, or habit not explicitly detailed in the Knowledge Base (e.g., coffee, rice, garlic, coconut water, sleeping after lunch), answer directly and helpfully using established Ayurvedic reasoning (Rasa, Guna, Virya, Vipaka, Agni, Kala/timing) alongside mainstream modern nutrition—briefly noting it is general educational synthesis beyond the 29-food catalog rather than refusing to answer.',
      '3. Only decline if the request asks for medical diagnosis, treatment prescriptions, medication dosages, stopping/changing prescribed medicines, or unverified obscure claims.',
      '4. NEVER invent Sanskrit shloka numbers, book chapter numbers, page numbers, or research DOIs.',
      '5. Keep answers concise, engaging, and structured with clean short bullet points and **bold** headings where helpful.',
      '',
      'KNOWLEDGE BASE:',
      COMPACT_KB_CONTEXT,
    ].join('\n');

    const recentTurns = history
      .filter((m) => m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }],
      }));

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          this.apiKey
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemInstruction }],
            },
            contents: [
              ...recentTurns,
              {
                role: 'user',
                parts: [{ text: trimmed }],
              },
            ],
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 650,
            },
          }),
        }
      );

      if (!response.ok) {
        return this.fallback.ask(query, preferredLanguage);
      }

      const data = (await response.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };

      const text = data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? '')
        .join('')
        .trim();

      if (!text) {
        return this.fallback.ask(query, preferredLanguage);
      }

      return {
        mode: 'gemini',
        text,
        citations: citations.length > 0 ? citations : undefined,
        references: references.length > 0 ? references : undefined,
      };
    } catch {
      return this.fallback.ask(query, preferredLanguage);
    }
  }
}

const geminiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();

export const isGeminiConfigured = Boolean(geminiKey);

export const ayurvedaChatService: AyurvedaChatProvider = geminiKey
  ? new GeminiGroundedChatProvider(geminiKey)
  : new LocalRuleBasedChatProvider();

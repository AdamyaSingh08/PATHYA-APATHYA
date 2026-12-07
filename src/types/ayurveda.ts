export type Language = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export type Classification = 'pathya' | 'apathya' | 'context';

export type ConditionSlug =
  | 'type-2-diabetes'
  | 'hypertension'
  | 'dyslipidemia'
  | 'pcos'
  | 'hypothyroidism'
  | 'constipation'
  | 'gerd'
  | 'iron-deficiency-anaemia';

export type ConditionCategory =
  | 'metabolic'
  | 'cardiovascular'
  | 'endocrine'
  | 'digestive'
  | 'hematological';

export interface ConditionFoodNote {
  foodId: string;
  note: BilingualText;
}

export interface Condition {
  slug: ConditionSlug;
  name: BilingualText;
  ayurvedicLensTerm: BilingualText;
  category: ConditionCategory;
  categoryLabel: BilingualText;
  tagline: BilingualText;
  introduction: BilingualText;
  generalDietaryConsiderations: BilingualText[];
  pathyaFoods: ConditionFoodNote[];
  apathyaFoods: ConditionFoodNote[];
  contextDependentFoods: ConditionFoodNote[];
  ayurvedicPerspective: {
    summary: BilingualText;
    classicalDisclaimer: BilingualText;
    keyQualitiesFavoured: BilingualText[];
    keyQualitiesAvoided: BilingualText[];
  };
  modernNutritionPerspective: {
    summary: BilingualText;
    keyDietaryTargets: BilingualText[];
  };
  lifestyleConsiderations: BilingualText[];
  referenceIds: string[];
  featuredFoodId: string;
}

export type FoodCategory =
  | 'grains'
  | 'legumes'
  | 'vegetables'
  | 'fruits'
  | 'spices'
  | 'dairy'
  | 'nuts-seeds'
  | 'sweeteners-beverages';

export interface FoodConditionGuidance {
  conditionSlug: ConditionSlug;
  classification: Classification;
  explanation: BilingualText;
  preparationTip?: BilingualText;
}

export interface FoodItem {
  id: string;
  name: BilingualText;
  hindiScript: string;
  sanskritOrBotanical: string;
  category: FoodCategory;
  categoryLabel: BilingualText;
  image: string;
  imageAlt: BilingualText;
  generalClassification: Classification;
  shortSummary: BilingualText;
  ayurvedicProperties: {
    rasa: BilingualText;
    guna: BilingualText;
    virya: BilingualText;
    vipaka: BilingualText;
    doshaNote: BilingualText;
    propertyBasis: BilingualText;
  };
  modernNutrition: {
    servingBasis: BilingualText;
    calories: string;
    carbohydrates: string;
    fiber: string;
    protein: string;
    fat: string;
    keyMicronutrients: BilingualText;
  };
  preparationAndQuantity: BilingualText;
  conditionGuidance: Partial<Record<ConditionSlug, FoodConditionGuidance>>;
  referenceIds: string[];
}

export interface AyurvedaConcept {
  id: string;
  order: string;
  title: BilingualText;
  sanskritTerm: string;
  subtitle: BilingualText;
  summary: BilingualText;
  deepExplanation: BilingualText[];
  kitchenExamples: BilingualText[];
  modernBridge: BilingualText;
}

export interface MealItem {
  slot: 'morning' | 'breakfast' | 'lunch' | 'evening' | 'dinner';
  slotLabel: BilingualText;
  title: BilingualText;
  components: BilingualText[];
  ayurvedicRationale: BilingualText;
  modernRationale: BilingualText;
}

export interface SampleMealPlan {
  conditionSlug: ConditionSlug;
  editorialNote: BilingualText;
  hydrationTip: BilingualText;
  foodsMinimized: BilingualText[];
  meals: MealItem[];
}

export interface QuizQuestion {
  id: string;
  topic: BilingualText;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
  sourceNote: BilingualText;
}

export interface ReferenceSource {
  id: string;
  type: 'classical' | 'modern' | 'editorial';
  title: BilingualText;
  authorOrBody: BilingualText;
  scopeNote: BilingualText;
  verificationNote: BilingualText;
  url?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citations?: { label: string; linkTo: string }[];
  references?: string[];
  isSafetyNotice?: boolean;
  isOutOfScope?: boolean;
}

import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Compass,
  Calendar,
  BookOpen,
  Sparkles,
  HeartPulse,
  UtensilsCrossed,
} from 'lucide-react';
import type { FoodItem } from '../types/ayurveda';
import { conditionsData } from '../data/conditions';
import { foodsData } from '../data/foods';
import { referencesData } from '../data/references';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { FoodDetailModal } from '../components/FoodDetailModal';

export const ConditionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [foodFilter, setFoodFilter] = useState<'all' | 'pathya' | 'apathya' | 'context'>('all');
  const [foodSearch, setFoodSearch] = useState('');

  const condition = conditionsData.find((c) => c.slug === slug);

  if (!condition) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="font-editorial text-3xl font-semibold text-[#222B29]">
          {lang === 'hi' ? 'स्वास्थ्य स्थिति नहीं मिली' : 'Condition Not Found'}
        </h1>
        <p className="text-sm text-[#4B5854]">
          {lang === 'hi'
            ? 'कृपया उपलब्ध स्वास्थ्य स्थितियों की सूची से चुनें।'
            : 'Please choose one of the eight everyday conditions from the directory.'}
        </p>
        <Link
          to="/conditions"
          className="inline-flex items-center gap-2 rounded-md bg-[#1A5653] px-4 py-2 text-sm text-[#F9F6EE]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t(uiTranslations.nav.conditions)}</span>
        </Link>
      </div>
    );
  }

  const refs = referencesData.filter((r) => condition.referenceIds.includes(r.id));

  const matchesFoodSearch = (foodId: string) => {
    const q = foodSearch.trim().toLowerCase();
    if (!q) return true;
    const f = foodsData.find((item) => item.id === foodId);
    if (!f) return false;
    return (
      f.name.en.toLowerCase().includes(q) ||
      f.name.hi.toLowerCase().includes(q) ||
      f.hindiScript.toLowerCase().includes(q)
    );
  };

  const renderFoodList = (
    items: typeof condition.pathyaFoods,
    tone: 'pathya' | 'apathya' | 'context'
  ) => {
    const filteredItems = items.filter((entry) => matchesFoodSearch(entry.foodId));
    const borderTone =
      tone === 'pathya'
        ? 'border-[#86EFAC] bg-[#FFFFFF]'
        : tone === 'apathya'
        ? 'border-[#FCA5A5] bg-[#FFFFFF]'
        : 'border-[#FCD34D] bg-[#FFFFFF]';

    if (filteredItems.length === 0) {
      return (
        <p className="text-xs text-[#6B7873] italic">
          {lang === 'hi' ? 'खोज से मेल खाने वाला कोई भोजन नहीं।' : 'No foods in this group match your search.'}
        </p>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {filteredItems.map((entry) => {
          const food = foodsData.find((f) => f.id === entry.foodId);
          if (!food) return null;
          return (
            <button
              key={entry.foodId}
              type="button"
              onClick={() => setSelectedFood(food)}
              className={`text-left rounded-lg border p-3.5 flex items-start gap-3.5 hover:border-[#1A5653] transition-colors cursor-pointer ${borderTone}`}
            >
              <img
                src={food.image}
                alt={t(food.imageAlt)}
                className="w-16 h-16 rounded object-cover border border-[#DCE3DD] shrink-0 bg-[#E8F2EB]"
              />
              <div className="space-y-1">
                <div className="font-semibold text-sm text-[#222B29] group-hover:text-[#1A5653]">
                  {t(food.name)}
                </div>
                <p className="text-xs text-[#4B5854] leading-relaxed">{t(entry.note)}</p>
                <span className="inline-block text-[11px] font-medium text-[#1A5653]">
                  {lang === 'hi' ? 'विवरण देखें →' : 'Inspect food dossier →'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
      {/* Breadcrumb + Title */}
      <div className="space-y-4 border-b border-[#DCE3DD] pb-8">
        <Link
          to="/conditions"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A5653] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t(uiTranslations.nav.conditions)}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="rounded bg-[#E8F2EB] px-2.5 py-1 font-semibold text-[#1A5653] uppercase tracking-wider">
            {t(condition.categoryLabel)}
          </span>
          <span className="text-[#6B7873]">{t(condition.ayurvedicLensTerm)}</span>
        </div>

        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#222B29]">
          {t(condition.name)}
        </h1>
        <p className="text-base sm:text-lg text-[#4B5854] leading-relaxed max-w-3xl">
          {t(condition.introduction)}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to={`/foods?condition=${condition.slug}`}
            className="inline-flex items-center gap-2 rounded-md bg-[#1A5653] px-4 py-2 text-xs sm:text-sm font-medium text-[#F9F6EE] hover:bg-[#13413F] transition-colors"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>
              {lang === 'hi' ? 'आहार कोश में फ़िल्टर करें' : 'Filter Foods for This Condition'}
            </span>
          </Link>
          <Link
            to={`/meal-planner?condition=${condition.slug}`}
            className="inline-flex items-center gap-2 rounded-md border border-[#1A5653] bg-[#FFFFFF] px-4 py-2 text-xs sm:text-sm font-medium text-[#1A5653] hover:bg-[#E8F2EB] transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>
              {lang === 'hi' ? 'नमूना आहार योजना देखें' : 'View Illustrative Meal Plan'}
            </span>
          </Link>
        </div>
      </div>

      {/* General Dietary Considerations */}
      <section className="editorial-card p-6 space-y-3">
        <h2 className="font-editorial text-2xl font-semibold text-[#222B29]">
          {lang === 'hi' ? 'सामान्य आहार विचार' : 'General Dietary Considerations'}
        </h2>
        <ul className="space-y-2.5 text-sm text-[#4B5854]">
          {condition.generalDietaryConsiderations.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-[#1A5653] font-semibold mt-1">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="leading-relaxed">{t(item)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Pathya / Apathya / Context-dependent Foods Explorer inside Condition */}
      <section className="space-y-6">
        <div className="editorial-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F7EFE0]/45">
          <div className="flex flex-wrap gap-2">
            {([
              { id: 'all', en: 'All Foods', hi: 'सभी आहार' },
              { id: 'pathya', en: `Pathya (${condition.pathyaFoods.length})`, hi: `पथ्य (${condition.pathyaFoods.length})` },
              { id: 'apathya', en: `Apathya (${condition.apathyaFoods.length})`, hi: `अपथ्य (${condition.apathyaFoods.length})` },
              { id: 'context', en: `Context (${condition.contextDependentFoods.length})`, hi: `संदर्भ (${condition.contextDependentFoods.length})` },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFoodFilter(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  foodFilter === tab.id
                    ? 'bg-[#1A5653] text-[#FFFFFF]'
                    : 'border border-[#DCE3DD] bg-[#FFFFFF] text-[#4B5854] hover:border-[#1A5653]/50'
                }`}
              >
                {lang === 'hi' ? tab.hi : tab.en}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={foodSearch}
            onChange={(e) => setFoodSearch(e.target.value)}
            placeholder={lang === 'hi' ? 'इस स्थिति में भोजन खोजें...' : 'Search foods in this condition...'}
            className="rounded-lg border border-[#DCE3DD] bg-[#FFFFFF] px-3.5 py-2 text-xs sm:text-sm text-[#222B29] focus:border-[#1A5653] focus:outline-none sm:w-64"
          />
        </div>

        {(foodFilter === 'all' || foodFilter === 'pathya') && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#166534]">
              <CheckCircle2 className="w-5 h-5" />
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#222B29]">
                {lang === 'hi' ? 'पथ्य आहार (अनुकूल खाद्य पदार्थ)' : 'Pathya Foods (Supportive Choices)'}
              </h2>
            </div>
            {renderFoodList(condition.pathyaFoods, 'pathya')}
          </div>
        )}

        {(foodFilter === 'all' || foodFilter === 'apathya') && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#B94E3E]">
              <AlertTriangle className="w-5 h-5" />
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#222B29]">
                {lang === 'hi' ? 'अपथ्य आहार (सीमित या वर्जित)' : 'Apathya Foods (Discouraged / Minimized)'}
              </h2>
            </div>
            {renderFoodList(condition.apathyaFoods, 'apathya')}
          </div>
        )}

        {(foodFilter === 'all' || foodFilter === 'context') && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#9E5E16]">
              <Compass className="w-5 h-5" />
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#222B29]">
                {lang === 'hi'
                  ? 'परिस्थिति-आधारित आहार (मात्रा व विधि पर निर्भर)'
                  : 'Context-Dependent Foods (Depends on Prep, Portion & Timing)'}
              </h2>
            </div>
            {renderFoodList(condition.contextDependentFoods, 'context')}
          </div>
        )}
      </section>

      {/* Ayurvedic vs Modern Nutrition Perspectives */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="editorial-card p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-[#DCE3DD] pb-3">
            <Sparkles className="w-4.5 h-4.5 text-[#1A5653]" />
            <h2 className="font-editorial text-2xl font-semibold text-[#1A5653]">
              {lang === 'hi' ? 'आयुर्वेदिक दृष्टिकोण' : 'Ayurvedic Perspective'}
            </h2>
          </div>
          <p className="text-sm text-[#4B5854] leading-relaxed">
            {t(condition.ayurvedicPerspective.summary)}
          </p>
          <div className="space-y-2 text-xs">
            <div>
              <span className="font-semibold text-[#1A5653] block mb-1">
                {lang === 'hi' ? 'अनुकूल गुण:' : 'Qualities Favoured:'}
              </span>
              <ul className="list-disc pl-4 space-y-1 text-[#4B5854]">
                {condition.ayurvedicPerspective.keyQualitiesFavoured.map((q, i) => (
                  <li key={i}>{t(q)}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="font-semibold text-[#B94E3E] block mb-1">
                {lang === 'hi' ? 'त्याज्य गुण:' : 'Qualities Minimized:'}
              </span>
              <ul className="list-disc pl-4 space-y-1 text-[#4B5854]">
                {condition.ayurvedicPerspective.keyQualitiesAvoided.map((q, i) => (
                  <li key={i}>{t(q)}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded bg-[#E8F2EB] p-3 text-xs text-[#4B5854] border border-[#DCE3DD]">
            {t(condition.ayurvedicPerspective.classicalDisclaimer)}
          </div>
        </div>

        <div className="editorial-card p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-[#DCE3DD] pb-3">
            <HeartPulse className="w-4.5 h-4.5 text-[#3B5978]" />
            <h2 className="font-editorial text-2xl font-semibold text-[#222B29]">
              {lang === 'hi' ? 'आधुनिक पोषण दृष्टिकोण' : 'Modern Nutrition Perspective'}
            </h2>
          </div>
          <p className="text-sm text-[#4B5854] leading-relaxed">
            {t(condition.modernNutritionPerspective.summary)}
          </p>
          <div className="space-y-1.5 text-xs">
            <span className="font-semibold text-[#222B29] block">
              {lang === 'hi' ? 'प्रमुख पोषण लक्ष्य:' : 'Key Nutritional Priorities:'}
            </span>
            <ul className="list-disc pl-4 space-y-1.5 text-[#4B5854]">
              {condition.modernNutritionPerspective.keyDietaryTargets.map((item, i) => (
                <li key={i}>{t(item)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Lifestyle Considerations */}
      <section className="editorial-card-muted p-6 space-y-3">
        <h2 className="font-editorial text-2xl font-semibold text-[#222B29]">
          {lang === 'hi' ? 'जीवनशैली एवं दिनचर्या विचार' : 'Lifestyle & Daily Rhythm (Vihara)'}
        </h2>
        <ul className="space-y-2 text-sm text-[#4B5854]">
          {condition.lifestyleConsiderations.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1A5653] mt-2 shrink-0" />
              <span>{t(item)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* References & Sources */}
      <section className="border-t border-[#DCE3DD] pt-6 space-y-3">
        <div className="flex items-center gap-2 text-[#222B29]">
          <BookOpen className="w-4 h-4 text-[#1A5653]" />
          <h2 className="font-editorial text-xl font-semibold">
            {lang === 'hi' ? 'संदर्भ एवं स्रोत' : 'References & Sources'}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {refs.map((ref) => (
            <div key={ref.id} className="rounded border border-[#DCE3DD] bg-[#FFFFFF] p-3 space-y-1">
              <div className="font-semibold text-[#222B29]">{t(ref.title)}</div>
              <div className="text-[#6B7873]">{t(ref.verificationNote)}</div>
            </div>
          ))}
        </div>
        <Link to="/references" className="inline-block text-xs font-medium text-[#1A5653] hover:underline">
          {lang === 'hi' ? 'पूर्ण संदर्भ ग्रंथ सूची देखें →' : 'View complete bibliography & editorial notes →'}
        </Link>
      </section>

      <DisclaimerBanner />
      <FoodDetailModal food={selectedFood} onClose={() => setSelectedFood(null)} />
    </div>
  );
};

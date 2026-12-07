import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, RotateCcw, SlidersHorizontal, ArrowLeftRight } from 'lucide-react';
import type { Classification, ConditionSlug, FoodCategory, FoodItem } from '../types/ayurveda';
import { foodsData } from '../data/foods';
import { conditionsData } from '../data/conditions';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations';
import { ClassificationBadge } from '../components/ClassificationBadge';
import { FoodDetailModal } from '../components/FoodDetailModal';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { Link } from 'react-router-dom';

export const FoodExplorerPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCondition = (searchParams.get('condition') as ConditionSlug | null) || 'all';
  const [selectedCondition, setSelectedCondition] = useState<'all' | ConditionSlug>(initialCondition);
  const [selectedCategory, setSelectedCategory] = useState<'all' | FoodCategory>('all');
  const [selectedClassification, setSelectedClassification] = useState<'all' | Classification>('all');
  const [search, setSearch] = useState('');
  const [activeFood, setActiveFood] = useState<FoodItem | null>(null);

  useEffect(() => {
    const paramCond = searchParams.get('condition') as ConditionSlug | null;
    if (paramCond && conditionsData.some((c) => c.slug === paramCond)) {
      setSelectedCondition(paramCond);
    }
  }, [searchParams]);

  const handleConditionChange = (val: 'all' | ConditionSlug) => {
    setSelectedCondition(val);
    if (val === 'all') {
      searchParams.delete('condition');
    } else {
      searchParams.set('condition', val);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const categories: { value: 'all' | FoodCategory; en: string; hi: string }[] = [
    { value: 'all', en: 'All Categories', hi: 'सभी श्रेणियाँ' },
    { value: 'grains', en: 'Grains & Millets', hi: 'अनाज एवं मोटे अनाज' },
    { value: 'legumes', en: 'Legumes & Pulses', hi: 'दालें एवं फलियां' },
    { value: 'vegetables', en: 'Vegetables', hi: 'सब्ज़ियाँ' },
    { value: 'fruits', en: 'Fruits', hi: 'फल' },
    { value: 'spices', en: 'Spices & Herbs', hi: 'मसाले एवं जड़ी-बूटियाँ' },
    { value: 'dairy', en: 'Dairy & Fats', hi: 'दुग्ध उत्पाद एवं वसा' },
    { value: 'nuts-seeds', en: 'Nuts & Seeds', hi: 'मेवे एवं बीज' },
    { value: 'sweeteners-beverages', en: 'Sweeteners & Condiments', hi: 'मीठे व अचार-पेय' },
  ];

  const filteredFoods = useMemo(() => {
    const q = search.trim().toLowerCase();

    return foodsData
      .map((food) => {
        const condGuidance =
          selectedCondition !== 'all' ? food.conditionGuidance[selectedCondition] : undefined;

        const effectiveClassification: Classification = condGuidance
          ? condGuidance.classification
          : food.generalClassification;

        return { food, condGuidance, effectiveClassification };
      })
      .filter(({ food, condGuidance, effectiveClassification }) => {
        if (selectedCondition !== 'all' && !condGuidance) return false;
        if (selectedCategory !== 'all' && food.category !== selectedCategory) return false;
        if (selectedClassification !== 'all' && effectiveClassification !== selectedClassification) {
          return false;
        }
        if (!q) return true;
        return (
          food.name.en.toLowerCase().includes(q) ||
          food.name.hi.toLowerCase().includes(q) ||
          food.hindiScript.toLowerCase().includes(q) ||
          food.sanskritOrBotanical.toLowerCase().includes(q) ||
          food.ayurvedicProperties.rasa.en.toLowerCase().includes(q) ||
          food.modernNutrition.keyMicronutrients.en.toLowerCase().includes(q) ||
          food.shortSummary.en.toLowerCase().includes(q)
        );
      });
  }, [selectedCondition, selectedCategory, selectedClassification, search]);

  const activeConditionObj =
    selectedCondition !== 'all'
      ? conditionsData.find((c) => c.slug === selectedCondition)
      : undefined;

  const resetAll = () => {
    setSearch('');
    setSelectedCategory('all');
    setSelectedClassification('all');
    handleConditionChange('all');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Page Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs uppercase tracking-[0.16em] text-[#4E7A5B] font-semibold">
            {lang === 'hi' ? 'स्मार्ट आहार डेटाबेस' : 'Smart Food Explorer'}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#222B29]">
            {t(uiTranslations.nav.foods)}
          </h1>
          <p className="text-sm sm:text-base text-[#4B5854]">
            {lang === 'hi'
              ? 'स्वास्थ्य स्थिति चुनें और देखें कि वही भोजन किस परिस्थिति में पथ्य, अपथ्य या संदर्भ-सापेक्ष बन जाता है।'
              : 'Select a health condition below to see how a food’s Pathya, Apathya, or Context-dependent classification shifts—alongside Rasa, Guna, Virya, Vipaka, and nutritional data.'}
          </p>
        </div>
        <Link
          to="/compare"
          className="inline-flex items-center gap-2 rounded-md border border-[#1A5653] bg-[#FFFFFF] px-4 py-2 text-xs sm:text-sm font-medium text-[#1A5653] hover:bg-[#E8F2EB] transition-colors self-start"
        >
          <ArrowLeftRight className="w-4 h-4" />
          <span>{t(uiTranslations.nav.compare)}</span>
        </Link>
      </div>

      {/* Filters Panel */}
      <div className="editorial-card p-4 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          {/* Search */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#6B7873] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t(uiTranslations.common.searchPlaceholderFoods)}
              className="w-full rounded-md border border-[#DCE3DD] bg-[#F9F6EE] pl-10 pr-4 py-2.5 text-sm text-[#222B29] placeholder:text-[#6B7873] focus:border-[#1A5653] focus:outline-none"
            />
          </div>

          {/* Health Condition Lens */}
          <div className="md:col-span-4">
            <label htmlFor="condition-select" className="sr-only">
              Filter by condition
            </label>
            <select
              id="condition-select"
              value={selectedCondition}
              onChange={(e) => handleConditionChange(e.target.value as 'all' | ConditionSlug)}
              className="w-full rounded-md border border-[#DCE3DD] bg-[#F9F6EE] px-3.5 py-2.5 text-sm text-[#222B29] focus:border-[#1A5653] focus:outline-none cursor-pointer"
            >
              <option value="all">{t(uiTranslations.common.allConditions)}</option>
              {conditionsData.map((cond) => (
                <option key={cond.slug} value={cond.slug}>
                  {t(cond.name)}
                </option>
              ))}
            </select>
          </div>

          {/* Category Select */}
          <div className="md:col-span-3">
            <label htmlFor="category-select" className="sr-only">
              Filter by category
            </label>
            <select
              id="category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as 'all' | FoodCategory)}
              className="w-full rounded-md border border-[#DCE3DD] bg-[#F9F6EE] px-3.5 py-2.5 text-sm text-[#222B29] focus:border-[#1A5653] focus:outline-none cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {lang === 'hi' ? cat.hi : cat.en}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Classification Pills + Active Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs text-[#6B7873] mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'वर्गीकरण:' : 'Classification:'}</span>
            </span>
            {(['all', 'pathya', 'apathya', 'context'] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setSelectedClassification(cls)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  selectedClassification === cls
                    ? 'bg-[#1A5653] text-[#F9F6EE]'
                    : 'border border-[#DCE3DD] bg-[#F9F6EE] text-[#4B5854] hover:border-[#1A5653]/40'
                }`}
              >
                {cls === 'all'
                  ? t(uiTranslations.common.allClassifications)
                  : t(uiTranslations.classifications[cls].short)}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-[#6B7873]">
            <span>
              {filteredFoods.length} {lang === 'hi' ? 'परिणाम' : 'items'}
            </span>
            {(search ||
              selectedCondition !== 'all' ||
              selectedCategory !== 'all' ||
              selectedClassification !== 'all') && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 text-[#1A5653] font-medium hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t(uiTranslations.common.resetFilters)}</span>
              </button>
            )}
          </div>
        </div>

        {activeConditionObj && (
          <div className="rounded-md bg-[#E8F2EB]/70 border border-[#BBD6C3] px-4 py-2.5 text-xs text-[#1A5653] flex flex-wrap items-center justify-between gap-2">
            <span>
              {lang === 'hi'
                ? `सक्रिय दृष्टिकोण: ${t(activeConditionObj.name)} — नीचे दिखाए गए वर्गीकरण इसी स्थिति के अनुसार हैं।`
                : `Active condition lens: ${t(activeConditionObj.name)} — badges and explanations below reflect this specific condition.`}
            </span>
            <Link to={`/conditions/${activeConditionObj.slug}`} className="font-semibold underline">
              {lang === 'hi' ? 'पूर्ण स्थिति मार्गदर्शिका पढ़ें →' : 'Read full condition guide →'}
            </Link>
          </div>
        )}
      </div>

      {/* Results Grid */}
      {filteredFoods.length === 0 ? (
        <div className="editorial-card p-10 text-center space-y-3">
          <p className="font-editorial text-2xl text-[#222B29]">
            {lang === 'hi' ? 'इस फ़िल्टर से मेल खाने वाला कोई भोजन नहीं मिला' : 'No foods match your current filters'}
          </p>
          <p className="text-sm text-[#4B5854]">
            {lang === 'hi'
              ? 'कृपया खोज शब्द बदलें या सभी स्थितियाँ चुनकर पुनः देखें।'
              : 'Try broadening the classification or condition filter.'}
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#1A5653] px-4 py-2 text-xs font-medium text-[#1A5653] hover:bg-[#E8F2EB] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t(uiTranslations.common.resetFilters)}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFoods.map(({ food, condGuidance, effectiveClassification }) => (
            <article
              key={food.id}
              className="editorial-card overflow-hidden flex flex-col justify-between hover:border-[#1A5653]/55 transition-colors"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#E8F2EB] overflow-hidden border-b border-[#DCE3DD]">
                  <img
                    src={food.image}
                    alt={t(food.imageAlt)}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <ClassificationBadge classification={effectiveClassification} compact />
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#6B7873]">
                      <span className="uppercase tracking-wider text-[#4E7A5B] font-semibold">
                        {t(food.categoryLabel)}
                      </span>
                      <span>{food.hindiScript}</span>
                    </div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#222B29] mt-0.5">
                      {t(food.name)}
                    </h2>
                    <p className="text-[11px] text-[#6B7873]">{food.sanskritOrBotanical}</p>
                  </div>

                  <p className="text-sm text-[#4B5854] leading-relaxed">
                    {condGuidance ? t(condGuidance.explanation) : t(food.shortSummary)}
                  </p>

                  {/* Compact Ayurvedic Properties Strip */}
                  <div className="rounded bg-[#F9F6EE] border border-[#DCE3DD] px-3 py-2 text-xs space-y-1">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#6B7873]">{lang === 'hi' ? 'रस:' : 'Rasa:'}</span>
                      <span className="text-[#222B29] font-medium text-right truncate">
                        {t(food.ayurvedicProperties.rasa)}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#6B7873]">{lang === 'hi' ? 'वीर्य:' : 'Virya:'}</span>
                      <span className="text-[#222B29] font-medium text-right truncate">
                        {t(food.ayurvedicProperties.virya)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-[#E8F2EB] text-xs">
                <span className="text-[#6B7873]">
                  {Object.keys(food.conditionGuidance).length}{' '}
                  {lang === 'hi' ? 'स्थितियाँ प्रलेखित' : 'conditions mapped'}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveFood(food)}
                  className="font-semibold text-[#1A5653] hover:underline cursor-pointer"
                >
                  {lang === 'hi' ? 'पूरा विवरण खोलें →' : 'Open Dossier →'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <DisclaimerBanner variant="compact" />
      <FoodDetailModal food={activeFood} onClose={() => setActiveFood(null)} />
    </div>
  );
};

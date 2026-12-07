import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, RotateCcw, Utensils, HeartPulse } from 'lucide-react';
import type { Classification, ConditionCategory, ConditionSlug, FoodItem } from '../types/ayurveda';
import { conditionsData } from '../data/conditions';
import { foodsData } from '../data/foods';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations';
import { ClassificationBadge } from '../components/ClassificationBadge';
import { FoodDetailModal } from '../components/FoodDetailModal';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

const CATEGORY_COLORS: Record<ConditionCategory, { pill: string; bar: string }> = {
  metabolic: {
    pill: 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]',
    bar: 'border-l-4 border-l-[#D97706]',
  },
  cardiovascular: {
    pill: 'bg-[#FFE4E6] text-[#9F1239] border-[#FDA4AF]',
    bar: 'border-l-4 border-l-[#E11D48]',
  },
  endocrine: {
    pill: 'bg-[#F3E8FF] text-[#6B21A8] border-[#D8B4FE]',
    bar: 'border-l-4 border-l-[#7C3AED]',
  },
  digestive: {
    pill: 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]',
    bar: 'border-l-4 border-l-[#16A34A]',
  },
  hematological: {
    pill: 'bg-[#FCE7F3] text-[#9D174D] border-[#F9A8D4]',
    bar: 'border-l-4 border-l-[#DB2777]',
  },
};

export const ConditionsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'guides' | 'foods'>('guides');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | ConditionCategory>('all');

  // Embedded Condition Food Explorer state
  const [foodCondition, setFoodCondition] = useState<'all' | ConditionSlug>('type-2-diabetes');
  const [foodClassFilter, setFoodClassFilter] = useState<'all' | Classification>('all');
  const [foodSearch, setFoodSearch] = useState('');
  const [modalFood, setModalFood] = useState<FoodItem | null>(null);

  const categories: { value: 'all' | ConditionCategory; labelEn: string; labelHi: string }[] = [
    { value: 'all', labelEn: 'All Conditions', labelHi: 'सभी स्थितियाँ' },
    { value: 'metabolic', labelEn: 'Metabolic', labelHi: 'चयापचय' },
    { value: 'cardiovascular', labelEn: 'Cardiovascular & Lipid', labelHi: 'हृदय एवं वसा' },
    { value: 'endocrine', labelEn: 'Endocrine', labelHi: 'अंतःस्रावी' },
    { value: 'digestive', labelEn: 'Digestive & GI', labelHi: 'पाचन संबंधी' },
    { value: 'hematological', labelEn: 'Hematological', labelHi: 'रक्त संबंधी' },
  ];

  const filteredConditions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return conditionsData.filter((cond) => {
      if (category !== 'all' && cond.category !== category) return false;
      if (!q) return true;
      return (
        cond.name.en.toLowerCase().includes(q) ||
        cond.name.hi.toLowerCase().includes(q) ||
        cond.ayurvedicLensTerm.en.toLowerCase().includes(q) ||
        cond.ayurvedicLensTerm.hi.toLowerCase().includes(q) ||
        cond.tagline.en.toLowerCase().includes(q) ||
        cond.tagline.hi.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  const filteredFoods = useMemo(() => {
    const q = foodSearch.trim().toLowerCase();
    return foodsData
      .map((food) => {
        const guidance =
          foodCondition !== 'all' ? food.conditionGuidance[foodCondition] : undefined;
        const effectiveClass: Classification = guidance
          ? guidance.classification
          : food.generalClassification;
        return { food, guidance, effectiveClass };
      })
      .filter(({ food, guidance, effectiveClass }) => {
        if (foodCondition !== 'all' && !guidance) return false;
        if (foodClassFilter !== 'all' && effectiveClass !== foodClassFilter) return false;
        if (!q) return true;
        return (
          food.name.en.toLowerCase().includes(q) ||
          food.name.hi.toLowerCase().includes(q) ||
          food.hindiScript.toLowerCase().includes(q) ||
          food.shortSummary.en.toLowerCase().includes(q)
        );
      });
  }, [foodCondition, foodClassFilter, foodSearch]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Colorful Header Banner */}
      <div className="rounded-2xl border border-[#BBD6C3] bg-gradient-to-r from-[#E8F2EB] via-[#FDF4E3] to-[#EDF3F8] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A5653] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FFFFFF]">
            <HeartPulse className="w-3.5 h-3.5" />
            {lang === 'hi' ? 'स्वास्थ्य स्थिति एवं आहार कोश' : 'Conditions & Condition Food Guide'}
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#222B29]">
            {t(uiTranslations.nav.conditions)}
          </h1>
          <p className="text-sm sm:text-base text-[#4B5854] leading-relaxed">
            {lang === 'hi'
              ? 'आठ सामान्य स्वास्थ्य स्थितियों की पूर्ण मार्गदर्शिका पढ़ें या स्थिति चुनकर सीधे उससे जुड़े पथ्य–अपथ्य खाद्य पदार्थ खोजें।'
              : 'Browse full condition guides or switch to Condition Food Explorer right here to inspect how Pathya, Apathya, and Context-dependent foods shift per disorder.'}
          </p>
        </div>

        {/* Mode Switcher: Condition Guides vs Foods by Condition */}
        <div className="inline-flex rounded-xl border border-[#DCE3DD] bg-[#FFFFFF] p-1.5 shadow-xs self-start">
          <button
            type="button"
            onClick={() => setActiveTab('guides')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'guides'
                ? 'bg-[#1A5653] text-[#FFFFFF]'
                : 'text-[#4B5854] hover:text-[#1A5653]'
            }`}
          >
            <HeartPulse className="w-4 h-4" />
            <span>{lang === 'hi' ? 'स्वास्थ्य स्थितियाँ (8)' : 'Condition Guides (8)'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('foods')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'foods'
                ? 'bg-[#C87A28] text-[#FFFFFF]'
                : 'text-[#4B5854] hover:text-[#9E5E16]'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>{lang === 'hi' ? 'स्थितियों के अनुसार आहार' : 'Foods by Condition'}</span>
          </button>
        </div>
      </div>

      {activeTab === 'guides' ? (
        <>
          {/* Search & Category Filter */}
          <div className="editorial-card p-4 sm:p-5 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6B7873] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t(uiTranslations.common.searchPlaceholderConditions)}
                className="w-full rounded-lg border border-[#DCE3DD] bg-[#F9F6EE] pl-10 pr-4 py-2.5 text-sm text-[#222B29] placeholder:text-[#6B7873] focus:border-[#1A5653] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setCategory(cat.value)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    category === cat.value
                      ? 'bg-[#1A5653] text-[#FFFFFF]'
                      : 'border border-[#DCE3DD] bg-[#F9F6EE] text-[#4B5854] hover:border-[#1A5653]/50'
                  }`}
                >
                  {lang === 'hi' ? cat.labelHi : cat.labelEn}
                </button>
              ))}
            </div>
          </div>

          {filteredConditions.length === 0 ? (
            <div className="editorial-card p-10 text-center space-y-3">
              <p className="font-editorial text-2xl text-[#222B29]">
                {lang === 'hi' ? 'कोई मिलती-जुलती स्थिति नहीं मिली' : 'No matching health conditions found'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategory('all');
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#1A5653] px-4 py-2 text-xs font-medium text-[#1A5653] hover:bg-[#E8F2EB] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t(uiTranslations.common.resetFilters)}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredConditions.map((cond) => {
                const featured = foodsData.find((f) => f.id === cond.featuredFoodId);
                const colors = CATEGORY_COLORS[cond.category];
                return (
                  <Link
                    key={cond.slug}
                    to={`/conditions/${cond.slug}`}
                    className={`group editorial-card overflow-hidden flex flex-col sm:flex-row hover:border-[#1A5653]/65 transition-all ${colors.bar}`}
                  >
                    {featured && (
                      <div className="sm:w-40 h-40 sm:h-auto shrink-0 bg-[#EDF2EE] overflow-hidden border-b sm:border-b-0 sm:border-r border-[#DCE3DD]">
                        <img
                          src={featured.image}
                          alt={t(featured.imageAlt)}
                          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${colors.pill}`}
                        >
                          {t(cond.categoryLabel)}
                        </span>
                        <h2 className="font-editorial text-2xl font-semibold text-[#222B29] group-hover:text-[#1A5653] transition-colors">
                          {t(cond.name)}
                        </h2>
                        <p className="text-xs text-[#9E5E16] font-semibold">
                          {t(cond.ayurvedicLensTerm)}
                        </p>
                        <p className="text-sm text-[#4B5854] leading-relaxed pt-0.5">
                          {t(cond.tagline)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#EDF2EE] text-xs">
                        <div className="flex items-center gap-2.5">
                          <span className="rounded bg-[#DCFCE7] px-2 py-0.5 text-[#166534] font-semibold">
                            {cond.pathyaFoods.length} {lang === 'hi' ? 'पथ्य' : 'Pathya'}
                          </span>
                          <span className="rounded bg-[#FEE2E2] px-2 py-0.5 text-[#991B1B] font-semibold">
                            {cond.apathyaFoods.length} {lang === 'hi' ? 'अपथ्य' : 'Apathya'}
                          </span>
                          <span className="rounded bg-[#FEF3C7] px-2 py-0.5 text-[#92400E] font-semibold">
                            {cond.contextDependentFoods.length} {lang === 'hi' ? 'संदर्भ' : 'Context'}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#1A5653]">
                          {t(uiTranslations.common.viewDetails)}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </>
      ) : (
        /* Embedded Food Explorer Inside Conditions */
        <div className="space-y-6">
          <div className="editorial-card p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
              <div className="md:col-span-5">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#1A5653] mb-1">
                  {lang === 'hi' ? 'स्वास्थ्य स्थिति चुनें' : 'Select Health Condition'}
                </label>
                <select
                  value={foodCondition}
                  onChange={(e) => setFoodCondition(e.target.value as 'all' | ConditionSlug)}
                  className="w-full rounded-lg border border-[#DCE3DD] bg-[#F9F6EE] px-3.5 py-2.5 text-sm text-[#222B29] focus:border-[#1A5653] focus:outline-none cursor-pointer"
                >
                  <option value="all">{t(uiTranslations.common.allConditions)}</option>
                  {conditionsData.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {t(c.name)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-7">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B5854] mb-1">
                  {lang === 'hi' ? 'भोजन खोजें' : 'Search Foods'}
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#6B7873] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={foodSearch}
                    onChange={(e) => setFoodSearch(e.target.value)}
                    placeholder={t(uiTranslations.common.searchPlaceholderFoods)}
                    className="w-full rounded-lg border border-[#DCE3DD] bg-[#F9F6EE] pl-10 pr-4 py-2.5 text-sm text-[#222B29] focus:border-[#1A5653] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {(['all', 'pathya', 'apathya', 'context'] as const).map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setFoodClassFilter(cls)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      foodClassFilter === cls
                        ? 'bg-[#1A5653] text-[#FFFFFF]'
                        : 'border border-[#DCE3DD] bg-[#F9F6EE] text-[#4B5854] hover:border-[#1A5653]/50'
                    }`}
                  >
                    {cls === 'all'
                      ? t(uiTranslations.common.allClassifications)
                      : t(uiTranslations.classifications[cls].short)}
                  </button>
                ))}
              </div>
              <span className="text-xs font-medium text-[#6B7873]">
                {filteredFoods.length} {lang === 'hi' ? 'खाद्य पदार्थ' : 'foods shown'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredFoods.map(({ food, guidance, effectiveClass }) => (
              <article
                key={food.id}
                className="editorial-card overflow-hidden flex flex-col justify-between hover:border-[#1A5653]/60 transition-colors"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#EDF2EE] overflow-hidden border-b border-[#DCE3DD]">
                    <img
                      src={food.image}
                      alt={t(food.imageAlt)}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3">
                      <ClassificationBadge classification={effectiveClass} compact />
                    </div>
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-[#6B7873]">
                      <span className="uppercase tracking-wider text-[#4E7A5B] font-semibold">
                        {t(food.categoryLabel)}
                      </span>
                      <span>{food.hindiScript}</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#222B29]">
                      {t(food.name)}
                    </h3>
                    <p className="text-sm text-[#4B5854] leading-relaxed">
                      {guidance ? t(guidance.explanation) : t(food.shortSummary)}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-2 border-t border-[#EDF2EE] flex justify-between items-center text-xs">
                  <span className="text-[#6B7873]">{t(food.ayurvedicProperties.virya)}</span>
                  <button
                    type="button"
                    onClick={() => setModalFood(food)}
                    className="font-semibold text-[#1A5653] hover:underline cursor-pointer"
                  >
                    {lang === 'hi' ? 'पूरा विवरण →' : 'Open Dossier →'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      <DisclaimerBanner variant="compact" customText={t(uiTranslations.common.classicalMappingNote)} />
      <FoodDetailModal food={modalFood} onClose={() => setModalFood(null)} />
    </div>
  );
};

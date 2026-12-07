import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, Droplets, Ban, Sunrise, Sun, Moon, ArrowRight } from 'lucide-react';
import type { ConditionSlug } from '../types/ayurveda';
import { conditionsData } from '../data/conditions';
import { sampleMealPlansData } from '../data/mealPlans';
import { useLanguage } from '../context/LanguageContext';

export const MealPlannerPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const paramCond = searchParams.get('condition') as ConditionSlug | null;
  const validParam =
    paramCond && conditionsData.some((c) => c.slug === paramCond)
      ? paramCond
      : 'type-2-diabetes';

  const [selectedSlug, setSelectedSlug] = useState<ConditionSlug>(validParam);

  useEffect(() => {
    if (paramCond && conditionsData.some((c) => c.slug === paramCond)) {
      setSelectedSlug(paramCond);
    }
  }, [paramCond]);

  const handleSelect = (slug: ConditionSlug) => {
    setSelectedSlug(slug);
    setSearchParams({ condition: slug }, { replace: true });
  };

  const condition = conditionsData.find((c) => c.slug === selectedSlug) || conditionsData[0];
  const plan =
    sampleMealPlansData.find((p) => p.conditionSlug === selectedSlug) || sampleMealPlansData[0];

  const slotIcon = (slot: string) => {
    if (slot === 'breakfast') return Sunrise;
    if (slot === 'lunch') return Sun;
    return Moon;
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Header */}
      <div className="rounded-2xl border border-[#FCD34D] bg-gradient-to-r from-[#FFFBEB] via-[#E8F2EB] to-[#EDF3F8] p-6 sm:p-8 max-w-full space-y-2.5">
        <span className="inline-flex items-center rounded-full bg-[#B45309] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#FFFFFF] font-semibold">
          {lang === 'hi' ? 'शैक्षिक उदाहरण तालिका' : 'Illustrative Educational Templates'}
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#222B29]">
          {lang === 'hi' ? 'नमूना आहार योजना' : 'Sample Meal Planner'}
        </h1>
        <p className="text-sm sm:text-base text-[#4B5854] max-w-3xl">
          {lang === 'hi'
            ? 'विभिन्न स्थितियों के लिए सुबह, दोपहर और शाम के संतुलित भारतीय भोजन के शैक्षिक उदाहरण देखें।'
            : 'Explore illustrative breakfast, lunch, and dinner ideas demonstrating how Pathya principles and modern nutrition come together on an everyday plate.'}
        </p>
      </div>

      {/* Mandatory Non-Prescription Banner */}
      <div className="rounded-lg border border-[#EDD3A1] bg-[#FDF4E3] px-5 py-4 text-sm text-[#4B5854] flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-[#9E5E16] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold text-[#222B29]">
            {lang === 'hi'
              ? 'शैक्षिक उदाहरण मात्र — व्यक्तिगत चिकित्सीय आहार नुस्खा नहीं'
              : 'General Educational Example Only — Not a Personalised Medical Prescription'}
          </p>
          <p className="text-xs sm:text-sm leading-relaxed">
            {lang === 'hi'
              ? 'प्रत्येक व्यक्ति की प्रकृति, पाचन शक्ति (अग्नि), एलर्जी, दवाइयाँ और लैब रिपोर्ट अलग होती हैं। कृपया अपनी व्यक्तिगत आहार योजना के लिए पंजीकृत आहार विशेषज्ञ या चिकित्सक से परामर्श लें।'
              : 'Individual dietary needs vary significantly based on Prakriti, digestive strength (Agni), allergies, medications, and clinical lab values. Consult a qualified clinician or dietitian for personalized nutrition care.'}
          </p>
        </div>
      </div>

      {/* Condition Tabs */}
      <div className="flex flex-wrap gap-2">
        {conditionsData.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => handleSelect(c.slug)}
            className={`rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              selectedSlug === c.slug
                ? 'bg-[#1A5653] text-[#F9F6EE]'
                : 'border border-[#DCE3DD] bg-[#FFFFFF] text-[#4B5854] hover:border-[#1A5653]/50'
            }`}
          >
            {t(c.name)}
          </button>
        ))}
      </div>

      {/* Plan Overview Strip */}
      <div className="editorial-card p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#4E7A5B] font-semibold uppercase tracking-wider">
            <span>{lang === 'hi' ? 'चयनित स्थिति:' : 'Selected Focus:'}</span>
            <span>{t(condition.name)}</span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#222B29]">
            {t(plan.editorialNote)}
          </h2>
          <Link
            to={`/conditions/${condition.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A5653] hover:underline pt-1"
          >
            <span>
              {lang === 'hi' ? 'पूर्ण स्थिति मार्गदर्शिका देखें' : 'Read full condition guide'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="rounded-md bg-[#E8F2EB]/70 border border-[#BBD6C3] p-3.5 flex items-start gap-2.5">
            <Droplets className="w-4 h-4 text-[#1A5653] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-[#1A5653] block mb-0.5">
                {lang === 'hi' ? 'जल एवं पेय सुझाव' : 'Hydration & Timing Note'}
              </span>
              <span className="text-[#222B29]">{t(plan.hydrationTip)}</span>
            </div>
          </div>
          <div className="rounded-md bg-[#FCECE9]/70 border border-[#EBBDB5] p-3.5 flex items-start gap-2.5">
            <Ban className="w-4 h-4 text-[#B94E3E] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-[#B94E3E] block mb-0.5">
                {lang === 'hi' ? 'इस उदाहरण में सीमित खाद्य पदार्थ' : 'Minimized in This Example'}
              </span>
              <span className="text-[#222B29]">
                {plan.foodsMinimized.map((m) => t(m)).join(', ')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Breakfast / Lunch / Dinner Plates */}
      <div className="space-y-5">
        {plan.meals.map((meal) => {
          const Icon = slotIcon(meal.slot);
          return (
            <article key={meal.slot} className="editorial-card p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE3DD] pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#E8F2EB] text-[#1A5653]">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#4E7A5B] block">
                      {t(meal.slotLabel)}
                    </span>
                    <h3 className="font-editorial text-2xl font-semibold text-[#222B29]">
                      {t(meal.title)}
                    </h3>
                  </div>
                </div>
                <span className="text-[11px] rounded border border-[#DCE3DD] bg-[#F9F6EE] px-2.5 py-1 text-[#6B7873]">
                  {lang === 'hi' ? 'शैक्षिक उदाहरण' : 'Illustrative Example'}
                </span>
              </div>

              <ul className="space-y-2 text-sm text-[#222B29]">
                {meal.components.map((comp, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1A5653] mt-2 shrink-0" />
                    <span>{t(comp)}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E8F2EB] text-xs">
                <div className="rounded bg-[#F9F6EE] border border-[#DCE3DD] p-3">
                  <span className="font-semibold text-[#1A5653] block mb-1">
                    {lang === 'hi' ? 'आयुर्वेदिक तर्क' : 'Ayurvedic Rationale'}
                  </span>
                  <p className="text-[#4B5854] leading-relaxed">{t(meal.ayurvedicRationale)}</p>
                </div>
                <div className="rounded bg-[#F9F6EE] border border-[#DCE3DD] p-3">
                  <span className="font-semibold text-[#3B5978] block mb-1">
                    {lang === 'hi' ? 'आधुनिक पोषण तर्क' : 'Modern Nutrition Rationale'}
                  </span>
                  <p className="text-[#4B5854] leading-relaxed">{t(meal.modernRationale)}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

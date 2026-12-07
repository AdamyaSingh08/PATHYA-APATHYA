import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeftRight, Sparkles, Utensils } from 'lucide-react';
import type { ConditionSlug } from '../types/ayurveda';
import { foodsData } from '../data/foods';
import { conditionsData } from '../data/conditions';
import { useLanguage } from '../context/LanguageContext';
import { ClassificationBadge } from '../components/ClassificationBadge';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

export const ComparePage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();

  const paramA = searchParams.get('a');
  const initialA = foodsData.some((f) => f.id === paramA) ? (paramA as string) : 'barley';
  const initialB = initialA === 'refined-snacks' ? 'moong-dal' : 'curd';

  const [foodAId, setFoodAId] = useState<string>(initialA);
  const [foodBId, setFoodBId] = useState<string>(initialB);
  const [conditionFocus, setConditionFocus] = useState<'all' | ConditionSlug>('all');

  const foodA = useMemo(() => foodsData.find((f) => f.id === foodAId) || foodsData[0], [foodAId]);
  const foodB = useMemo(() => foodsData.find((f) => f.id === foodBId) || foodsData[1], [foodBId]);

  const curatedPairs = [
    { a: 'buttermilk', b: 'curd', en: 'Buttermilk vs. Whole Curd', hi: 'छाछ बनाम गाढ़ा दही' },
    { a: 'barley', b: 'refined-snacks', en: 'Barley vs. Fried Refined Snacks', hi: 'जौ बनाम तले मैदा नाश्ते' },
    { a: 'amla', b: 'jaggery', en: 'Amla vs. Jaggery', hi: 'आँवला बनाम गुड़' },
    { a: 'coriander', b: 'black-pepper', en: 'Coriander vs. Black Pepper', hi: 'धनिया बनाम काली मिर्च' },
  ];

  const swapFoods = () => {
    setFoodAId(foodBId);
    setFoodBId(foodAId);
  };

  const conditionsToShow =
    conditionFocus === 'all'
      ? conditionsData
      : conditionsData.filter((c) => c.slug === conditionFocus);

  const sameFoodWarning = foodA.id === foodB.id;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Header */}
      <div className="max-w-3xl space-y-2.5">
        <p className="text-xs uppercase tracking-[0.16em] text-[#4E7A5B] font-semibold">
          {lang === 'hi' ? 'तुलनात्मक आहार विश्लेषण' : 'Side-by-Side Comparison Tool'}
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#222B29]">
          {lang === 'hi' ? 'दो खाद्य पदार्थों की तुलना करें' : 'Compare Two Foods'}
        </h1>
        <p className="text-sm sm:text-base text-[#4B5854]">
          {lang === 'hi'
            ? 'रस, गुण, वीर्य, विपाक, आधुनिक पोषण और विभिन्न स्थितियों में पथ्य–अपथ्य अंतर को एक साथ स्पष्ट तालिका में देखें।'
            : 'Examine Ayurvedic Dravyaguna attributes, modern macronutrients, preparation rules, and condition-wise suitability side by side.'}
        </p>
      </div>

      {/* Quick Curated Comparisons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-[#6B7873] mr-1">
          {lang === 'hi' ? 'त्वरित उदाहरण:' : 'Instructive Pairs:'}
        </span>
        {curatedPairs.map((pair) => (
          <button
            key={`${pair.a}-${pair.b}`}
            type="button"
            onClick={() => {
              setFoodAId(pair.a);
              setFoodBId(pair.b);
            }}
            className="rounded-md border border-[#DCE3DD] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#222B29] hover:border-[#1A5653] hover:text-[#1A5653] transition-colors cursor-pointer"
          >
            {lang === 'hi' ? pair.hi : pair.en}
          </button>
        ))}
      </div>

      {/* Selector Bar */}
      <div className="editorial-card p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-4 space-y-1.5">
          <label htmlFor="food-a" className="block text-xs font-semibold uppercase tracking-wider text-[#1A5653]">
            {lang === 'hi' ? 'प्रथम भोजन (Food A)' : 'First Food (A)'}
          </label>
          <select
            id="food-a"
            value={foodAId}
            onChange={(e) => setFoodAId(e.target.value)}
            className="w-full rounded-md border border-[#DCE3DD] bg-[#F9F6EE] px-3.5 py-2.5 text-sm text-[#222B29] focus:border-[#1A5653] focus:outline-none cursor-pointer"
          >
            {foodsData.map((f) => (
              <option key={f.id} value={f.id}>
                {t(f.name)}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-1 flex justify-center">
          <button
            type="button"
            onClick={swapFoods}
            className="inline-flex items-center justify-center rounded-md border border-[#DCE3DD] bg-[#F9F6EE] p-2.5 text-[#1A5653] hover:bg-[#E8F2EB] transition-colors cursor-pointer"
            title={lang === 'hi' ? 'आपस में बदलें' : 'Swap foods'}
            aria-label="Swap Food A and Food B"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        <div className="md:col-span-4 space-y-1.5">
          <label htmlFor="food-b" className="block text-xs font-semibold uppercase tracking-wider text-[#3B5978]">
            {lang === 'hi' ? 'द्वितीय भोजन (Food B)' : 'Second Food (B)'}
          </label>
          <select
            id="food-b"
            value={foodBId}
            onChange={(e) => setFoodBId(e.target.value)}
            className="w-full rounded-md border border-[#DCE3DD] bg-[#F9F6EE] px-3.5 py-2.5 text-sm text-[#222B29] focus:border-[#1A5653] focus:outline-none cursor-pointer"
          >
            {foodsData.map((f) => (
              <option key={f.id} value={f.id}>
                {t(f.name)}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3 space-y-1.5">
          <label htmlFor="cond-focus" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7873]">
            {lang === 'hi' ? 'स्थिति फ़ोकस' : 'Condition Lens'}
          </label>
          <select
            id="cond-focus"
            value={conditionFocus}
            onChange={(e) => setConditionFocus(e.target.value as 'all' | ConditionSlug)}
            className="w-full rounded-md border border-[#DCE3DD] bg-[#F9F6EE] px-3 py-2.5 text-sm text-[#222B29] focus:border-[#1A5653] focus:outline-none cursor-pointer"
          >
            <option value="all">{lang === 'hi' ? 'सभी 8 स्थितियाँ' : 'All 8 Conditions'}</option>
            {conditionsData.map((c) => (
              <option key={c.slug} value={c.slug}>
                {t(c.name)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {sameFoodWarning && (
        <div className="rounded-md border border-[#EDD3A1] bg-[#FDF4E3] px-4 py-3 text-xs text-[#9E5E16]">
          {lang === 'hi'
            ? 'आपने दोनों ओर एक ही भोजन चुना है। सार्थक तुलना के लिए दो अलग खाद्य पदार्थ चुनें।'
            : 'You have selected the same food on both sides. Choose a different food in A or B for a meaningful comparison.'}
        </div>
      )}

      {/* Structured Comparison Ledger */}
      <div className="editorial-card overflow-hidden">
        {/* Visual Header Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#DCE3DD] bg-[#E8F2EB]/60">
          <div className="hidden md:flex md:col-span-3 p-5 items-end text-xs font-semibold uppercase tracking-wider text-[#6B7873]">
            {lang === 'hi' ? 'तुलना मापदंड' : 'Comparison Dimension'}
          </div>
          {[foodA, foodB].map((food, idx) => (
            <div
              key={`${food.id}-${idx}`}
              className={`md:col-span-4.5 p-5 flex items-center gap-4 ${
                idx === 0 ? 'md:border-l border-[#DCE3DD]' : 'border-t md:border-t-0 md:border-l border-[#DCE3DD]'
              }`}
              style={{ gridColumn: idx === 0 ? 'span 4 / span 4' : 'span 5 / span 5' }}
            >
              <img
                src={food.image}
                alt={t(food.imageAlt)}
                className="w-16 h-16 rounded-md object-cover border border-[#DCE3DD] shrink-0 bg-[#F9F6EE]"
              />
              <div className="min-w-0 space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-[#4E7A5B] font-semibold">
                  {t(food.categoryLabel)}
                </span>
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#222B29] truncate">
                  {t(food.name)}
                </h2>
                <ClassificationBadge classification={food.generalClassification} compact />
              </div>
            </div>
          ))}
        </div>

        {/* Section 1: Ayurvedic Properties */}
        <div className="bg-[#E8F2EB]/45 px-5 py-2.5 border-b border-[#DCE3DD] flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1A5653]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{lang === 'hi' ? 'आयुर्वेदिक गुणधर्म (द्रव्यगुण)' : 'Ayurvedic Properties'}</span>
        </div>

        {[
          {
            label: lang === 'hi' ? 'रस (स्वाद)' : 'Rasa (Taste)',
            a: t(foodA.ayurvedicProperties.rasa),
            b: t(foodB.ayurvedicProperties.rasa),
          },
          {
            label: lang === 'hi' ? 'गुण (प्रकृति)' : 'Guna (Qualities)',
            a: t(foodA.ayurvedicProperties.guna),
            b: t(foodB.ayurvedicProperties.guna),
          },
          {
            label: lang === 'hi' ? 'वीर्य (ऊर्जा प्रभाव)' : 'Virya (Potency)',
            a: t(foodA.ayurvedicProperties.virya),
            b: t(foodB.ayurvedicProperties.virya),
          },
          {
            label: lang === 'hi' ? 'विपाक (अंतिम प्रभाव)' : 'Vipaka (Post-digestive)',
            a: t(foodA.ayurvedicProperties.vipaka),
            b: t(foodB.ayurvedicProperties.vipaka),
          },
          {
            label: lang === 'hi' ? 'दोष प्रभाव' : 'Dosha Tendency',
            a: t(foodA.ayurvedicProperties.doshaNote),
            b: t(foodB.ayurvedicProperties.doshaNote),
          },
        ].map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 md:grid-cols-12 border-b border-[#DCE3DD] text-sm"
          >
            <div className="md:col-span-3 px-5 py-3 bg-[#F9F6EE]/60 font-medium text-[#4B5854]">
              {row.label}
            </div>
            <div className="md:col-span-4 px-5 py-3 md:border-l border-[#DCE3DD] text-[#222B29]">
              <span className="md:hidden text-[11px] text-[#6B7873] block">{t(foodA.name)}</span>
              {row.a}
            </div>
            <div className="md:col-span-5 px-5 py-3 md:border-l border-[#DCE3DD] text-[#222B29] border-t md:border-t-0">
              <span className="md:hidden text-[11px] text-[#6B7873] block">{t(foodB.name)}</span>
              {row.b}
            </div>
          </div>
        ))}

        {/* Section 2: Modern Nutrition */}
        <div className="bg-[#E8F2EB]/75 px-5 py-2.5 border-b border-[#DCE3DD] text-xs font-semibold uppercase tracking-wider text-[#222B29]">
          {lang === 'hi' ? 'आधुनिक पोषण तुलना (अनुमानित मान)' : 'Modern Nutritional Information (Approximate)'}
        </div>

        {[
          {
            label: lang === 'hi' ? 'आधार मात्रा' : 'Serving Basis',
            a: t(foodA.modernNutrition.servingBasis),
            b: t(foodB.modernNutrition.servingBasis),
          },
          {
            label: lang === 'hi' ? 'ऊर्जा' : 'Calories',
            a: foodA.modernNutrition.calories,
            b: foodB.modernNutrition.calories,
          },
          {
            label: lang === 'hi' ? 'कार्बोहाइड्रेट / फाइबर' : 'Carbs / Fiber',
            a: `${foodA.modernNutrition.carbohydrates} · Fiber: ${foodA.modernNutrition.fiber}`,
            b: `${foodB.modernNutrition.carbohydrates} · Fiber: ${foodB.modernNutrition.fiber}`,
          },
          {
            label: lang === 'hi' ? 'प्रोटीन / वसा' : 'Protein / Fat',
            a: `P: ${foodA.modernNutrition.protein} · F: ${foodA.modernNutrition.fat}`,
            b: `P: ${foodB.modernNutrition.protein} · F: ${foodB.modernNutrition.fat}`,
          },
          {
            label: lang === 'hi' ? 'प्रमुख सूक्ष्म पोषक तत्व' : 'Key Micronutrients',
            a: t(foodA.modernNutrition.keyMicronutrients),
            b: t(foodB.modernNutrition.keyMicronutrients),
          },
        ].map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 md:grid-cols-12 border-b border-[#DCE3DD] text-sm"
          >
            <div className="md:col-span-3 px-5 py-3 bg-[#F9F6EE]/60 font-medium text-[#4B5854]">
              {row.label}
            </div>
            <div className="md:col-span-4 px-5 py-3 md:border-l border-[#DCE3DD] text-[#222B29]">
              <span className="md:hidden text-[11px] text-[#6B7873] block">{t(foodA.name)}</span>
              {row.a}
            </div>
            <div className="md:col-span-5 px-5 py-3 md:border-l border-[#DCE3DD] text-[#222B29] border-t md:border-t-0">
              <span className="md:hidden text-[11px] text-[#6B7873] block">{t(foodB.name)}</span>
              {row.b}
            </div>
          </div>
        ))}

        {/* Section 3: Preparation & Quantity */}
        <div className="bg-[#FDF4E3]/55 px-5 py-2.5 border-b border-[#DCE3DD] flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9E5E16]">
          <Utensils className="w-3.5 h-3.5" />
          <span>{lang === 'hi' ? 'संस्कार एवं मात्रा (तैयारी व सेवन)' : 'Preparation (Samskara) & Quantity (Matra)'}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#DCE3DD] text-sm">
          <div className="md:col-span-3 px-5 py-3.5 bg-[#F9F6EE]/60 font-medium text-[#4B5854]">
            {lang === 'hi' ? 'व्यावहारिक सुझाव' : 'Practical Guidance'}
          </div>
          <div className="md:col-span-4 px-5 py-3.5 md:border-l border-[#DCE3DD] text-[#4B5854]">
            {t(foodA.preparationAndQuantity)}
          </div>
          <div className="md:col-span-5 px-5 py-3.5 md:border-l border-[#DCE3DD] text-[#4B5854] border-t md:border-t-0">
            {t(foodB.preparationAndQuantity)}
          </div>
        </div>

        {/* Section 4: Condition-wise Considerations */}
        <div className="bg-[#E8F2EB]/75 px-5 py-2.5 border-b border-[#DCE3DD] text-xs font-semibold uppercase tracking-wider text-[#222B29]">
          {lang === 'hi' ? 'स्थिति-वार आहार तुलना' : 'Condition-Wise Dietary Considerations'}
        </div>

        {conditionsToShow.map((cond) => {
          const gA = foodA.conditionGuidance[cond.slug];
          const gB = foodB.conditionGuidance[cond.slug];
          return (
            <div
              key={cond.slug}
              className="grid grid-cols-1 md:grid-cols-12 border-b last:border-b-0 border-[#DCE3DD] text-sm"
            >
              <div className="md:col-span-3 px-5 py-3.5 bg-[#F9F6EE]/60">
                <Link to={`/conditions/${cond.slug}`} className="font-semibold text-[#1A5653] hover:underline">
                  {t(cond.name)}
                </Link>
              </div>
              <div className="md:col-span-4 px-5 py-3.5 md:border-l border-[#DCE3DD] space-y-1.5">
                {gA ? (
                  <>
                    <ClassificationBadge classification={gA.classification} compact />
                    <p className="text-xs text-[#4B5854] leading-relaxed">{t(gA.explanation)}</p>
                  </>
                ) : (
                  <span className="text-xs text-[#6B7873] italic">
                    {lang === 'hi' ? 'इस स्थिति हेतु सामान्य दृष्टिकोण देखें' : 'No specific override; follow general guidance'}
                  </span>
                )}
              </div>
              <div className="md:col-span-5 px-5 py-3.5 md:border-l border-[#DCE3DD] space-y-1.5 border-t md:border-t-0">
                {gB ? (
                  <>
                    <ClassificationBadge classification={gB.classification} compact />
                    <p className="text-xs text-[#4B5854] leading-relaxed">{t(gB.explanation)}</p>
                  </>
                ) : (
                  <span className="text-xs text-[#6B7873] italic">
                    {lang === 'hi' ? 'इस स्थिति हेतु सामान्य दृष्टिकोण देखें' : 'No specific override; follow general guidance'}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <DisclaimerBanner variant="compact" />
    </div>
  );
};

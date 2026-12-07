import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  X,
  CheckCircle2,
  AlertTriangle,
  Compass,
  Sparkles,
  HeartPulse,
  Search,
  RotateCcw,
  Utensils,
  MessageCircle,
} from 'lucide-react';
import { foodsData } from '../data/foods';
import { conditionsData } from '../data/conditions';
import { analyzeFoodCombination } from '../data/combinations';
import { useLanguage } from '../context/LanguageContext';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

export const CombinationsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedIds, setSelectedIds] = useState<string[]>(['moong-dal', 'amla']);
  const [search, setSearch] = useState('');

  const selectedFoods = useMemo(
    () =>
      selectedIds
        .map((id) => foodsData.find((f) => f.id === id))
        .filter((f): f is NonNullable<typeof f> => Boolean(f)),
    [selectedIds]
  );

  const presets = [
    {
      ids: ['moong-dal', 'amla'],
      en: 'Moong Dal + Amla',
      hi: 'मूँग दाल + आँवला',
      tone: 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]',
    },
    {
      ids: ['curd', 'banana'],
      en: 'Curd + Banana',
      hi: 'दही + केला',
      tone: 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]',
    },
    {
      ids: ['tea', 'moong-dal'],
      en: 'Tea + Dal Meal',
      hi: 'चाय + दाल भोजन',
      tone: 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]',
    },
    {
      ids: ['honey', 'ghee'],
      en: 'Honey + Ghee',
      hi: 'शहद + घी',
      tone: 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]',
    },
    {
      ids: ['buttermilk', 'cumin'],
      en: 'Buttermilk + Cumin',
      hi: 'छाछ + जीरा',
      tone: 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]',
    },
    {
      ids: ['spinach', 'curd'],
      en: 'Spinach + Curd',
      hi: 'पालक + दही',
      tone: 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]',
    },
    {
      ids: ['barley', 'moong-dal', 'turmeric'],
      en: 'Barley + Moong + Turmeric',
      hi: 'जौ + मूँग + हल्दी',
      tone: 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]',
    },
  ];

  const availableFoods = useMemo(() => {
    const q = search.trim().toLowerCase();
    return foodsData.filter((f) => {
      if (!q) return true;
      return (
        f.name.en.toLowerCase().includes(q) ||
        f.name.hi.toLowerCase().includes(q) ||
        f.hindiScript.toLowerCase().includes(q) ||
        f.categoryLabel.en.toLowerCase().includes(q)
      );
    });
  }, [search]);

  const toggleFood = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 5) return prev;
      return [...prev, id];
    });
  };

  const analysis = useMemo(
    () => (selectedFoods.length >= 2 ? analyzeFoodCombination(selectedFoods) : null),
    [selectedFoods]
  );

  const verdictStyle = {
    good: {
      wrap: 'border-[#4ADE80] bg-gradient-to-br from-[#ECFDF5] to-[#DCFCE7]',
      badge: 'bg-[#16655C] text-[#FFFFFF]',
      icon: CheckCircle2,
      label: lang === 'hi' ? 'उत्तम संयोग · पथ्य संगति' : 'Good Combination · Pathya Synergy',
    },
    caution: {
      wrap: 'border-[#FBBF24] bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7]',
      badge: 'bg-[#B45309] text-[#FFFFFF]',
      icon: Compass,
      label: lang === 'hi' ? 'संदर्भ-सापेक्ष · सावधानी पूर्वक' : 'Mindful / Context-Dependent Pairing',
    },
    avoid: {
      wrap: 'border-[#F87171] bg-gradient-to-br from-[#FEF2F2] to-[#FEE2E2]',
      badge: 'bg-[#B91C1C] text-[#FFFFFF]',
      icon: AlertTriangle,
      label: lang === 'hi' ? 'प्रतिकूल संयोग · विरुद्ध आहार सावधानी' : 'Unfavourable Combination · Avoid Together',
    },
  };

  // Check conditions where any selected food is Apathya
  const conditionAlerts = useMemo(() => {
    if (selectedFoods.length < 2) return [];
    return conditionsData
      .map((cond) => {
        const apathya = selectedFoods.filter(
          (f) => f.conditionGuidance[cond.slug]?.classification === 'apathya'
        );
        const pathya = selectedFoods.filter(
          (f) => f.conditionGuidance[cond.slug]?.classification === 'pathya'
        );
        return { cond, apathya, pathya };
      })
      .filter((row) => row.apathya.length > 0 || row.pathya.length >= 2);
  }, [selectedFoods]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Header */}
      <div className="rounded-2xl border border-[#CEDACE] bg-gradient-to-r from-[#E8F2EB] via-[#F7EFE0] to-[#FCECE9] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A5653] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FFFFFF]">
            <Utensils className="w-3.5 h-3.5" />
            {lang === 'hi' ? 'आहार संयोग एवं विरुद्ध आहार परीक्षक' : 'Samyoga & Food Compatibility Checker'}
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#222B29]">
            {lang === 'hi' ? 'आहार संयोग (Food Combinations)' : 'Check Food Combinations'}
          </h1>
          <p className="text-sm sm:text-base text-[#4B5854] leading-relaxed">
            {lang === 'hi'
              ? 'दो या अधिक खाद्य पदार्थ चुनें और जानें कि आयुर्वेदिक विरुद्ध आहार सिद्धांतों और आधुनिक पोषण विज्ञान के अनुसार उनका साथ सेवन कितना अनुकूल है।'
              : 'Add two or more foods to your plate to evaluate whether they work harmoniously together—combining classical Ayurvedic Viruddha Ahara wisdom with modern nutrient synergy.'}
          </p>
        </div>
        <Link
          to="/ask"
          className="inline-flex items-center gap-2 rounded-lg bg-[#1A5653] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FFFFFF] hover:bg-[#13413F] transition-colors shrink-0 self-start md:self-center"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{lang === 'hi' ? 'चैटबॉट से पूछें' : 'Ask AI About Any Meal'}</span>
        </Link>
      </div>

      {/* Quick Presets */}
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5854]">
          {lang === 'hi' ? 'प्रसिद्ध उदाहरण परखें:' : 'Test Popular Everyday Combinations:'}
        </p>
        <div className="flex flex-wrap gap-2">
          {presets.map((preset) => (
            <button
              key={preset.en}
              type="button"
              onClick={() => setSelectedIds(preset.ids)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-transform hover:scale-[1.02] cursor-pointer ${preset.tone}`}
            >
              {lang === 'hi' ? preset.hi : preset.en}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left: Food Picker */}
        <section className="lg:col-span-5 editorial-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-2xl font-semibold text-[#222B29]">
              {lang === 'hi' ? '1. अपनी थाली में भोजन जोड़ें' : '1. Build Your Plate (2–5 Foods)'}
            </h2>
            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#B94E3E] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{lang === 'hi' ? 'साफ़ करें' : 'Clear'}</span>
              </button>
            )}
          </div>

          {/* Selected Pills */}
          <div className="min-h-[54px] rounded-lg border border-dashed border-[#BBD6C3] bg-[#F9F6EE] p-2.5 flex flex-wrap gap-2 items-center">
            {selectedFoods.length === 0 ? (
              <span className="text-xs text-[#6B7873] px-1">
                {lang === 'hi'
                  ? 'नीचे दी गई सूची से कम से कम 2 खाद्य पदार्थ चुनें...'
                  : 'Click at least 2 foods below to add them to your plate...'}
              </span>
            ) : (
              selectedFoods.map((f) => (
                <span
                  key={f.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1A5653] pl-2 pr-2.5 py-1 text-xs font-medium text-[#FFFFFF]"
                >
                  <img
                    src={f.image}
                    alt=""
                    className="w-4 h-4 rounded-full object-cover"
                  />
                  <span>{t(f.name)}</span>
                  <button
                    type="button"
                    onClick={() => toggleFood(f.id)}
                    className="hover:text-[#F5C178] cursor-pointer"
                    aria-label={`Remove ${t(f.name)}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))
            )}
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#6B7873] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === 'hi' ? 'जोड़ने के लिए भोजन खोजें...' : 'Search foods to add...'
              }
              className="w-full rounded-lg border border-[#DCE3DD] bg-[#F9F6EE] pl-9 pr-3 py-2 text-sm text-[#222B29] focus:border-[#1A5653] focus:outline-none"
            />
          </div>

          {/* Food Checklist */}
          <div className="max-h-[420px] overflow-y-auto pr-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {availableFoods.map((food) => {
              const isSelected = selectedIds.includes(food.id);
              const disabled = !isSelected && selectedIds.length >= 5;
              return (
                <button
                  key={food.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => toggleFood(food.id)}
                  className={`flex items-center justify-between gap-3 rounded-lg border p-2.5 text-left transition-all cursor-pointer disabled:opacity-45 ${
                    isSelected
                      ? 'border-[#1A5653] bg-[#E8F2EB] shadow-xs'
                      : 'border-[#DCE3DD] bg-[#FFFFFF] hover:border-[#4E7A5B]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={food.image}
                      alt={t(food.imageAlt)}
                      className="w-10 h-10 rounded-md object-cover border border-[#DCE3DD] shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#222B29] truncate">
                        {t(food.name)}
                      </div>
                      <div className="text-[11px] text-[#6B7873] truncate">
                        {t(food.categoryLabel)}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full shrink-0 ${
                      isSelected
                        ? 'bg-[#1A5653] text-[#FFFFFF]'
                        : 'bg-[#F7EFE0] text-[#9E5E16]'
                    }`}
                  >
                    {isSelected ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right: Compatibility Analysis */}
        <section className="lg:col-span-7 space-y-5">
          {!analysis ? (
            <div className="editorial-card p-10 text-center space-y-3 bg-gradient-to-b from-[#FFFFFF] to-[#F7EFE0]/45">
              <Utensils className="w-8 h-8 text-[#C87A28] mx-auto" />
              <h2 className="font-editorial text-2xl font-semibold text-[#222B29]">
                {lang === 'hi' ? 'कम से कम 2 खाद्य पदार्थ चुनें' : 'Select at Least 2 Foods to Evaluate'}
              </h2>
              <p className="text-sm text-[#4B5854] max-w-md mx-auto">
                {lang === 'hi'
                  ? 'बाईं ओर की सूची से दो या अधिक खाद्य पदार्थ जोड़ें या ऊपर दिए गए प्रसिद्ध संयोग उदाहरणों पर क्लिक करें।'
                  : 'Pick two or more ingredients on the left—or click any preset above—to see whether the pairing is supportive, context-dependent, or Viruddha (incompatible).'}
              </p>
            </div>
          ) : (
            (() => {
              const vs = verdictStyle[analysis.verdict];
              const VerdictIcon = vs.icon;
              return (
                <>
                  {/* Verdict Hero Card */}
                  <div className={`rounded-xl border-2 p-6 space-y-3 shadow-sm ${vs.wrap}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${vs.badge}`}
                      >
                        <VerdictIcon className="w-4 h-4" />
                        <span>{vs.label}</span>
                      </span>
                      <span className="text-xs font-medium text-[#4B5854]">
                        {selectedFoods.length} {lang === 'hi' ? 'चयनित खाद्य' : 'items evaluated'}
                      </span>
                    </div>

                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#222B29]">
                      {t(analysis.headline)}
                    </h2>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {selectedFoods.map((f) => (
                        <span
                          key={f.id}
                          className="rounded-md bg-[#FFFFFF]/85 border border-[#DCE3DD] px-2.5 py-1 text-xs font-semibold text-[#222B29]"
                        >
                          {t(f.name)}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Specific Classical / Nutritional Matched Rules */}
                  {analysis.matchedRules.length > 0 && (
                    <div className="space-y-3">
                      {analysis.matchedRules.map((rule) => (
                        <div key={rule.id} className="editorial-card p-5 space-y-3 border-l-4 border-l-[#C87A28]">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#9E5E16]">
                              {t(rule.ayurvedicPrinciple)}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div className="rounded-lg bg-[#E8F2EB]/70 border border-[#BBD6C3] p-3.5 space-y-1">
                              <span className="text-xs font-semibold text-[#1A5653] block">
                                {lang === 'hi' ? 'आयुर्वेदिक कारण' : 'Ayurvedic Reasoning'}
                              </span>
                              <p className="text-[#222B29] leading-relaxed text-xs sm:text-sm">
                                {t(rule.ayurvedicExplanation)}
                              </p>
                            </div>
                            <div className="rounded-lg bg-[#EDF3F8] border border-[#C6D6E6] p-3.5 space-y-1">
                              <span className="text-xs font-semibold text-[#3B5978] block">
                                {lang === 'hi' ? 'आधुनिक पोषण विज्ञान' : 'Modern Nutritional Science'}
                              </span>
                              <p className="text-[#222B29] leading-relaxed text-xs sm:text-sm">
                                {t(rule.modernExplanation)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Dynamic Dual-Lens Synthesis */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#BBD6C3] bg-[#E8F2EB]/55 p-5 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1A5653]">
                        <Sparkles className="w-4 h-4" />
                        <span>{lang === 'hi' ? 'वीर्य व गुण संतुलन' : 'Virya & Guna Balance'}</span>
                      </div>
                      <p className="text-sm text-[#222B29] leading-relaxed">
                        {t(analysis.ayurvedicSynthesis)}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#C6D6E6] bg-[#EDF3F8]/75 p-5 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3B5978]">
                        <HeartPulse className="w-4 h-4" />
                        <span>{lang === 'hi' ? 'पोषक तत्वों का मेल' : 'Nutrient & Fiber Interaction'}</span>
                      </div>
                      <p className="text-sm text-[#222B29] leading-relaxed">
                        {t(analysis.modernSynthesis)}
                      </p>
                    </div>
                  </div>

                  {/* Practical Guidance */}
                  <div className="editorial-card p-5 space-y-2.5 border-t-4 border-t-[#1A5653]">
                    <h3 className="font-editorial text-xl font-semibold text-[#222B29]">
                      {lang === 'hi' ? 'बेहतर विकल्प एवं व्यावहारिक सुझाव' : 'Practical Kitchen Tips & Better Alternatives'}
                    </h3>
                    <ul className="space-y-2 text-sm text-[#4B5854]">
                      {analysis.practicalTips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="h-2 w-2 rounded-full bg-[#C87A28] mt-2 shrink-0" />
                          <span>{t(tip)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Condition Sensitivity Alert */}
                  {conditionAlerts.length > 0 && (
                    <div className="editorial-card p-5 space-y-3">
                      <h3 className="font-editorial text-xl font-semibold text-[#222B29]">
                        {lang === 'hi'
                          ? 'विशिष्ट स्वास्थ्य स्थितियों में प्रभाव'
                          : 'How This Plate Affects Specific Health Conditions'}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        {conditionAlerts.map(({ cond, apathya, pathya }) => (
                          <Link
                            key={cond.slug}
                            to={`/conditions/${cond.slug}`}
                            className="rounded-lg border border-[#DCE3DD] bg-[#F9F6EE] p-3 hover:border-[#1A5653] transition-colors space-y-1"
                          >
                            <div className="font-semibold text-[#1A5653] text-sm">
                              {t(cond.name)}
                            </div>
                            {apathya.length > 0 && (
                              <div className="text-[#B94E3E]">
                                <strong>{lang === 'hi' ? 'अपथ्य:' : 'Watch out:'}</strong>{' '}
                                {apathya.map((f) => t(f.name)).join(', ')}
                              </div>
                            )}
                            {pathya.length > 0 && (
                              <div className="text-[#166534]">
                                <strong>{lang === 'hi' ? 'पथ्य:' : 'Supportive:'}</strong>{' '}
                                {pathya.map((f) => t(f.name)).join(', ')}
                              </div>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              );
            })()
          )}
        </section>
      </div>

      <DisclaimerBanner variant="compact" />
    </div>
  );
};

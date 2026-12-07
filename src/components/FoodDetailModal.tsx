import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ArrowLeftRight, BookOpen, Utensils } from 'lucide-react';
import type { FoodItem } from '../types/ayurveda';
import { useLanguage } from '../context/LanguageContext';
import { conditionsData } from '../data/conditions';
import { referencesData } from '../data/references';
import { ClassificationBadge } from './ClassificationBadge';
import { uiTranslations } from '../data/translations';

interface FoodDetailModalProps {
  food: FoodItem | null;
  onClose: () => void;
}

export const FoodDetailModal: React.FC<FoodDetailModalProps> = ({ food, onClose }) => {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    if (!food) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [food, onClose]);

  if (!food) return null;

  const conditionEntries = Object.values(food.conditionGuidance);
  const refs = referencesData.filter((r) => food.referenceIds.includes(r.id));

  const handleCompare = () => {
    onClose();
    navigate(`/compare?a=${food.id}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#222B29]/45 p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t(food.name)}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg border border-[#DCE3DD] bg-[#F9F6EE] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DCE3DD] bg-[#F9F6EE]/95 px-5 py-4 backdrop-blur-sm">
          <div>
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#4E7A5B] font-semibold">
              {t(food.categoryLabel)}
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#222B29]">
              {t(food.name)}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-md border border-[#DCE3DD] bg-[#FFFFFF] p-2 text-[#4B5854] hover:text-[#222B29] hover:border-[#CFC6B5] transition-colors cursor-pointer"
            aria-label={lang === 'hi' ? 'बंद करें' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-7">
          {/* Top Summary + Photo */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-5 items-start">
            <div className="sm:col-span-2 overflow-hidden rounded-md border border-[#DCE3DD] bg-[#E8F2EB] aspect-[4/3]">
              <img
                src={food.image}
                alt={t(food.imageAlt)}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:col-span-3 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <ClassificationBadge classification={food.generalClassification} />
                <span className="text-xs text-[#6B7873] font-medium">
                  {food.sanskritOrBotanical}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#222B29] leading-relaxed">
                {t(food.shortSummary)}
              </p>
              <div className="pt-1">
                <button
                  onClick={handleCompare}
                  className="inline-flex items-center gap-2 rounded-md bg-[#1A5653] px-4 py-2 text-xs sm:text-sm font-medium text-[#F9F6EE] hover:bg-[#13413F] transition-colors cursor-pointer"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                  <span>{t(uiTranslations.common.compareFood)}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Two Perspectives Side by Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <section className="editorial-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#DCE3DD] pb-2.5">
                <h3 className="font-editorial text-xl font-semibold text-[#1A5653]">
                  {lang === 'hi' ? 'आयुर्वेदिक गुणधर्म' : 'Ayurvedic Properties'}
                </h3>
                <span className="text-[11px] uppercase tracking-wider text-[#6B7873]">
                  {lang === 'hi' ? 'द्रव्यगुण' : 'Dravyaguna'}
                </span>
              </div>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-3 border-b border-[#E8F2EB] pb-1.5">
                  <dt className="text-[#6B7873] shrink-0">{lang === 'hi' ? 'रस (स्वाद)' : 'Rasa (Taste)'}</dt>
                  <dd className="text-right font-medium text-[#222B29]">{t(food.ayurvedicProperties.rasa)}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#E8F2EB] pb-1.5">
                  <dt className="text-[#6B7873] shrink-0">{lang === 'hi' ? 'गुण' : 'Guna'}</dt>
                  <dd className="text-right font-medium text-[#222B29]">{t(food.ayurvedicProperties.guna)}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#E8F2EB] pb-1.5">
                  <dt className="text-[#6B7873] shrink-0">{lang === 'hi' ? 'वीर्य' : 'Virya'}</dt>
                  <dd className="text-right font-medium text-[#222B29]">{t(food.ayurvedicProperties.virya)}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#E8F2EB] pb-1.5">
                  <dt className="text-[#6B7873] shrink-0">{lang === 'hi' ? 'विपाक' : 'Vipaka'}</dt>
                  <dd className="text-right font-medium text-[#222B29]">{t(food.ayurvedicProperties.vipaka)}</dd>
                </div>
              </dl>
              <p className="text-xs text-[#4B5854] leading-relaxed pt-1">
                <strong className="text-[#222B29]">{lang === 'hi' ? 'दोष प्रभाव:' : 'Dosha Note:'}</strong>{' '}
                {t(food.ayurvedicProperties.doshaNote)}
              </p>
              <p className="text-[11px] text-[#6B7873] italic">
                {t(food.ayurvedicProperties.propertyBasis)}
              </p>
            </section>

            <section className="editorial-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#DCE3DD] pb-2.5">
                <h3 className="font-editorial text-xl font-semibold text-[#222B29]">
                  {lang === 'hi' ? 'आधुनिक पोषण प्रोफ़ाइल' : 'Modern Nutritional Profile'}
                </h3>
                <span className="text-[11px] text-[#6B7873]">
                  {lang === 'hi' ? 'अनुमानित मान' : 'Approx. Ref.'}
                </span>
              </div>
              <p className="text-xs text-[#4E7A5B] font-medium">
                {t(food.modernNutrition.servingBasis)}
              </p>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                <div className="border-b border-[#E8F2EB] pb-1">
                  <dt className="text-xs text-[#6B7873]">{lang === 'hi' ? 'ऊर्जा' : 'Energy'}</dt>
                  <dd className="font-medium text-[#222B29]">{food.modernNutrition.calories}</dd>
                </div>
                <div className="border-b border-[#E8F2EB] pb-1">
                  <dt className="text-xs text-[#6B7873]">{lang === 'hi' ? 'प्रोटीन' : 'Protein'}</dt>
                  <dd className="font-medium text-[#222B29]">{food.modernNutrition.protein}</dd>
                </div>
                <div className="border-b border-[#E8F2EB] pb-1">
                  <dt className="text-xs text-[#6B7873]">{lang === 'hi' ? 'कार्बोहाइड्रेट' : 'Carbohydrates'}</dt>
                  <dd className="font-medium text-[#222B29]">{food.modernNutrition.carbohydrates}</dd>
                </div>
                <div className="border-b border-[#E8F2EB] pb-1">
                  <dt className="text-xs text-[#6B7873]">{lang === 'hi' ? 'फाइबर' : 'Dietary Fiber'}</dt>
                  <dd className="font-medium text-[#222B29]">{food.modernNutrition.fiber}</dd>
                </div>
                <div className="border-b border-[#E8F2EB] pb-1">
                  <dt className="text-xs text-[#6B7873]">{lang === 'hi' ? 'वसा' : 'Fat'}</dt>
                  <dd className="font-medium text-[#222B29]">{food.modernNutrition.fat}</dd>
                </div>
              </dl>
              <p className="text-xs text-[#4B5854] leading-relaxed pt-1">
                <strong className="text-[#222B29]">
                  {lang === 'hi' ? 'प्रमुख सूक्ष्म पोषक तत्व:' : 'Key Bioactives & Micronutrients:'}
                </strong>{' '}
                {t(food.modernNutrition.keyMicronutrients)}
              </p>
            </section>
          </div>

          {/* Preparation & Quantity */}
          <div className="rounded-md border border-[#DCE3DD] bg-[#FFFFFF] p-4 flex items-start gap-3">
            <Utensils className="w-4 h-4 text-[#1A5653] shrink-0 mt-1" />
            <div className="text-sm">
              <h4 className="font-semibold text-[#222B29] mb-0.5">
                {lang === 'hi' ? 'संस्कार एवं मात्रा (तैयारी व सेवन विधि)' : 'Preparation (Samskara) & Portion (Matra)'}
              </h4>
              <p className="text-[#4B5854]">{t(food.preparationAndQuantity)}</p>
            </div>
          </div>

          {/* Condition-wise Classification */}
          <div className="space-y-3">
            <h3 className="font-editorial text-xl font-semibold text-[#222B29]">
              {lang === 'hi'
                ? 'विभिन्न स्वास्थ्य स्थितियों में वर्गीकरण'
                : 'How Classification Shifts Across Conditions'}
            </h3>
            <div className="space-y-2.5">
              {conditionEntries.map((entry) => {
                if (!entry) return null;
                const cond = conditionsData.find((c) => c.slug === entry.conditionSlug);
                if (!cond) return null;
                return (
                  <div
                    key={entry.conditionSlug}
                    className="rounded-md border border-[#DCE3DD] bg-[#FFFFFF] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/conditions/${cond.slug}`}
                          onClick={onClose}
                          className="font-semibold text-sm text-[#1A5653] hover:underline"
                        >
                          {t(cond.name)}
                        </Link>
                        <ClassificationBadge classification={entry.classification} compact />
                      </div>
                      <p className="text-xs text-[#4B5854] leading-relaxed">{t(entry.explanation)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sources */}
          <div className="border-t border-[#DCE3DD] pt-4 flex items-start gap-2.5 text-xs text-[#6B7873]">
            <BookOpen className="w-4 h-4 shrink-0 mt-0.5 text-[#4E7A5B]" />
            <div>
              <span className="font-semibold text-[#4B5854]">
                {lang === 'hi' ? 'संदर्भ:' : 'References:'}{' '}
              </span>
              {refs.map((r) => t(r.title)).join(' · ')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

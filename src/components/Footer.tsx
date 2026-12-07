import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations';

export const Footer: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-[#1A5653] bg-[#13413F] text-[#DCE8E4] mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#4E7A5B] bg-[#1A5653] text-[#F7EFE0]">
                <Leaf className="h-4 w-4" />
              </span>
              <span className="font-editorial text-xl font-bold text-[#F9F6EE]">
                {t(uiTranslations.brand.title)}
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-md text-[#CFE0DA]">
              {t(uiTranslations.common.educationalDisclaimerBody)}
            </p>
            <p className="text-xs text-[#9DBAB2]">
              {t(uiTranslations.common.classicalMappingNote)}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-editorial text-base font-semibold text-[#F7EFE0]">
              {lang === 'hi' ? 'अन्वेषण करें' : 'Explore'}
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/conditions" className="hover:text-[#F5C178] transition-colors">{t(uiTranslations.nav.conditions)}</Link></li>
              <li><Link to="/combinations" className="hover:text-[#F5C178] transition-colors">{t(uiTranslations.nav.combinations)}</Link></li>
              <li><Link to="/foods" className="hover:text-[#F5C178] transition-colors">{t(uiTranslations.nav.foods)}</Link></li>
              <li><Link to="/compare" className="hover:text-[#F5C178] transition-colors">{t(uiTranslations.nav.compare)}</Link></li>
              <li><Link to="/meal-planner" className="hover:text-[#F5C178] transition-colors">{t(uiTranslations.nav.mealPlanner)}</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h3 className="font-editorial text-base font-semibold text-[#F7EFE0]">
              {lang === 'hi' ? 'अध्ययन एवं संवाद' : 'Study & Dialogue'}
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/ask" className="hover:text-[#F5C178] transition-colors">{t(uiTranslations.nav.ask)}</Link></li>
              <li><Link to="/learn" className="hover:text-[#F5C178] transition-colors">{t(uiTranslations.nav.learn)}</Link></li>
              <li><Link to="/quiz" className="hover:text-[#F5C178] transition-colors">{t(uiTranslations.nav.quiz)}</Link></li>
              <li><Link to="/references" className="hover:text-[#F5C178] transition-colors">{t(uiTranslations.nav.references)}</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#1F5956] mt-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#9DBAB2]">
          <p>
            {lang === 'hi'
              ? 'पथ्य–अपथ्य · शैक्षिक आयुर्वेद एवं आधुनिक पोषण संदर्भ परियोजना'
              : 'PATHYA–APATHYA · Educational Ayurvedic & Modern Nutritional Reference'}
          </p>
          <p>
            {lang === 'hi'
              ? 'शैक्षिक उद्देश्य हेतु — चिकित्सकीय परामर्श का विकल्प नहीं'
              : 'For educational exploration only — not medical advice'}
          </p>
        </div>
      </div>
    </footer>
  );
};

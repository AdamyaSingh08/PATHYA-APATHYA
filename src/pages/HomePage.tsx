import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Compass,
  Scale,
  MessageCircle,
  BookOpen,
  Utensils,
} from 'lucide-react';
import type { ConditionCategory, ConditionSlug } from '../types/ayurveda';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations';
import { conditionsData } from '../data/conditions';
import { foodsData } from '../data/foods';
import { BotanicalSprig, HerbariumDivider } from '../components/BotanicalPlates';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

const AYURVEDIC_SHORT_NAMES: Record<ConditionSlug, { en: string; hi: string }> = {
  'type-2-diabetes': { en: 'Prameha / Madhumeha', hi: 'प्रमेह / मधुमेह' },
  hypertension: { en: 'Raktagata Vata / Raktachapa', hi: 'रक्तगत वात / रक्तचाप' },
  dyslipidemia: { en: 'Medoroga / Ama-Meda', hi: 'मेदोरोग / आम-मेद' },
  pcos: { en: 'Artava-Dushti / Kapha-Avarana', hi: 'आर्तव-दुष्टि' },
  hypothyroidism: { en: 'Mandagni / Kapha-Vata Mandata', hi: 'मंदाग्नि / कफज मंदता' },
  constipation: { en: 'Vibandha / Udavarta', hi: 'विबंध / कोष्ठबद्धता' },
  gerd: { en: 'Amlapitta (Urdhvaga)', hi: 'अम्लपित्त' },
  'iron-deficiency-anaemia': { en: 'Pandu Roga', hi: 'पांडु रोग' },
};

const CONDITION_CARD_STYLES: Record<
  ConditionCategory,
  { border: string; badge: string; numBg: string }
> = {
  metabolic: {
    border: 'border-l-4 border-l-[#D97706] hover:bg-[#FFFDF6]',
    badge: 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]',
    numBg: 'bg-[#FEF3C7] text-[#B45309]',
  },
  cardiovascular: {
    border: 'border-l-4 border-l-[#E11D48] hover:bg-[#FFF9FA]',
    badge: 'bg-[#FFE4E6] text-[#9F1239] border-[#FDA4AF]',
    numBg: 'bg-[#FFE4E6] text-[#BE123C]',
  },
  endocrine: {
    border: 'border-l-4 border-l-[#7C3AED] hover:bg-[#FCF9FF]',
    badge: 'bg-[#F3E8FF] text-[#6B21A8] border-[#D8B4FE]',
    numBg: 'bg-[#F3E8FF] text-[#6D28D9]',
  },
  digestive: {
    border: 'border-l-4 border-l-[#16A34A] hover:bg-[#F7FEF9]',
    badge: 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]',
    numBg: 'bg-[#DCFCE7] text-[#15803D]',
  },
  hematological: {
    border: 'border-l-4 border-l-[#DB2777] hover:bg-[#FFF8FC]',
    badge: 'bg-[#FCE7F3] text-[#9D174D] border-[#F9A8D4]',
    numBg: 'bg-[#FCE7F3] text-[#BE185D]',
  },
};

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();

  const featuredConditions = conditionsData;

  return (
    <div>
      {/* Colorful Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#DCE3DD] bg-gradient-to-br from-[#E8F2EB] via-[#F9F6EE] to-[#FDF4E3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FCD34D] bg-[#FEF3C7] px-3.5 py-1 text-xs uppercase tracking-[0.14em] text-[#92400E] font-semibold shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-[#D97706]" />
                <span>
                  {lang === 'hi'
                    ? 'आयुर्वेदिक आहार विज्ञान एवं आधुनिक पोषण'
                    : 'Ayurvedic Dietary Wisdom · Modern Nutrition'}
                </span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.1] text-[#222B29]">
                {lang === 'hi'
                  ? 'अपने भोजन को समझें। उसका आयुर्वेदिक दृष्टिकोण जानें।'
                  : 'Understand Your Food. Discover Its Ayurvedic Perspective.'}
              </h1>

              <p className="text-base sm:text-lg text-[#4B5854] leading-relaxed max-w-2xl">
                {lang === 'hi'
                  ? 'आयुर्वेद भोजन को केवल कैलोरी के रूप में नहीं, बल्कि पथ्य (सहायक), अपथ्य (असंतुलनकारी) और परिस्थिति-आधारित प्रभाव के रूप में देखता है। यह मंच दैनिक स्वास्थ्य स्थितियों के लिए शास्त्रीय सिद्धांतों को आधुनिक पोषण समझ से जोड़ता है।'
                  : 'In Ayurveda, no food is labelled universally good or bad. Pathya–Apathya examines how an ingredient supports (Pathya) or burdens (Apathya) your digestion depending on your health context, preparation, and timing—presented alongside modern nutritional science.'}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/conditions"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1A5653] px-6 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#13413F] shadow-sm transition-colors"
                >
                  <span>{t(uiTranslations.common.exploreConditions)}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/combinations"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C87A28] bg-[#FDF4E3] px-6 py-3 text-sm font-semibold text-[#9E5E16] hover:bg-[#FDE6BD] transition-colors"
                >
                  <Utensils className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'आहार संयोग जाँचें' : 'Check Food Combinations'}</span>
                </Link>
              </div>

              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-[#CEDACE] max-w-lg text-xs">
                <div className="rounded-lg bg-[#FFFFFF]/70 border border-[#DCE3DD] p-3">
                  <span className="block font-editorial text-2xl font-bold text-[#1A5653]">08</span>
                  <span className="text-[#4B5854] font-medium">
                    {lang === 'hi' ? 'दैनिक स्थितियाँ' : 'Everyday Conditions'}
                  </span>
                </div>
                <div className="rounded-lg bg-[#FFFFFF]/70 border border-[#DCE3DD] p-3">
                  <span className="block font-editorial text-2xl font-bold text-[#C87A28]">{foodsData.length}</span>
                  <span className="text-[#4B5854] font-medium">
                    {lang === 'hi' ? 'विश्लेषित आहार' : 'Catalogued Foods'}
                  </span>
                </div>
                <div className="rounded-lg bg-[#FFFFFF]/70 border border-[#DCE3DD] p-3">
                  <span className="block font-editorial text-2xl font-bold text-[#3B5978]">EN / हिं</span>
                  <span className="text-[#4B5854] font-medium">
                    {lang === 'hi' ? 'द्विभाषी कोश' : 'Bilingual Guide'}
                  </span>
                </div>
              </div>
            </div>

            {/* Editorial Photography Plate */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-xl border border-[#BBD6C3] bg-[#FFFFFF] p-3.5 shadow-md">
                <div className="overflow-hidden rounded-lg aspect-[4/3] bg-[#EDF2EE]">
                  <img
                    src="/images/editorial/hero-spices.jpg"
                    alt={
                      lang === 'hi'
                        ? 'पारंपरिक खरल-मूसल में ताज़ी जड़ी-बूटियाँ और मसाले'
                        : 'Traditional Indian mortar and pestle with herbs and culinary spices'
                    }
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-3 pb-1 px-1 flex items-center justify-between text-xs text-[#4B5854]">
                  <span>
                    {lang === 'hi'
                      ? 'संस्कार: पकाने व तैयारी की विधि भोजन का गुण बदलती है'
                      : 'Samskara: Traditional preparation shapes digestibility'}
                  </span>
                  <span className="rounded bg-[#E8F2EB] px-2 py-0.5 text-[#1A5653] font-semibold">
                    01
                  </span>
                </div>
              </div>
              <BotanicalSprig className="hidden xl:block absolute -bottom-8 -right-8 w-32 h-32 opacity-85 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Triad: Pathya, Apathya, Context-Dependent */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.16em] text-[#1A5653] font-semibold mb-2">
            {lang === 'hi' ? 'आहार वर्गीकरण का आधार' : 'The Pathya–Apathya Framework'}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#222B29]">
            {lang === 'hi'
              ? 'एक ही भोजन, तीन संदर्भ: पथ्य, अपथ्य और परिस्थिति-सापेक्ष'
              : 'Beyond "Good Food" and "Bad Food"'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 01 Pathya */}
          <div className="rounded-xl border border-[#86EFAC] bg-gradient-to-b from-[#ECFDF5] to-[#FFFFFF] p-6 sm:p-7 space-y-4 border-t-4 border-t-[#16A34A] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-editorial text-3xl text-[#16A34A]/50 font-semibold">01</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#166534] px-3 py-1 text-xs font-semibold text-[#FFFFFF]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {t(uiTranslations.classifications.pathya.short)}
              </span>
            </div>
            <h3 className="font-editorial text-2xl font-semibold text-[#222B29]">
              {lang === 'hi' ? 'पथ्य (अनुकूल आहार)' : 'Pathya · Supportive'}
            </h3>
            <p className="text-sm text-[#4B5854] leading-relaxed">
              {t(uiTranslations.classifications.pathya.description)}
            </p>
            <div className="border-t border-[#DCFCE7] pt-3 text-xs text-[#4B5854]">
              <strong className="text-[#166534]">
                {lang === 'hi' ? 'उदाहरण:' : 'Example:'}{' '}
              </strong>
              {lang === 'hi'
                ? 'मधुमेह में जौ (यव) और एसिड रिफ्लक्स में लौकी व धनिया जल।'
                : 'Barley (Yava) for Type 2 Diabetes; bottle gourd & coriander water for GERD.'}
            </div>
          </div>

          {/* 02 Apathya */}
          <div className="rounded-xl border border-[#FCA5A5] bg-gradient-to-b from-[#FEF2F2] to-[#FFFFFF] p-6 sm:p-7 space-y-4 border-t-4 border-t-[#DC2626] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-editorial text-3xl text-[#DC2626]/45 font-semibold">02</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C] px-3 py-1 text-xs font-semibold text-[#FFFFFF]">
                <AlertTriangle className="w-3.5 h-3.5" />
                {t(uiTranslations.classifications.apathya.short)}
              </span>
            </div>
            <h3 className="font-editorial text-2xl font-semibold text-[#222B29]">
              {lang === 'hi' ? 'अपथ्य (प्रतिकूल आहार)' : 'Apathya · Unsuitable'}
            </h3>
            <p className="text-sm text-[#4B5854] leading-relaxed">
              {t(uiTranslations.classifications.apathya.description)}
            </p>
            <div className="border-t border-[#FEE2E2] pt-3 text-xs text-[#4B5854]">
              <strong className="text-[#B91C1C]">
                {lang === 'hi' ? 'उदाहरण:' : 'Example:'}{' '}
              </strong>
              {lang === 'hi'
                ? 'उच्च रक्तचाप में नमकीन अचार और डिस्लिपिडेमिया में गहरे तले मैदा नाश्ते।'
                : 'Salted pickles in Hypertension; deep-fried refined snacks in Dyslipidemia.'}
            </div>
          </div>

          {/* 03 Context-dependent */}
          <div className="rounded-xl border border-[#FCD34D] bg-gradient-to-b from-[#FFFBEB] to-[#FFFFFF] p-6 sm:p-7 space-y-4 border-t-4 border-t-[#D97706] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-editorial text-3xl text-[#D97706]/50 font-semibold">03</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B45309] px-3 py-1 text-xs font-semibold text-[#FFFFFF]">
                <Compass className="w-3.5 h-3.5" />
                {t(uiTranslations.classifications.context.short)}
              </span>
            </div>
            <h3 className="font-editorial text-2xl font-semibold text-[#222B29]">
              {lang === 'hi' ? 'परिस्थिति-आधारित' : 'Context-Dependent'}
            </h3>
            <p className="text-sm text-[#4B5854] leading-relaxed">
              {t(uiTranslations.classifications.context.description)}
            </p>
            <div className="border-t border-[#FEF3C7] pt-3 text-xs text-[#4B5854]">
              <strong className="text-[#B45309]">
                {lang === 'hi' ? 'उदाहरण:' : 'Example:'}{' '}
              </strong>
              {lang === 'hi'
                ? 'अदरक हाइपोथायरॉइडिज़्म में पथ्य है, पर सक्रिय एसिड रिफ्लक्स में अपथ्य हो जाता है।'
                : 'Ginger supports sluggish Hypothyroidism, yet aggravates active GERD heartburn.'}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <HerbariumDivider />
      </div>

      {/* Featured Health Conditions with Prominent Ayurvedic Names */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5">
            <p className="text-xs uppercase tracking-[0.16em] text-[#C87A28] font-semibold">
              {lang === 'hi' ? 'आधुनिक स्थितियाँ एवं आयुर्वेदिक संदर्भ नाम' : 'Everyday Conditions & Ayurvedic Nomenclature'}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#222B29]">
              {lang === 'hi' ? 'आठ प्रमुख स्वास्थ्य स्थितियाँ' : 'Eight Everyday Health Conditions'}
            </h2>
          </div>
          <Link
            to="/conditions"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A5653] bg-[#E8F2EB] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1A5653] hover:bg-[#1A5653] hover:text-[#FFFFFF] transition-colors self-start"
          >
            <span>{lang === 'hi' ? 'सभी स्थितियाँ व आहार कोश देखें' : 'Open Conditions & Food Guide'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featuredConditions.map((cond, idx) => {
            const cardStyle = CONDITION_CARD_STYLES[cond.category];
            const ayurName = AYURVEDIC_SHORT_NAMES[cond.slug];
            return (
              <Link
                key={cond.slug}
                to={`/conditions/${cond.slug}`}
                className={`group editorial-card p-5 sm:p-6 flex items-start justify-between gap-4 transition-all ${cardStyle.border}`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className={`font-mono font-bold px-2 py-0.5 rounded ${cardStyle.numBg}`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${cardStyle.badge}`}>
                      {t(cond.categoryLabel)}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#222B29] group-hover:text-[#1A5653] transition-colors">
                      {t(cond.name)}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-[#1A5653] mt-0.5">
                      {lang === 'hi'
                        ? `आयुर्वेदिक संदर्भ: ${ayurName.hi}`
                        : `Ayurvedic Lens: ${ayurName.en} (${ayurName.hi})`}
                    </p>
                  </div>

                  <p className="text-sm text-[#4B5854] line-clamp-2">{t(cond.tagline)}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6B7873] group-hover:text-[#1A5653] group-hover:translate-x-0.5 transition-all shrink-0 mt-2" />
              </Link>
            );
          })}
        </div>

        <p className="text-xs text-[#6B7873] mt-4">
          {t(uiTranslations.common.classicalMappingNote)}
        </p>
      </section>

      {/* Dual-Lens Editorial Feature */}
      <section className="border-y border-[#DCE3DD] bg-gradient-to-r from-[#EDF2EE] via-[#F7EFE0]/70 to-[#EDF3F8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#DCE3DD] bg-[#FFFFFF] p-3.5 shadow-sm">
                <div className="overflow-hidden rounded-lg aspect-[4/3]">
                  <img
                    src="/images/editorial/ayurvedic-meal.jpg"
                    alt={
                      lang === 'hi'
                        ? 'संतुलित भारतीय थाली: दाल, सब्ज़ी और रोटी'
                        : 'Balanced traditional Indian thali with dal, cooked vegetables, and whole grains'
                    }
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="pt-2.5 px-1 text-xs text-[#6B7873]">
                  {lang === 'hi'
                    ? 'आयुर्वेद का षड्रस संतुलन और आधुनिक पोषण की संतुलित थाली एक दूसरे के पूरक हैं।'
                    : 'Balanced traditional plates unite sensory variety (Shad-Rasa) with fiber and micronutrient adequacy.'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#1A5653] font-semibold mb-2">
                  {lang === 'hi' ? 'हमारा शैक्षिक दृष्टिकोण' : 'Two Complementary Lenses'}
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#222B29]">
                  {lang === 'hi'
                    ? 'आयुर्वेद और आधुनिक पोषण को बिना भ्रम के साथ पढ़ना'
                    : 'How Ayurveda & Modern Nutrition Sit Side by Side'}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-xl border border-[#86EFAC] bg-[#ECFDF5]/85 p-5 space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#166534]">
                    {lang === 'hi' ? 'आयुर्वेदिक दृष्टिकोण' : 'Ayurvedic Perspective'}
                  </span>
                  <p className="text-sm text-[#4B5854] leading-relaxed">
                    {lang === 'hi'
                      ? 'भोजन के रस, गुण (लघु/गुरु), वीर्य (उष्ण/शीत), विपाक और अग्नि पर प्रभाव को देखता है। यह पकाने के तरीके, मौसम और पाचन क्षमता को केंद्र में रखता है।'
                      : 'Evaluates Rasa (taste), Guna (light/heavy), Virya (heating/cooling), Vipaka, and digestive fire (Agni)—highlighting preparation, timing, and individual tolerance.'}
                  </p>
                </div>
                <div className="rounded-xl border border-[#93C5FD] bg-[#EFF6FF]/85 p-5 space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                    {lang === 'hi' ? 'आधुनिक पोषण दृष्टिकोण' : 'Modern Nutrition'}
                  </span>
                  <p className="text-sm text-[#4B5854] leading-relaxed">
                    {lang === 'hi'
                      ? 'ग्लाइसेमिक प्रतिक्रिया, घुलनशील फाइबर, वसा की गुणवत्ता, सोडियम, और आयरन-विटामिन सी जैसे सूक्ष्म पोषक तत्वों के जैव-अवशोषण को मापता है।'
                      : 'Examines glycemic load, soluble fiber, fatty acid quality, sodium/potassium balance, and nutrient bioavailability such as Vitamin C enhancing plant iron uptake.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tools Strip (Now Vibrant & Featuring Combinations!) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Link
            to="/combinations"
            className="rounded-xl border border-[#FCD34D] bg-gradient-to-b from-[#FFFBEB] to-[#FFFFFF] p-6 hover:shadow-md transition-all group"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FEF3C7] text-[#B45309] mb-3">
              <Utensils className="w-5 h-5" strokeWidth={1.8} />
            </span>
            <h3 className="font-editorial text-2xl font-semibold text-[#222B29] group-hover:text-[#B45309]">
              {t(uiTranslations.nav.combinations)}
            </h3>
            <p className="text-sm text-[#4B5854] mt-1.5">
              {lang === 'hi'
                ? 'दो या अधिक खाद्य पदार्थ चुनकर जानें कि उनका साथ खाना पथ्य है या विरुद्ध आहार।'
                : 'Pick 2+ foods to check Ayurvedic Viruddha Ahara compatibility and nutrient synergy.'}
            </p>
          </Link>

          <Link
            to="/compare"
            className="rounded-xl border border-[#86EFAC] bg-gradient-to-b from-[#ECFDF5] to-[#FFFFFF] p-6 hover:shadow-md transition-all group"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#166534] mb-3">
              <Scale className="w-5 h-5" strokeWidth={1.8} />
            </span>
            <h3 className="font-editorial text-2xl font-semibold text-[#222B29] group-hover:text-[#166534]">
              {t(uiTranslations.nav.compare)}
            </h3>
            <p className="text-sm text-[#4B5854] mt-1.5">
              {lang === 'hi'
                ? 'दो खाद्य पदार्थों के आयुर्वेदिक गुण, पोषण और स्थिति-वार प्रभाव की सीधी तुलना करें।'
                : 'Compare two foods side by side across Rasa, Virya, fiber, and condition suitability.'}
            </p>
          </Link>

          <Link
            to="/ask"
            className="rounded-xl border border-[#93C5FD] bg-gradient-to-b from-[#EFF6FF] to-[#FFFFFF] p-6 hover:shadow-md transition-all group"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#1D4ED8] mb-3">
              <MessageCircle className="w-5 h-5" strokeWidth={1.8} />
            </span>
            <h3 className="font-editorial text-2xl font-semibold text-[#222B29] group-hover:text-[#1D4ED8]">
              {t(uiTranslations.nav.ask)}
            </h3>
            <p className="text-sm text-[#4B5854] mt-1.5">
              {lang === 'hi'
                ? 'अंग्रेज़ी या हिन्दी में पथ्य–अपथ्य, भोजन वर्गीकरण और आयुर्वेदिक शब्दों पर प्रश्न पूछें।'
                : 'Ask Gemini in English or Hindi about foods, conditions, and Ayurvedic principles.'}
            </p>
          </Link>

          <Link
            to="/learn"
            className="rounded-xl border border-[#D8B4FE] bg-gradient-to-b from-[#FAF5FF] to-[#FFFFFF] p-6 hover:shadow-md transition-all group"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3E8FF] text-[#7E22CE] mb-3">
              <BookOpen className="w-5 h-5" strokeWidth={1.8} />
            </span>
            <h3 className="font-editorial text-2xl font-semibold text-[#222B29] group-hover:text-[#7E22CE]">
              {t(uiTranslations.nav.learn)}
            </h3>
            <p className="text-sm text-[#4B5854] mt-1.5">
              {lang === 'hi'
                ? 'रस, गुण, वीर्य, विपाक, अग्नि, प्रकृति और ऋतुचर्या को आरेखों और उदाहरणों से समझें।'
                : 'Study Rasa, Guna, Virya, Vipaka, Agni, Prakriti, and seasonal Ritucharya.'}
            </p>
          </Link>
        </div>

        <DisclaimerBanner />
      </section>
    </div>
  );
};

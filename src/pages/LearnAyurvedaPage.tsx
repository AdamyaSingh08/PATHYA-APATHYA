import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import { ayurvedaConceptsData } from '../data/concepts';
import { useLanguage } from '../context/LanguageContext';
import { ShadRasaWheel, AgniFlowDiagram, BotanicalSprig } from '../components/BotanicalPlates';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

export const LearnAyurvedaPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeConceptId, setActiveConceptId] = useState<string>(ayurvedaConceptsData[0].id);

  const activeConcept =
    ayurvedaConceptsData.find((c) => c.id === activeConceptId) || ayurvedaConceptsData[0];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-[#DCE3DD] pb-10">
        <div className="lg:col-span-9 space-y-3">
          <p className="text-xs uppercase tracking-[0.16em] text-[#4E7A5B] font-semibold">
            {lang === 'hi' ? 'आयुर्वेदिक आहार सिद्धांत' : 'Foundational Principles'}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#222B29]">
            {lang === 'hi' ? 'आयुर्वेद ज्ञान: आठ मूलभूत स्तंभ' : 'Learn Ayurveda: Core Dietary Concepts'}
          </h1>
          <p className="text-base text-[#4B5854] leading-relaxed max-w-3xl">
            {lang === 'hi'
              ? 'आयुर्वेद किसी भोजन को केवल विटामिन या कैलोरी से नहीं, बल्कि उसके स्वाद (रस), गुण, ऊष्मा प्रभाव (वीर्य), पाचन परिणाम (विपाक), पाचन अग्नि, प्रकृति और मौसम (ऋतु) के संदर्भ में समझता है।'
              : 'Explore the eight foundational concepts Ayurveda uses to judge how a food interacts with your body—explained in plain language with everyday kitchen examples and Hindi terminology.'}
          </p>
        </div>
        <div className="hidden lg:flex lg:col-span-3 justify-end">
          <BotanicalSprig className="w-32 h-32 opacity-85" />
        </div>
      </div>

      {/* Interactive Concept Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Concept Index Sidebar */}
        <aside className="lg:col-span-4 space-y-2">
          {ayurvedaConceptsData.map((concept) => {
            const isActive = concept.id === activeConcept.id;
            return (
              <button
                key={concept.id}
                type="button"
                onClick={() => setActiveConceptId(concept.id)}
                className={`w-full text-left rounded-lg border px-4 py-3.5 transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                  isActive
                    ? 'border-[#1A5653] bg-[#E8F2EB]/75 text-[#1A5653]'
                    : 'border-[#DCE3DD] bg-[#FFFFFF] text-[#222B29] hover:border-[#1A5653]/45'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6B7873]">
                    <span className="font-mono font-semibold text-[#1A5653]">{concept.order}</span>
                    <span>·</span>
                    <span>{concept.sanskritTerm}</span>
                  </div>
                  <div className="font-editorial text-xl font-semibold mt-0.5">
                    {t(concept.title)}
                  </div>
                </div>
                <ArrowRight className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#1A5653]' : 'text-[#CFC6B5]'}`} />
              </button>
            );
          })}
        </aside>

        {/* Concept Monograph */}
        <article className="lg:col-span-8 editorial-card p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#DCE3DD] pb-4 space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4E7A5B]">
              {activeConcept.order} · {activeConcept.sanskritTerm}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#222B29]">
              {t(activeConcept.title)}
            </h2>
            <p className="text-sm font-medium text-[#1A5653]">{t(activeConcept.subtitle)}</p>
          </div>

          <p className="text-base text-[#222B29] leading-relaxed font-medium">
            {t(activeConcept.summary)}
          </p>

          {/* Concept-specific Visual Diagram */}
          {activeConcept.id === 'rasa' && (
            <div className="rounded-lg border border-[#DCE3DD] bg-[#F9F6EE] p-4">
              <ShadRasaWheel lang={lang} />
            </div>
          )}

          {(activeConcept.id === 'agni' || activeConcept.id === 'pathya-apathya') && (
            <div className="rounded-lg border border-[#DCE3DD] bg-[#F9F6EE] p-4">
              <AgniFlowDiagram lang={lang} />
            </div>
          )}

          <div className="space-y-3 text-sm sm:text-base text-[#4B5854] leading-relaxed">
            {activeConcept.deepExplanation.map((para, i) => (
              <p key={i}>{t(para)}</p>
            ))}
          </div>

          {/* Kitchen Examples */}
          <div className="rounded-lg border border-[#BBD6C3] bg-[#E8F2EB]/55 p-5 space-y-2.5">
            <h3 className="font-editorial text-xl font-semibold text-[#1A5653]">
              {lang === 'hi' ? 'दैनिक रसोई से उदाहरण' : 'Everyday Kitchen Examples'}
            </h3>
            <ul className="space-y-2 text-sm text-[#222B29]">
              {activeConcept.kitchenExamples.map((ex, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1A5653] mt-2 shrink-0" />
                  <span>{t(ex)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Modern Nutrition Bridge */}
          <div className="rounded-lg border border-[#DCE3DD] bg-[#F9F6EE] p-5 space-y-1.5">
            <h3 className="text-xs uppercase tracking-wider font-semibold text-[#3B5978]">
              {lang === 'hi' ? 'आधुनिक पोषण से सेतु' : 'Modern Nutritional Parallel'}
            </h3>
            <p className="text-sm text-[#4B5854] leading-relaxed">{t(activeConcept.modernBridge)}</p>
          </div>

          {/* Bilingual Note */}
          <div className="border-t border-[#DCE3DD] pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B7873]">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#1A5653]" />
              <span>
                {lang === 'hi'
                  ? `English: ${activeConcept.title.en}`
                  : `हिन्दी नाम: ${activeConcept.title.hi}`}
              </span>
            </span>
            <Link to="/quiz" className="font-semibold text-[#1A5653] hover:underline">
              {lang === 'hi' ? 'ज्ञान प्रश्नोत्तरी में अपनी समझ परखें →' : 'Test your understanding in the Quiz →'}
            </Link>
          </div>
        </article>
      </div>

      {/* Visual Reference Section: Both Diagrams Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
        <div className="editorial-card p-6 space-y-3">
          <h3 className="font-editorial text-2xl font-semibold text-[#222B29]">
            {lang === 'hi' ? 'षड्रस चक्र (Six Tastes)' : 'Shad-Rasa Botanical Compass'}
          </h3>
          <p className="text-xs text-[#4B5854]">
            {lang === 'hi'
              ? 'प्रत्येक स्वाद का वात, पित्त और कफ पर संभावित प्रभाव'
              : 'How the six tastes gently nudge Vata, Pitta, and Kapha balance.'}
          </p>
          <ShadRasaWheel lang={lang} />
        </div>

        <div className="editorial-card p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="font-editorial text-2xl font-semibold text-[#222B29]">
              {lang === 'hi' ? 'अग्नि एवं पाचन रूपांतरण' : 'Agni Transformation Model'}
            </h3>
            <p className="text-xs text-[#4B5854]">
              {lang === 'hi'
                ? 'भोजन के साथ संस्कार और पाचन अग्नि मिलकर तय करते हैं कि आहार पोषण देगा या आम बनाएगा।'
                : 'Food properties interact with your digestive strength (Agni) to yield clean nourishment (Rasa) or metabolic residue (Ama).'}
            </p>
          </div>
          <AgniFlowDiagram lang={lang} />
          <div className="rounded bg-[#E8F2EB] p-4 text-xs text-[#4B5854] leading-relaxed">
            <strong className="text-[#222B29]">
              {lang === 'hi' ? 'ऋतुचर्या संक्षेप:' : 'Seasonal Quick Note (Ritucharya):'}{' '}
            </strong>
            {lang === 'hi'
              ? 'शीत ऋतु में अग्नि प्रबल होती है; ग्रीष्म व वर्षा में हल्का व ताज़ा भोजन श्रेष्ठ रहता है।'
              : 'Agni is naturally strongest in winter and more delicate during peak summer and humid monsoon months.'}
          </div>
        </div>
      </section>

      <DisclaimerBanner variant="compact" />
    </div>
  );
};

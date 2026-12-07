import React, { useState } from 'react';
import { BookOpen, ExternalLink, FileCode2, ShieldCheck } from 'lucide-react';
import { referencesData } from '../data/references';
import { useLanguage } from '../context/LanguageContext';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

export const ReferencesPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'classical' | 'modern' | 'editorial'>('all');

  const visibleRefs =
    filter === 'all' ? referencesData : referencesData.filter((r) => r.type === filter);

  const typeBadge = (type: 'classical' | 'modern' | 'editorial') => {
    if (type === 'classical') {
      return {
        label: lang === 'hi' ? 'शास्त्रीय आयुर्वेद ग्रंथ' : 'Classical Ayurvedic Text',
        cls: 'bg-[#E8F2EB] text-[#1A5653] border-[#BBD6C3]',
      };
    }
    if (type === 'modern') {
      return {
        label: lang === 'hi' ? 'आधुनिक पोषण एवं चिकित्सा स्रोत' : 'Modern Nutrition & Public Health',
        cls: 'bg-[#FDF4E3] text-[#9E5E16] border-[#EDD3A1]',
      };
    }
    return {
      label: lang === 'hi' ? 'परियोजना संपादकीय एवं नमूना डेटा' : 'Editorial Synthesis & Editable Data',
      cls: 'bg-[#E8F2EB] text-[#4B5854] border-[#DCE3DD]',
    };
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs uppercase tracking-[0.16em] text-[#4E7A5B] font-semibold">
          {lang === 'hi' ? 'ग्रंथ सूची एवं डेटा पारदर्शिता' : 'Bibliography & Source Integrity'}
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#222B29]">
          {lang === 'hi' ? 'संदर्भ एवं प्रामाणिक स्रोत' : 'References & Sources'}
        </h1>
        <p className="text-base text-[#4B5854] leading-relaxed">
          {lang === 'hi'
            ? 'यह पृष्ठ हमारे शैक्षिक ज्ञान कोष के शास्त्रीय आयुर्वेदिक ग्रंथों और आधुनिक पोषण स्रोतों को पारदर्शी रूप से सूचीबद्ध करता है। कोई भी श्लोक संख्या या शोध-पत्र बिना सत्यापन के काल्पनिक रूप से नहीं जोड़ा गया है।'
            : 'An honest, editable bibliography separating classical Ayurvedic textual traditions from modern public-health nutrition guidelines. No chapter numbers, verse citations, or research DOIs are fabricated.'}
        </p>
      </div>

      {/* Integrity & Maintainability Notice */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="editorial-card p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#1A5653]">
            <ShieldCheck className="w-4 h-4" />
            <span>{lang === 'hi' ? 'स्रोत सत्यापन नीति' : 'Citation Honesty Policy'}</span>
          </div>
          <p className="text-xs text-[#4B5854] leading-relaxed">
            {lang === 'hi'
              ? 'जहाँ शास्त्रीय सिद्धांत सामान्य स्तर पर लिए गए हैं, वहाँ विशिष्ट श्लोक संख्या तब तक नहीं लिखी गई है जब तक किसी संपादक द्वारा मूल संस्कृत संस्करण से मिलान न किया जाए।'
              : 'Classical treatises are cited at the conceptual/varga level; specific chapter and shloka numbers are intentionally omitted unless peer-verified against a critical edition.'}
          </p>
        </div>

        <div className="editorial-card p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#222B29]">
            <FileCode2 className="w-4 h-4 text-[#4E7A5B]" />
            <span>{lang === 'hi' ? 'सरलता से संपादन योग्य डेटा' : 'Modular, Editable Knowledge Files'}</span>
          </div>
          <p className="text-xs text-[#4B5854] leading-relaxed">
            {lang === 'hi'
              ? 'खाद्य पदार्थ, स्थितियाँ, संदर्भ और अनुवाद UI घटकों से अलग src/data/ में रखे गए हैं ताकि विशेषज्ञ आसानी से इन्हें अपडेट कर सकें।'
              : 'All conditions, foods, concepts, quiz items, and references live separately from UI components inside src/data/ for easy expansion and faculty review.'}
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all', en: 'All Sources', hi: 'सभी स्रोत' },
          { key: 'classical', en: 'Classical Ayurveda', hi: 'शास्त्रीय आयुर्वेद' },
          { key: 'modern', en: 'Modern Nutrition', hi: 'आधुनिक पोषण' },
          { key: 'editorial', en: 'Editorial & Demo Notes', hi: 'संपादकीय टिप्पणी' },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key as typeof filter)}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              filter === tab.key
                ? 'bg-[#1A5653] text-[#F9F6EE]'
                : 'border border-[#DCE3DD] bg-[#FFFFFF] text-[#4B5854] hover:border-[#1A5653]/45'
            }`}
          >
            {lang === 'hi' ? tab.hi : tab.en}
          </button>
        ))}
      </div>

      {/* Source Cards */}
      <div className="space-y-4">
        {visibleRefs.map((ref) => {
          const badge = typeBadge(ref.type);
          return (
            <article key={ref.id} className="editorial-card p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`rounded border px-2.5 py-0.5 text-[11px] font-semibold ${badge.cls}`}>
                  {badge.label}
                </span>
                <span className="font-mono text-[11px] text-[#6B7873]">{ref.id}</span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#222B29] flex items-center gap-2">
                    <BookOpen className="w-4.5 h-4.5 text-[#1A5653] shrink-0" />
                    <span>{t(ref.title)}</span>
                  </h2>
                  <p className="text-xs text-[#4E7A5B] font-medium mt-0.5">{t(ref.authorOrBody)}</p>
                </div>
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-[#DCE3DD] bg-[#F9F6EE] px-3 py-1.5 text-xs font-medium text-[#1A5653] hover:bg-[#E8F2EB] shrink-0"
                  >
                    <span>{lang === 'hi' ? 'वेबसाइट' : 'Visit'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <p className="text-sm text-[#4B5854] leading-relaxed">{t(ref.scopeNote)}</p>

              <div className="rounded bg-[#F9F6EE] border border-[#DCE3DD] px-3.5 py-2.5 text-xs text-[#6B7873]">
                <strong className="text-[#4B5854]">
                  {lang === 'hi' ? 'सत्यापन एवं सीमा:' : 'Verification & Scope Note:'}{' '}
                </strong>
                {t(ref.verificationNote)}
              </div>
            </article>
          );
        })}
      </div>

      <DisclaimerBanner />
    </div>
  );
};

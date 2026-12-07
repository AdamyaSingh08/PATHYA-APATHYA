import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle, RotateCcw, Award, ArrowRight } from 'lucide-react';
import { quizQuestionsData } from '../data/quiz';
import { useLanguage } from '../context/LanguageContext';

export const QuizPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const total = quizQuestionsData.length;
  const currentQ = quizQuestionsData[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }));
  };

  const handleNext = () => {
    if (currentIdx + 1 < total) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers({});
    setFinished(false);
  };

  const score = quizQuestionsData.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  if (finished) {
    const pct = Math.round((score / total) * 100);
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="editorial-card p-8 text-center space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F2EB] text-[#1A5653]">
            <Award className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.16em] text-[#4E7A5B] font-semibold">
              {lang === 'hi' ? 'प्रश्नोत्तरी परिणाम' : 'Quiz Complete'}
            </p>
            <h1 className="font-editorial text-4xl font-semibold text-[#222B29]">
              {score} / {total} ({pct}%)
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#4B5854] max-w-xl mx-auto leading-relaxed">
            {pct >= 80
              ? lang === 'hi'
                ? 'उत्कृष्ट! आपने पथ्य–अपथ्य की परिस्थिति-आधारित समझ और आधुनिक पोषण सेतु को बहुत अच्छे से समझा है।'
                : 'Excellent grasp of contextual Pathya–Apathya logic, classical tastes/potencies, and modern nutritional bridges.'
              : pct >= 50
              ? lang === 'hi'
                ? 'अच्छा प्रयास! कुछ विशेष स्थितियों और रस-विपाक के सूक्ष्म अंतर को "आयुर्वेद ज्ञान" अनुभाग में पुनः देख सकते हैं।'
                : 'Solid foundation. Review the subtle shifts between Rasa, Virya, Vipaka, and condition contexts in Learn Ayurveda.'
              : lang === 'hi'
              ? 'शुरुआत अच्छी है! पहले "आयुर्वेद ज्ञान" और "आहार कोश" पढ़कर दोबारा अभ्यास करें।'
              : 'Good start! Explore Learn Ayurveda and the Smart Food Explorer, then try the quiz again.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 rounded-md bg-[#1A5653] px-5 py-2.5 text-sm font-medium text-[#F9F6EE] hover:bg-[#13413F] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{lang === 'hi' ? 'पुनः प्रयास करें' : 'Retake Quiz'}</span>
            </button>
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 rounded-md border border-[#1A5653] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#1A5653] hover:bg-[#E8F2EB]"
            >
              <span>{lang === 'hi' ? 'आयुर्वेद ज्ञान पढ़ें' : 'Review Learn Ayurveda'}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQ.correctIndex;

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-7">
      {/* Header & Progress */}
      <div className="rounded-2xl border border-[#D8B4FE] bg-gradient-to-r from-[#FAF5FF] via-[#FDF4E3] to-[#E8F2EB] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-block rounded-full bg-[#7E22CE] px-3 py-0.5 text-[11px] uppercase tracking-[0.14em] text-[#FFFFFF] font-semibold mb-1.5">
              {lang === 'hi' ? 'अभ्यास एवं स्व-मूल्यांकन' : 'Interactive Knowledge Check'}
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#222B29]">
              {lang === 'hi' ? 'पथ्य–अपथ्य ज्ञान प्रश्नोत्तरी' : 'Pathya–Apathya Knowledge Quiz'}
            </h1>
          </div>
          <div className="rounded-lg border border-[#BBD6C3] bg-[#FFFFFF] px-4 py-2 text-xs font-bold text-[#1A5653] shadow-2xs">
            {lang === 'hi' ? 'अंक:' : 'Score:'} {score} / {total}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-[#4B5854]">
            <span>
              {lang === 'hi' ? `प्रश्न ${currentIdx + 1} / ${total}` : `Question ${currentIdx + 1} of ${total}`}
            </span>
            <span className="font-semibold text-[#7E22CE]">{t(currentQ.topic)}</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#FFFFFF]/80 border border-[#DCE3DD] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#1A5653] via-[#C87A28] to-[#7E22CE] transition-all duration-300"
              style={{ width: `${((currentIdx + (isAnswered ? 1 : 0)) / total) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="editorial-card p-6 sm:p-8 space-y-6">
        <h2 className="font-editorial text-2xl sm:text-[1.7rem] font-semibold text-[#222B29] leading-snug">
          {t(currentQ.question)}
        </h2>

        <div className="space-y-3">
          {currentQ.options.map((opt, idx) => {
            const isChosen = selectedOption === idx;
            const isRightOption = idx === currentQ.correctIndex;

            let optionStyle =
              'border-[#DCE3DD] bg-[#F9F6EE] text-[#222B29] hover:border-[#1A5653]/60';
            if (isAnswered) {
              if (isRightOption) {
                optionStyle = 'border-[#1A5653] bg-[#E8F2EB] text-[#1A5653] font-medium';
              } else if (isChosen) {
                optionStyle = 'border-[#B94E3E] bg-[#FCECE9] text-[#B94E3E]';
              } else {
                optionStyle = 'border-[#DCE3DD] bg-[#F9F6EE]/60 text-[#6B7873]';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left rounded-lg border px-4 py-3.5 text-sm leading-relaxed transition-colors flex items-start justify-between gap-3 ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                } ${optionStyle}`}
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold mt-0.5 opacity-75">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span>{t(opt)}</span>
                </div>
                {isAnswered && isRightOption && (
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#1A5653] shrink-0 mt-0.5" />
                )}
                {isAnswered && isChosen && !isRightOption && (
                  <XCircle className="w-4.5 h-4.5 text-[#B94E3E] shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Feedback & Explanation */}
        {isAnswered && (
          <div
            className={`rounded-lg border p-4 sm:p-5 space-y-2 text-sm ${
              isCorrect
                ? 'border-[#BBD6C3] bg-[#E8F2EB]/70'
                : 'border-[#EBBDB5] bg-[#FCECE9]/65'
            }`}
          >
            <div className="font-semibold text-[#222B29]">
              {isCorrect
                ? lang === 'hi'
                  ? 'सही उत्तर!'
                  : 'Correct'
                : lang === 'hi'
                ? 'सही उत्तर नहीं — आइए समझें:'
                : 'Not quite — here is why:'}
            </div>
            <p className="text-[#4B5854] leading-relaxed">{t(currentQ.explanation)}</p>
            <p className="text-xs text-[#6B7873] pt-1">
              {lang === 'hi' ? 'संदर्भ:' : 'Basis:'} {t(currentQ.sourceNote)}
            </p>
          </div>
        )}

        {isAnswered && (
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-md bg-[#1A5653] px-5 py-2.5 text-sm font-medium text-[#F9F6EE] hover:bg-[#13413F] transition-colors cursor-pointer"
            >
              <span>
                {currentIdx + 1 < total
                  ? lang === 'hi'
                    ? 'अगला प्रश्न'
                    : 'Next Question'
                  : lang === 'hi'
                  ? 'अंतिम परिणाम देखें'
                  : 'See Final Score'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

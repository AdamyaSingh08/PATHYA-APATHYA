import React from 'react';
import { Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations';

interface DisclaimerBannerProps {
  variant?: 'default' | 'compact';
  customText?: string;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({
  variant = 'default',
  customText,
}) => {
  const { t } = useLanguage();

  return (
    <div
      className={`rounded-lg border border-[#DCE3DD] bg-[#E8F2EB] text-[#4B5854] ${
        variant === 'compact' ? 'px-4 py-3 text-xs' : 'px-5 py-4 text-sm'
      }`}
      role="note"
    >
      <div className="flex items-start gap-3">
        <Info className="w-4 h-4 text-[#1A5653] shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-[#222B29]">
            {t(uiTranslations.common.educationalDisclaimerTitle)}:{' '}
          </span>
          <span>{customText ?? t(uiTranslations.common.educationalDisclaimerBody)}</span>
        </div>
      </div>
    </div>
  );
};

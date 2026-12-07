import React from 'react';
import { CheckCircle2, AlertTriangle, Compass } from 'lucide-react';
import type { Classification } from '../types/ayurveda';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations';

interface ClassificationBadgeProps {
  classification: Classification;
  compact?: boolean;
}

export const ClassificationBadge: React.FC<ClassificationBadgeProps> = ({
  classification,
  compact = false,
}) => {
  const { t } = useLanguage();
  const cfg = uiTranslations.classifications[classification];

  const styles: Record<Classification, string> = {
    pathya: 'bg-[#E8F2EB] text-[#1A5653] border-[#BBD6C3]',
    apathya: 'bg-[#FCECE9] text-[#B94E3E] border-[#EBBDB5]',
    context: 'bg-[#FDF4E3] text-[#9E5E16] border-[#EDD3A1]',
  };

  const Icon =
    classification === 'pathya'
      ? CheckCircle2
      : classification === 'apathya'
      ? AlertTriangle
      : Compass;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 text-xs font-medium tracking-wide ${styles[classification]}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{compact ? t(cfg.short) : t(cfg.label)}</span>
    </span>
  );
};

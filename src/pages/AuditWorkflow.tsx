import { Calculator, PieChart, TrendingUp, Video, AlertTriangle, ListChecks, FileText } from 'lucide-react';
import { useLanguage } from '../i18n/context';
import { uiTranslations } from '../i18n/translations/ui';
import type { Lang } from '../i18n/context';

const stepIcons = [Calculator, PieChart, TrendingUp, Video, AlertTriangle, ListChecks, FileText];
const stepNumbers = ['01', '02', '03', '04', '05', '06', '07'];
const stepColors = ['indigo', 'blue', 'violet', 'pink', 'amber', 'emerald', 'gray'];

const colorMap: Record<string, { bg: string; border: string; text: string; iconBg: string; number: string; line: string }> = {
  indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-800', iconBg: 'bg-indigo-600', number: 'text-indigo-400', line: 'bg-indigo-200' },
  blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', iconBg: 'bg-blue-600', number: 'text-blue-400', line: 'bg-blue-200' },
  violet: { bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-800', iconBg: 'bg-violet-600', number: 'text-violet-400', line: 'bg-violet-200' },
  pink: { bg: 'bg-pink-50', border: 'border-pink-200', text: 'text-pink-800', iconBg: 'bg-pink-600', number: 'text-pink-400', line: 'bg-pink-200' },
  amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', iconBg: 'bg-amber-500', number: 'text-amber-400', line: 'bg-amber-200' },
  emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-800', iconBg: 'bg-emerald-600', number: 'text-emerald-400', line: 'bg-emerald-200' },
  gray: { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-800', iconBg: 'bg-gray-700', number: 'text-gray-400', line: 'bg-gray-200' },
};

export default function AuditWorkflow() {
  const { t, lang } = useLanguage();
  const L = lang as Lang;

  const principles = uiTranslations.workflow.principles.map(p => ({
    principle: p.title[L] ?? p.title.en,
    explanation: p.desc[L] ?? p.desc.en,
  }));

  const steps = uiTranslations.workflow.stepsData.map((s, i) => ({
    number: stepNumbers[i],
    icon: stepIcons[i],
    color: stepColors[i],
    title: s.title[L] ?? s.title.en,
    subtitle: s.subtitle[L] ?? s.subtitle.en,
    duration: s.duration[L] ?? s.duration.en,
    questions: s.questions.map(q => q[L] ?? q.en),
    outputs: s.outputs.map(o => o[L] ?? o.en),
    rationale: s.rationale[L] ?? s.rationale.en,
  }));

  const closing = uiTranslations.workflow.closing.map(c => c[L] ?? c.en);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gray-900 rounded-xl p-8">
        <p className="text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">{t('workflow.subtitle')}</p>
        <h1 className="text-3xl font-black text-white tracking-tight mb-3">{t('workflow.title')}</h1>
        <p className="text-gray-300 text-base leading-relaxed max-w-3xl">{t('workflow.desc')}</p>
        <div className="flex gap-6 mt-6 pt-6 border-t border-gray-800">
          {[
            { labelKey: 'workflow.totalTime', valueKey: 'workflow.totalTimeVal' },
            { labelKey: 'workflow.steps', valueKey: 'workflow.stepsVal' },
            { labelKey: 'workflow.output', valueKey: 'workflow.outputVal' },
          ].map(s => (
            <div key={s.labelKey}>
              <p className="text-gray-500 text-xs">{t(s.labelKey)}</p>
              <p className="text-white font-bold text-sm mt-0.5">{t(s.valueKey)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why This Order Matters */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-bold text-gray-900 text-sm mb-4">{t('workflow.whyTitle')}</h2>
        <div className="grid grid-cols-3 gap-4">
          {principles.map(p => (
            <div key={p.principle} className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm font-bold text-gray-900 mb-2">{p.principle}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{p.explanation}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-6">
        {steps.map((step, i) => {
          const c = colorMap[step.color];
          const Icon = step.icon;
          return (
            <div key={step.number} className="relative">
              {i < steps.length - 1 && (
                <div className={`absolute left-7 top-full h-6 w-0.5 ${c.line} z-10`} />
              )}

              <div className={`rounded-xl border ${c.bg} ${c.border} overflow-hidden`}>
                {/* Header */}
                <div className="flex items-center gap-5 p-5">
                  <div className={`w-14 h-14 rounded-xl ${c.iconBg} flex items-center justify-center shrink-0`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className={`text-4xl font-black ${c.number} leading-none`}>{step.number}</span>
                      <div>
                        <h3 className={`font-bold text-lg leading-tight ${c.text}`}>{step.title}</h3>
                        <p className="text-gray-500 text-sm">{step.subtitle}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-gray-400">{t('workflow.timeReq')}</p>
                    <p className={`text-sm font-bold ${c.text}`}>{step.duration}</p>
                  </div>
                </div>

                {/* Body */}
                <div className="px-5 pb-4 grid grid-cols-3 gap-5">
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">{t('workflow.questions')}</p>
                    <ul className="space-y-1.5">
                      {step.questions.map(q => (
                        <li key={q} className="flex gap-2 text-sm text-gray-700">
                          <span className="text-gray-400 shrink-0 mt-0.5">→</span>
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">{t('workflow.deliverables')}</p>
                    <ul className="space-y-1.5">
                      {step.outputs.map(o => (
                        <li key={o} className="flex gap-2 text-sm text-gray-700">
                          <span className={`shrink-0 mt-0.5 font-bold ${c.text}`}>✓</span>
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">{t('workflow.rationale')}</p>
                    <p className="text-sm text-gray-700 leading-relaxed italic">{step.rationale}</p>
                  </div>
                </div>
                {/* Benchmark Callout */}
                {uiTranslations.workflow.benchmarks && uiTranslations.workflow.benchmarks[i] && (
                  <div className={`px-5 py-3 border-t ${c.border} bg-white bg-opacity-50`}>
                    <p className="text-xs text-gray-500 italic">
                      <span className="font-bold text-gray-600 not-italic">{t('workflow.benchmarkLabel')}: </span>
                      {(uiTranslations.workflow.benchmarks[i] as Record<string, string>)[L]}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Operating Rhythm */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-5">
          <h2 className="font-bold text-gray-900 text-base">{t('workflow.rhythmTitle')}</h2>
          <p className="text-xs text-gray-400 mt-1">{t('workflow.rhythmSubtitle')}</p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {/* Daily */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
            <p className="text-indigo-700 font-bold text-sm mb-3">{t('workflow.rhythmDailyLabel')}</p>
            <ul className="space-y-2">
              {(uiTranslations.workflow.rhythmDailyItems as Array<Record<string, string>>).map((item, i) => (
                <li key={i} className="flex gap-2 text-xs text-gray-700">
                  <span className="text-indigo-400 shrink-0 mt-0.5 font-bold">→</span>
                  {item[L]}
                </li>
              ))}
            </ul>
          </div>
          {/* Weekly */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="text-amber-700 font-bold text-sm mb-3">{t('workflow.rhythmWeeklyLabel')}</p>
            <ul className="space-y-2">
              {(uiTranslations.workflow.rhythmWeeklyItems as Array<Record<string, string>>).map((item, i) => (
                <li key={i} className="flex gap-2 text-xs text-gray-700">
                  <span className="text-amber-400 shrink-0 mt-0.5 font-bold">→</span>
                  {item[L]}
                </li>
              ))}
            </ul>
          </div>
          {/* Monthly */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <p className="text-emerald-700 font-bold text-sm mb-3">{t('workflow.rhythmMonthlyLabel')}</p>
            <ul className="space-y-2">
              {(uiTranslations.workflow.rhythmMonthlyItems as Array<Record<string, string>>).map((item, i) => (
                <li key={i} className="flex gap-2 text-xs text-gray-700">
                  <span className="text-emerald-400 shrink-0 mt-0.5 font-bold">→</span>
                  {item[L]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Closing Statement */}
      <div className="bg-gray-900 rounded-xl p-8">
        <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-4">{t('workflow.mandate')}</p>
        <blockquote className="text-white text-xl font-semibold leading-relaxed max-w-3xl">
          {t('workflow.quote')}
        </blockquote>
        <div className="mt-6 pt-6 border-t border-gray-800 grid grid-cols-3 gap-4 text-sm text-gray-400">
          {closing.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
    </div>
  );
}

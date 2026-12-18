import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock, Plus, Trash2 } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  ScreenTimePosterCanvas,
  THEME_OPTIONS,
} from './components/ScreenTimePosterCanvas';
import { HABIT_ICON_OPTIONS } from './components/posterVectorArt';
import type {
  HabitIconId,
  HabitItem,
  HostContext,
  HostTier,
  PaperSize,
  ScreenTimeFormState,
  StarCount,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_SLUG = 'screen-time-rules-poster-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;
const MIN_HABITS = 4;
const MAX_HABITS = 9;
const MIN_BONUS = 3;
const MAX_BONUS = 9;

const DEFAULT_HABITS: HabitItem[] = [
  { id: 'habit-1', label: 'MADE YOUR BED', icon: 'bed' },
  { id: 'habit-2', label: 'GOTTEN DRESSED', icon: 'shirt' },
  { id: 'habit-3', label: 'BRUSHED YOUR TEETH', icon: 'teeth' },
  { id: 'habit-4', label: 'EATEN BREAKFAST', icon: 'breakfast' },
  { id: 'habit-5', label: 'DONE SOMETHING CREATIVE', icon: 'lightbulb' },
  { id: 'habit-6', label: 'READ FOR 10 MINUTES', icon: 'book' },
  { id: 'habit-7', label: 'HELPED WITH A CHORE', icon: 'broom' },
];

const DEFAULT_BONUS_ACTIVITIES: string[] = [
  'WRITE SOMETHING',
  'CLEAN',
  'HELP YOUR PARENT',
  'PLAY A GAME',
  'ACTIVITY',
  'ORGANIZE / DE-CLUTTER',
  'LISTEN TO MUSIC',
  'PLAY OUTSIDE',
];

const DEFAULT_FORM_STATE: ScreenTimeFormState = {
  headline: 'SCREEN TIME',
  subheadline: 'RULES',
  childName: '',
  checklistHeading: 'TODAY HAVE YOU?',
  habits: DEFAULT_HABITS,
  timeGateQuestion: 'IS IT PAST 11 AM?',
  yesLabel: 'YES',
  noLabel: 'NO',
  showFlowArrows: true,
  screenTimeRule: 'PROCEED TO SCREEN TIME? (2 HOURS)',
  bonusHeading: 'BONUS SCREEN TIME:',
  bonusSubrule: '(30 MINUTE EACH FOR 30 MINS SCREEN TIME)',
  bonusActivities: DEFAULT_BONUS_ACTIVITIES,
  goalLabel: "THIS WEEK'S GOAL:",
  goalText: '',
  starCount: 5,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_ICON_IDS = new Set<HabitIconId>(
  HABIT_ICON_OPTIONS.map((option) => option.id)
);
const VALID_STAR_COUNTS = new Set<StarCount>([3, 5, 7]);

function sanitizeHabits(raw: unknown, fallback: HabitItem[]): HabitItem[] {
  if (!Array.isArray(raw)) {
    return fallback;
  }
  const cleaned: HabitItem[] = [];
  for (let i = 0; i < raw.length && cleaned.length < MAX_HABITS; i++) {
    const entry = raw[i];
    if (!entry || typeof entry !== 'object') {
      continue;
    }
    const rec = entry as Record<string, unknown>;
    const id =
      typeof rec.id === 'string' && rec.id.trim().length > 0
        ? rec.id.slice(0, 32)
        : `habit-restored-${i + 1}`;
    const label = typeof rec.label === 'string' ? rec.label.slice(0, 34) : '';
    const icon: HabitIconId =
      typeof rec.icon === 'string' && VALID_ICON_IDS.has(rec.icon as HabitIconId)
        ? (rec.icon as HabitIconId)
        : 'none';
    cleaned.push({ id, label, icon });
  }
  return cleaned.length >= MIN_HABITS ? cleaned : fallback;
}

function sanitizeBonusActivities(raw: unknown, fallback: string[]): string[] {
  if (!Array.isArray(raw)) {
    return fallback;
  }
  const cleaned = raw
    .filter((item): item is string => typeof item === 'string')
    .slice(0, MAX_BONUS)
    .map((item) => item.slice(0, 26));
  return cleaned.length >= MIN_BONUS ? cleaned : fallback;
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: ScreenTimeFormState
): ScreenTimeFormState {
  const headline =
    typeof raw.headline === 'string' ? raw.headline.slice(0, 24) : defaults.headline;
  const subheadline =
    typeof raw.subheadline === 'string'
      ? raw.subheadline.slice(0, 24)
      : defaults.subheadline;
  const childName =
    typeof raw.childName === 'string' ? raw.childName.slice(0, 32) : defaults.childName;
  const checklistHeading =
    typeof raw.checklistHeading === 'string'
      ? raw.checklistHeading.slice(0, 36)
      : defaults.checklistHeading;
  const habits = sanitizeHabits(raw.habits, defaults.habits);
  const timeGateQuestion =
    typeof raw.timeGateQuestion === 'string'
      ? raw.timeGateQuestion.slice(0, 36)
      : defaults.timeGateQuestion;
  const yesLabel =
    typeof raw.yesLabel === 'string' ? raw.yesLabel.slice(0, 10) : defaults.yesLabel;
  const noLabel =
    typeof raw.noLabel === 'string' ? raw.noLabel.slice(0, 10) : defaults.noLabel;
  const showFlowArrows =
    typeof raw.showFlowArrows === 'boolean'
      ? raw.showFlowArrows
      : defaults.showFlowArrows;
  const screenTimeRule =
    typeof raw.screenTimeRule === 'string'
      ? raw.screenTimeRule.slice(0, 56)
      : defaults.screenTimeRule;
  const bonusHeading =
    typeof raw.bonusHeading === 'string'
      ? raw.bonusHeading.slice(0, 32)
      : defaults.bonusHeading;
  const bonusSubrule =
    typeof raw.bonusSubrule === 'string'
      ? raw.bonusSubrule.slice(0, 64)
      : defaults.bonusSubrule;
  const bonusActivities = sanitizeBonusActivities(
    raw.bonusActivities,
    defaults.bonusActivities
  );
  const goalLabel =
    typeof raw.goalLabel === 'string' ? raw.goalLabel.slice(0, 32) : defaults.goalLabel;
  const goalText =
    typeof raw.goalText === 'string' ? raw.goalText.slice(0, 48) : defaults.goalText;
  const starCount: StarCount =
    typeof raw.starCount === 'number' && VALID_STAR_COUNTS.has(raw.starCount as StarCount)
      ? (raw.starCount as StarCount)
      : defaults.starCount;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    headline,
    subheadline,
    childName,
    checklistHeading,
    habits,
    timeGateQuestion,
    yesLabel,
    noLabel,
    showFlowArrows,
    screenTimeRule,
    bonusHeading,
    bonusSubrule,
    bonusActivities,
    goalLabel,
    goalText,
    starCount,
    paperSize,
    themeId,
  };
}

function toSafeFilename(headline: string, subheadline: string, childName: string): string {
  const combined = [childName, headline, subheadline]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(' ');
  const slug = combined
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    headline,
    subheadline,
    childName,
    checklistHeading,
    habits,
    timeGateQuestion,
    yesLabel,
    noLabel,
    showFlowArrows,
    screenTimeRule,
    bonusHeading,
    bonusSubrule,
    bonusActivities,
    goalLabel,
    goalText,
    starCount,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof ScreenTimeFormState>(field: K, value: ScreenTimeFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const handleUpdateHabit = useCallback(
    (id: string, patch: Partial<Pick<HabitItem, 'label' | 'icon'>>) => {
      setFormState((prev) => ({
        ...prev,
        habits: prev.habits.map((item) =>
          item.id === id ? { ...item, ...patch } : item
        ),
      }));
    },
    [setFormState]
  );

  const handleAddHabit = useCallback(() => {
    setFormState((prev) => {
      if (prev.habits.length >= MAX_HABITS) {
        return prev;
      }
      const nextIndex = prev.habits.length + 1;
      const defaultIcons: HabitIconId[] = [
        'pencil',
        'water',
        'sun',
        'music',
        'heart',
      ];
      const icon = defaultIcons[(nextIndex - 1) % defaultIcons.length];
      return {
        ...prev,
        habits: [
          ...prev.habits,
          {
            id: `habit-${Date.now()}-${nextIndex}`,
            label: 'FINISHED HOMEWORK',
            icon,
          },
        ],
      };
    });
  }, [setFormState]);

  const handleRemoveHabit = useCallback(
    (id: string) => {
      setFormState((prev) => {
        if (prev.habits.length <= MIN_HABITS) {
          return prev;
        }
        return {
          ...prev,
          habits: prev.habits.filter((item) => item.id !== id),
        };
      });
    },
    [setFormState]
  );

  const handleUpdateBonus = useCallback(
    (index: number, value: string) => {
      setFormState((prev) => ({
        ...prev,
        bonusActivities: prev.bonusActivities.map((item, idx) =>
          idx === index ? value.slice(0, 26) : item
        ),
      }));
    },
    [setFormState]
  );

  const handleAddBonus = useCallback(() => {
    setFormState((prev) => {
      if (prev.bonusActivities.length >= MAX_BONUS) {
        return prev;
      }
      return {
        ...prev,
        bonusActivities: [...prev.bonusActivities, 'DRAW OR CRAFT'],
      };
    });
  }, [setFormState]);

  const handleRemoveBonus = useCallback(
    (index: number) => {
      setFormState((prev) => {
        if (prev.bonusActivities.length <= MIN_BONUS) {
          return prev;
        }
        return {
          ...prev,
          bonusActivities: prev.bonusActivities.filter((_, idx) => idx !== index),
        };
      });
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Poster reset',
      detail: 'Restored default habits, rules, bonus list, US Letter size, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(headline, subheadline, childName);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Poster Header */}
      <section aria-labelledby="section-header" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-header" className="text-xs font-semibold text-slate-900">
            1. Poster Header
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="poster-headline" className="text-xs font-medium text-slate-700">
                Headline
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headline.length}/24
              </span>
            </div>
            <input
              id="poster-headline"
              type="text"
              value={headline}
              maxLength={24}
              onChange={(e) => updateFormField('headline', e.target.value)}
              placeholder="SCREEN TIME"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="poster-subheadline" className="text-xs font-medium text-slate-700">
                Subheadline
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {subheadline.length}/24
              </span>
            </div>
            <input
              id="poster-subheadline"
              type="text"
              value={subheadline}
              maxLength={24}
              onChange={(e) => updateFormField('subheadline', e.target.value)}
              placeholder="RULES"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="child-name" className="text-xs font-medium text-slate-700">
              Child or Family Name (Optional)
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {childName.length}/32
            </span>
          </div>
          <input
            id="child-name"
            type="text"
            value={childName}
            maxLength={32}
            onChange={(e) => updateFormField('childName', e.target.value)}
            placeholder="e.g. Alex's Daily Chart"
            className={INPUT_CLASS}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Daily Habit Checklist */}
      <section aria-labelledby="section-habits" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-habits" className="text-xs font-semibold text-slate-900">
            2. Daily Habit Checklist
          </h2>
          <span className="text-[11px] text-slate-500 font-mono font-tabular whitespace-nowrap">
            {habits.length}/{MAX_HABITS} items
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="checklist-heading" className="text-xs font-medium text-slate-700">
              Checklist Heading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {checklistHeading.length}/36
            </span>
          </div>
          <input
            id="checklist-heading"
            type="text"
            value={checklistHeading}
            maxLength={36}
            onChange={(e) => updateFormField('checklistHeading', e.target.value)}
            placeholder="TODAY HAVE YOU?"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-2">
          {habits.map((habit, index) => (
            <div key={habit.id} className="flex items-center gap-1.5">
              <input
                type="text"
                aria-label={`Habit ${index + 1} label`}
                value={habit.label}
                maxLength={34}
                onChange={(e) =>
                  handleUpdateHabit(habit.id, { label: e.target.value })
                }
                placeholder={`Habit ${index + 1}`}
                className="flex-1 min-w-0 min-h-[38px] px-2.5 py-1.5 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-lg placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
              />
              <select
                aria-label={`Habit ${index + 1} icon`}
                value={habit.icon}
                onChange={(e) =>
                  handleUpdateHabit(habit.id, {
                    icon: e.target.value as HabitIconId,
                  })
                }
                className="w-[106px] shrink-0 min-h-[38px] px-2 py-1.5 text-base lg:text-xs text-slate-700 bg-slate-50/70 border border-slate-300 rounded-lg hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors cursor-pointer"
              >
                {HABIT_ICON_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => handleRemoveHabit(habit.id)}
                disabled={habits.length <= MIN_HABITS}
                aria-label={`Remove habit ${index + 1}`}
                className="min-w-[34px] min-h-[38px] rounded-lg border border-slate-200 text-slate-400 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-35 disabled:cursor-not-allowed inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={handleAddHabit}
          disabled={habits.length >= MAX_HABITS}
          className="w-full min-h-[36px] px-3 py-1.5 rounded-xl border border-dashed border-slate-300 text-xs font-medium text-slate-700 hover:border-slate-900 hover:text-slate-900 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {habits.length >= MAX_HABITS ? 'Maximum 9 habits reached' : 'Add Habit'}
          </span>
        </button>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Time Gate & Screen Limit */}
      <section aria-labelledby="section-time-gate" className="space-y-3.5">
        <h2 id="section-time-gate" className="text-xs font-semibold text-slate-900">
          3. Time Gate &amp; Screen Limit
        </h2>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="time-gate-q" className="text-xs font-medium text-slate-700">
              Time Gate Question
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {timeGateQuestion.length}/36
            </span>
          </div>
          <input
            id="time-gate-q"
            type="text"
            value={timeGateQuestion}
            maxLength={36}
            onChange={(e) => updateFormField('timeGateQuestion', e.target.value)}
            placeholder="IS IT PAST 11 AM?"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label htmlFor="yes-label" className="text-xs font-medium text-slate-700 block">
              Yes Checkbox Label
            </label>
            <input
              id="yes-label"
              type="text"
              value={yesLabel}
              maxLength={10}
              onChange={(e) => updateFormField('yesLabel', e.target.value)}
              placeholder="YES"
              className={INPUT_CLASS}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="no-label" className="text-xs font-medium text-slate-700 block">
              No Checkbox Label
            </label>
            <input
              id="no-label"
              type="text"
              value={noLabel}
              maxLength={10}
              onChange={(e) => updateFormField('noLabel', e.target.value)}
              placeholder="NO"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="screen-time-rule" className="text-xs font-medium text-slate-700">
              Screen Time Allowance Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {screenTimeRule.length}/56
            </span>
          </div>
          <input
            id="screen-time-rule"
            type="text"
            value={screenTimeRule}
            maxLength={56}
            onChange={(e) => updateFormField('screenTimeRule', e.target.value)}
            placeholder="PROCEED TO SCREEN TIME? (2 HOURS)"
            className={INPUT_CLASS}
          />
        </div>

        <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer select-none pt-0.5">
          <input
            type="checkbox"
            checked={showFlowArrows}
            onChange={(e) => updateFormField('showFlowArrows', e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
          />
          <span>Show curved YES / NO decision flow arrows</span>
        </label>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Bonus Screen Time */}
      <section aria-labelledby="section-bonus" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-bonus" className="text-xs font-semibold text-slate-900">
            4. Bonus Screen Time
          </h2>
          <span className="text-[11px] text-slate-500 font-mono font-tabular whitespace-nowrap">
            {bonusActivities.length}/{MAX_BONUS} activities
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="bonus-heading" className="text-xs font-medium text-slate-700">
              Section Heading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {bonusHeading.length}/32
            </span>
          </div>
          <input
            id="bonus-heading"
            type="text"
            value={bonusHeading}
            maxLength={32}
            onChange={(e) => updateFormField('bonusHeading', e.target.value)}
            placeholder="BONUS SCREEN TIME:"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="bonus-subrule" className="text-xs font-medium text-slate-700">
              Bonus Rule Detail
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {bonusSubrule.length}/64
            </span>
          </div>
          <input
            id="bonus-subrule"
            type="text"
            value={bonusSubrule}
            maxLength={64}
            onChange={(e) => updateFormField('bonusSubrule', e.target.value)}
            placeholder="(30 MINUTE EACH FOR 30 MINS SCREEN TIME)"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-2">
          {bonusActivities.map((activity, index) => (
            <div key={`bonus-input-${index}`} className="flex items-center gap-1.5">
              <input
                type="text"
                aria-label={`Bonus activity ${index + 1}`}
                value={activity}
                maxLength={26}
                onChange={(e) => handleUpdateBonus(index, e.target.value)}
                placeholder={`Bonus activity ${index + 1}`}
                className="flex-1 min-w-0 min-h-[38px] px-2.5 py-1.5 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-lg placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => handleRemoveBonus(index)}
                disabled={bonusActivities.length <= MIN_BONUS}
                aria-label={`Remove bonus activity ${index + 1}`}
                className="min-w-[34px] min-h-[38px] rounded-lg border border-slate-200 text-slate-400 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-35 disabled:cursor-not-allowed inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={handleAddBonus}
          disabled={bonusActivities.length >= MAX_BONUS}
          className="w-full min-h-[36px] px-3 py-1.5 rounded-xl border border-dashed border-slate-300 text-xs font-medium text-slate-700 hover:border-slate-900 hover:text-slate-900 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {bonusActivities.length >= MAX_BONUS
              ? 'Maximum 9 activities reached'
              : 'Add Bonus Activity'}
          </span>
        </button>
      </section>

      <div className="border-t border-slate-100" />

      {/* 5. Weekly Goal & Stars */}
      <section aria-labelledby="section-goal" className="space-y-3.5">
        <h2 id="section-goal" className="text-xs font-semibold text-slate-900">
          5. Weekly Goal &amp; Stars
        </h2>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="goal-label" className="text-xs font-medium text-slate-700">
              Goal Prompt
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {goalLabel.length}/32
            </span>
          </div>
          <input
            id="goal-label"
            type="text"
            value={goalLabel}
            maxLength={32}
            onChange={(e) => updateFormField('goalLabel', e.target.value)}
            placeholder="THIS WEEK'S GOAL:"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="goal-text" className="text-xs font-medium text-slate-700">
              Pre-filled Goal (Optional)
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {goalText.length}/48
            </span>
          </div>
          <input
            id="goal-text"
            type="text"
            value={goalText}
            maxLength={48}
            onChange={(e) => updateFormField('goalText', e.target.value)}
            placeholder="Leave blank to write in by hand"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Progress Stars
          </span>
          <div
            role="group"
            aria-label="Number of weekly goal stars"
            className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {([3, 5, 7] as StarCount[]).map((count) => {
              const isSelected = starCount === count;
              return (
                <button
                  key={count}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('starCount', count)}
                  className={`min-h-[32px] px-2 py-1 rounded-lg text-xs font-medium font-tabular whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {count} Stars
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 6. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            6. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 28–80 lb (105–220 gsm) matte cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; in your PDF viewer so checkboxes, controller art, and
          36 pt safe margins print cleanly for standard frames.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Reusable Dry-Erase Setup
          </strong>
          Laminate the sheet or slip it into a clear dry-erase pocket or glass frame so kids can
          check off daily habits and color weekly stars every week.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Crisp 100% Vector Paths
          </strong>
          Every letter, game controller line, habit icon, and star exports as pure scalable vectors
          for razor-sharp home inkjet or print-shop results.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Screen Time Rules Poster Maker"
      toolSubtitle="Daily habit checklist & gaming rules chart"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <ScreenTimePosterCanvas
          form={formState}
          paper={paper}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}

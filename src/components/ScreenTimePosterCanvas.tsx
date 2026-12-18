import React from 'react';
import type {
  HostTier,
  PaperConfig,
  ScreenTimeFormState,
  ThemeId,
  ThemeOption,
} from '../types/print';
import {
  GamingClusterArt,
  HabitVectorIcon,
  HeadlineAccentFlower,
  VectorStar,
  type VectorArtPalette,
} from './posterVectorArt';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white line-art for everyday low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#64748B]'],
  },
  {
    id: 'playful-color',
    name: 'Playful Color',
    description: 'Rainbow headline, teal checklists, coral arrows & vibrant controller',
    isPro: true,
    swatchClasses: ['bg-[#E4454B]', 'bg-[#1A9BA5]', 'bg-[#B852C7]'],
  },
  {
    id: 'arcade-cool',
    name: 'Arcade Cool',
    description: 'Deep navy, electric cyan & cobalt modern gaming wall chart',
    isPro: true,
    swatchClasses: ['bg-[#1E293B]', 'bg-[#0284C7]', 'bg-[#4F46E5]'],
  },
  {
    id: 'warm-morandi',
    name: 'Warm Morandi',
    description: 'Soft alabaster paper with sage, dusty rose & warm ochre tones',
    isPro: true,
    swatchClasses: ['bg-[#FAF7F2]', 'bg-[#5D8377]', 'bg-[#C9725B]'],
  },
];

interface PosterThemePalette {
  pageFill: string;
  headlineColors: string[];
  showHeadlineFlower: boolean;
  flowerPetal: string;
  flowerCenter: string;
  subheadlineFill: string;
  childNameFill: string;
  sectionHeadingFill: string;
  bodyTextFill: string;
  checkboxFill: string;
  checkboxStroke: string;
  arrowColor: string;
  bonusHeadingFill: string;
  bonusSubruleFill: string;
  bonusItemColors: string[];
  goalColor: string;
  goalTextFill: string;
  starFill: string;
  starStroke: string;
  titleFont: string;
  bodyFont: string;
  accentFont: string;
  art: VectorArtPalette;
}

const THEME_PALETTES: Record<ThemeId, PosterThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    headlineColors: ['#111111'],
    showHeadlineFlower: false,
    flowerPetal: '#111111',
    flowerCenter: '#FFFFFF',
    subheadlineFill: '#111111',
    childNameFill: '#475569',
    sectionHeadingFill: '#111111',
    bodyTextFill: '#111111',
    checkboxFill: '#FFFFFF',
    checkboxStroke: '#111111',
    arrowColor: '#333333',
    bonusHeadingFill: '#111111',
    bonusSubruleFill: '#444444',
    bonusItemColors: ['#222222', '#222222', '#222222'],
    goalColor: '#111111',
    goalTextFill: '#222222',
    starFill: '#FFFFFF',
    starStroke: '#111111',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    accentFont: '"Helvetica", Arial, sans-serif',
    art: {
      isMonochrome: true,
      stroke: '#111111',
      tabletBezel: '#FFFFFF',
      tabletScreen: '#F8FAFC',
      tabletHighlight: '#E2E8F0',
      clapperBody: '#FFFFFF',
      clapperStripe: '#111111',
      clapperLines: '#666666',
      controllerBody: '#FFFFFF',
      controllerInner: '#F1F5F9',
      controllerTrim: '#FFFFFF',
      controllerButtons: ['#FFFFFF', '#FFFFFF', '#FFFFFF', '#FFFFFF'],
      iconPrimary: '#FFFFFF',
      iconSecondary: '#FFFFFF',
      iconAccent: '#FFFFFF',
      iconWarm: '#FFFFFF',
      iconSoft: '#FFFFFF',
      iconWhite: '#FFFFFF',
    },
  },
  'playful-color': {
    pageFill: '#FFFFFF',
    headlineColors: [
      '#E4454B',
      '#F3BA32',
      '#28ABA0',
      '#F28E2B',
      '#129E94',
      '#EE6E9A',
      '#E4454B',
      '#F3BA32',
      '#28ABA0',
      '#1A9BA5',
      '#EE6E9A',
    ],
    showHeadlineFlower: true,
    flowerPetal: '#F8D44C',
    flowerCenter: '#EE6E9A',
    subheadlineFill: '#111111',
    childNameFill: '#64748B',
    sectionHeadingFill: '#1A9BA5',
    bodyTextFill: '#111111',
    checkboxFill: '#FFFFFF',
    checkboxStroke: '#1E293B',
    arrowColor: '#EE6B86',
    bonusHeadingFill: '#B852C7',
    bonusSubruleFill: '#9B42AA',
    bonusItemColors: [
      '#C89328',
      '#287F8C',
      '#C5787E',
      '#395C91',
      '#C6866A',
      '#1F858D',
      '#287A82',
      '#2C8C7E',
      '#8E59A8',
    ],
    goalColor: '#1B3B82',
    goalTextFill: '#1E293B',
    starFill: '#FFFFFF',
    starStroke: '#222222',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    accentFont: '"Helvetica", Arial, sans-serif',
    art: {
      isMonochrome: false,
      stroke: '#1E293B',
      tabletBezel: '#7C4DFF',
      tabletScreen: '#9F7AEA',
      tabletHighlight: '#C4B5FD',
      clapperBody: '#2D2A32',
      clapperStripe: '#F8FAFC',
      clapperLines: '#94A3B8',
      controllerBody: '#288B99',
      controllerInner: '#1E5B6B',
      controllerTrim: '#153F4D',
      controllerButtons: ['#F4C430', '#EE6E9A', '#4CC9F0', '#52B788'],
      iconPrimary: '#28ABA0',
      iconSecondary: '#64B5F6',
      iconAccent: '#EE6E9A',
      iconWarm: '#F4C430',
      iconSoft: '#F1F5F9',
      iconWhite: '#FFFFFF',
    },
  },
  'arcade-cool': {
    pageFill: '#F8FAFC',
    headlineColors: ['#0F172A', '#0284C7', '#4F46E5', '#0EA5E9', '#1E293B'],
    showHeadlineFlower: false,
    flowerPetal: '#38BDF8',
    flowerCenter: '#0F172A',
    subheadlineFill: '#0284C7',
    childNameFill: '#475569',
    sectionHeadingFill: '#0369A1',
    bodyTextFill: '#0F172A',
    checkboxFill: '#FFFFFF',
    checkboxStroke: '#1E293B',
    arrowColor: '#0EA5E9',
    bonusHeadingFill: '#4338CA',
    bonusSubruleFill: '#4F46E5',
    bonusItemColors: [
      '#0369A1',
      '#4338CA',
      '#0F766E',
      '#1D4ED8',
      '#334155',
      '#0284C7',
      '#4F46E5',
      '#0D9488',
      '#1E40AF',
    ],
    goalColor: '#0F172A',
    goalTextFill: '#1E293B',
    starFill: '#FFFFFF',
    starStroke: '#0284C7',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    accentFont: '"Helvetica", Arial, sans-serif',
    art: {
      isMonochrome: false,
      stroke: '#0F172A',
      tabletBezel: '#1E293B',
      tabletScreen: '#38BDF8',
      tabletHighlight: '#BAE6FD',
      clapperBody: '#0F172A',
      clapperStripe: '#E2E8F0',
      clapperLines: '#64748B',
      controllerBody: '#2563EB',
      controllerInner: '#1E3A8A',
      controllerTrim: '#0F172A',
      controllerButtons: ['#38BDF8', '#F59E0B', '#10B981', '#F43F5E'],
      iconPrimary: '#0EA5E9',
      iconSecondary: '#6366F1',
      iconAccent: '#4F46E5',
      iconWarm: '#38BDF8',
      iconSoft: '#E2E8F0',
      iconWhite: '#FFFFFF',
    },
  },
  'warm-morandi': {
    pageFill: '#FAF7F2',
    headlineColors: ['#C9725B', '#5D8377', '#C6934B', '#7F6A7B', '#4B5E6B'],
    showHeadlineFlower: true,
    flowerPetal: '#DFB68A',
    flowerCenter: '#C9725B',
    subheadlineFill: '#33302E',
    childNameFill: '#786F68',
    sectionHeadingFill: '#5D8377',
    bodyTextFill: '#33302E',
    checkboxFill: '#FAF7F2',
    checkboxStroke: '#4A433E',
    arrowColor: '#C9725B',
    bonusHeadingFill: '#8C6473',
    bonusSubruleFill: '#7C616B',
    bonusItemColors: [
      '#B57D43',
      '#54786D',
      '#B56C63',
      '#5B6E82',
      '#A8725A',
      '#4E7574',
      '#7C677A',
      '#64806A',
      '#9B6B56',
    ],
    goalColor: '#485A6B',
    goalTextFill: '#33302E',
    starFill: '#FAF7F2',
    starStroke: '#5D8377',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    accentFont: '"Times", Georgia, serif',
    art: {
      isMonochrome: false,
      stroke: '#3B3532',
      tabletBezel: '#8C6D7B',
      tabletScreen: '#B89CA8',
      tabletHighlight: '#DECED5',
      clapperBody: '#4A433E',
      clapperStripe: '#F5EFE6',
      clapperLines: '#A89F96',
      controllerBody: '#5D8377',
      controllerInner: '#436158',
      controllerTrim: '#344A44',
      controllerButtons: ['#DFB68A', '#C9725B', '#8EAAB5', '#9AB09C'],
      iconPrimary: '#5D8377',
      iconSecondary: '#8EAAB5',
      iconAccent: '#C9725B',
      iconWarm: '#DFB68A',
      iconSoft: '#EDE6DC',
      iconWhite: '#FAF7F2',
    },
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function splitTwoLines(text: string, maxPerLine: number): [string, string | null] {
  const cleaned = text.trim();
  if (cleaned.length <= maxPerLine) {
    return [cleaned, null];
  }
  const mid = Math.floor(cleaned.length / 2);
  let splitIndex = cleaned.lastIndexOf(' ', mid + 4);
  if (splitIndex < 6) {
    splitIndex = cleaned.indexOf(' ', mid - 4);
  }
  if (splitIndex < 1) {
    return [cleaned.slice(0, maxPerLine), cleaned.slice(maxPerLine)];
  }
  return [cleaned.slice(0, splitIndex).trim(), cleaned.slice(splitIndex + 1).trim()];
}

function estimateTextWidth(text: string, fontSize: number, bold = false): number {
  const factor = bold ? 0.65 : 0.56;
  return text.length * fontSize * factor;
}

export interface ScreenTimePosterCanvasProps {
  form: ScreenTimeFormState;
  paper: PaperConfig;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function ScreenTimePosterCanvas({
  form,
  paper,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: ScreenTimePosterCanvasProps) {
  const palette = THEME_PALETTES[form.themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === form.themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const isA4 = paper.id === 'a4';
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const contentX = innerX + 16;
  const contentRightX = innerX + innerW - 16;
  const contentW = contentRightX - contentX;
  const centerX = widthPt / 2;

  const headline = clampText(form.headline || 'SCREEN TIME', 24).toUpperCase();
  const subheadline = clampText(form.subheadline || 'RULES', 24).toUpperCase();
  const childName = clampText(form.childName, 32);
  const checklistHeading = clampText(
    form.checklistHeading || 'TODAY HAVE YOU?',
    36
  ).toUpperCase();
  const timeGateQuestion = clampText(
    form.timeGateQuestion || 'IS IT PAST 11 AM?',
    36
  ).toUpperCase();
  const yesLabel = clampText(form.yesLabel || 'YES', 10).toUpperCase();
  const noLabel = clampText(form.noLabel || 'NO', 10).toUpperCase();
  const screenTimeRule = clampText(
    form.screenTimeRule || 'PROCEED TO SCREEN TIME? (2 HOURS)',
    56
  ).toUpperCase();
  const bonusHeading = clampText(
    form.bonusHeading || 'BONUS SCREEN TIME:',
    32
  ).toUpperCase();
  const bonusSubrule = clampText(form.bonusSubrule, 64).toUpperCase();
  const goalLabel = clampText(
    form.goalLabel || "THIS WEEK'S GOAL:",
    32
  ).toUpperCase();
  const goalText = clampText(form.goalText, 48);

  const visibleHabits = form.habits.slice(0, 9);
  const habitCount = visibleHabits.length;
  const visibleBonus = form.bonusActivities
    .map((item) => clampText(item, 26).toUpperCase())
    .filter((item) => item.length > 0)
    .slice(0, 9);

  // Adaptive headline sizing so long titles never collide with the top-right gaming cluster
  const maxHeadlineWidth = contentW - 156;
  const baseHeadlineSize = headline.length <= 12 ? 38 : headline.length <= 16 ? 31 : 24;
  const estHeadlineW = estimateTextWidth(headline, baseHeadlineSize, true);
  const headlineFontSize =
    estHeadlineW > maxHeadlineWidth
      ? Math.max(20, Math.floor((maxHeadlineWidth / estHeadlineW) * baseHeadlineSize))
      : baseHeadlineSize;
  const headlineCenterX = contentX + Math.min(maxHeadlineWidth, Math.max(180, estHeadlineW)) / 2;

  // Vertical layout coordinates (adapts smoothly between US Letter 792pt and A4 841.89pt)
  const headlineY = innerY + (isA4 ? 54 : 50);
  const subheadlineY = headlineY + (isA4 ? 42 : 38);
  const childNameY = subheadlineY + 20;

  const gamingClusterScale = isA4 ? 0.98 : 1.02;
  const gamingClusterX = innerX + innerW - 150 * gamingClusterScale;
  const gamingClusterY = innerY + 14;

  // Checklist vertical rhythm scales cleanly for 4..9 habit items
  const checklistHeadingY =
    innerY + (childName ? (isA4 ? 154 : 144) : isA4 ? 142 : 132);
  const habitFontSize = habitCount <= 7 ? 15.5 : habitCount === 8 ? 14.2 : 13.2;
  const checkboxSize = habitCount <= 7 ? 20 : habitCount === 8 ? 18.5 : 17;
  const habitRowStep = isA4
    ? habitCount <= 6
      ? 39
      : habitCount === 7
        ? 36
        : habitCount === 8
          ? 32.5
          : 29.5
    : habitCount <= 6
      ? 35.5
      : habitCount === 7
        ? 32.5
        : habitCount === 8
          ? 29
          : 26.5;

  const firstHabitY = checklistHeadingY + (habitCount <= 7 ? 31 : 27);
  const lastHabitY = firstHabitY + Math.max(0, habitCount - 1) * habitRowStep;

  // Time Gate & Proceed section
  const timeGateY = lastHabitY + (isA4 ? 42 : 37);
  const timeGateFontSize = timeGateQuestion.length <= 20 ? 20.5 : timeGateQuestion.length <= 28 ? 17.5 : 15;
  const qWidth = estimateTextWidth(timeGateQuestion, timeGateFontSize, true);
  const yesBoxX = Math.max(
    contentX + 206,
    Math.min(contentX + qWidth + 14, contentRightX - 178)
  );
  const yesTextX = yesBoxX + 25;
  const noBoxX = Math.min(contentRightX - 76, yesBoxX + 94);
  const noTextX = noBoxX + 25;

  const proceedY = timeGateY + (isA4 ? 36 : 33);
  const proceedFontSize = screenTimeRule.length <= 36 ? 16 : screenTimeRule.length <= 46 ? 14 : 12.5;

  // Curved flow arrow anchors (mirrors the reference poster's pink curved YES/NO arrows)
  const checklistHeadingEndX = Math.min(
    contentX + estimateTextWidth(checklistHeading, 21.5, true) + 12,
    contentRightX - 135
  );
  const noArrowStartX = noTextX + 18;
  const noArrowStartY = timeGateY - 19;
  const noArrowControlX = innerX + innerW - 10;
  const noArrowControlY = (checklistHeadingY + timeGateY) / 2 - 22;
  const noArrowEndX = checklistHeadingEndX + 10;
  const noArrowEndY = checklistHeadingY - 5;

  const yesArrowStartX = yesTextX + estimateTextWidth(yesLabel, 14.5, true) + 6;
  const yesArrowStartY = timeGateY - 6;
  const yesArrowEndX = yesArrowStartX + 12;
  const yesArrowEndY = proceedY - 17;

  // Bonus Screen Time section
  const bonusHeadingY = proceedY + (isA4 ? 40 : 35);
  const bonusHeadingFontSize = bonusHeading.length <= 20 ? 17 : 15;
  const bonusSubX =
    contentX + Math.min(contentW * 0.52, estimateTextWidth(bonusHeading, bonusHeadingFontSize, true) + 12);
  const [bonusSubLine1, bonusSubLine2] = splitTwoLines(bonusSubrule, 26);

  // Bonus activity rows (open 3-column layout, 1 to 3 rows)
  const bonusRows: string[][] = [];
  for (let i = 0; i < visibleBonus.length; i += 3) {
    bonusRows.push(visibleBonus.slice(i, i + 3));
  }
  const bonusFirstRowY = bonusHeadingY + (isA4 ? 36 : 32);
  const bonusRowStep = isA4 ? 31 : 27.5;

  // Weekly Goal & Stars anchored cleanly inside the bottom safe zone
  const starsY = innerY + innerH - (showFreeWatermark ? 38 : 34);
  const goalY = starsY - (isA4 ? 44 : 40);
  const goalLabelWidth = estimateTextWidth(goalLabel, 16, true);
  const goalLineStartX = contentX + Math.min(contentW * 0.56, goalLabelWidth + 10);
  const goalLineEndX = contentRightX - 8;

  const starSpacing = form.starCount === 7 ? 42 : 46;
  const starRadius = form.starCount === 7 ? 13.5 : 15;
  const totalStarsSpan = (form.starCount - 1) * starSpacing;
  const firstStarX = centerX - totalStarsSpan / 2;

  const aspectClass = isA4 ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Render headline characters with theme color palette via tspans inside one <text>
  let colorCursor = 0;
  const headlineSpans = Array.from(headline).map((char, idx) => {
    if (char === ' ') {
      return (
        <tspan key={`sp-${idx}`} fill={palette.headlineColors[0]}>
          {' '}
        </tspan>
      );
    }
    const fill =
      palette.headlineColors[colorCursor % palette.headlineColors.length];
    colorCursor += 1;
    return (
      <tspan key={`ch-${idx}`} fill={fill}>
        {char}
      </tspan>
    );
  });

  // Safe max X for habit icons so they never collide with the curved NO return arrow
  const habitIconMaxX = form.showFlowArrows ? contentRightX - 96 : contentRightX - 28;

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${headline} ${subheadline} printable poster`}
      >
        {/* Full-bleed flat sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Subtle minimalist outer corner ticks for Arcade Cool only (no heavy frame clutter) */}
        {form.themeId === 'arcade-cool' ? (
          <g stroke="#CBD5E1" strokeWidth={1.2} fill="none" strokeLinecap="round">
            <path d={`M ${innerX},${innerY + 14} V ${innerY} H ${innerX + 14}`} />
            <path
              d={`M ${innerX + innerW - 14},${innerY} H ${innerX + innerW} V ${innerY + 14}`}
            />
            <path
              d={`M ${innerX},${innerY + innerH - 14} V ${innerY + innerH} H ${innerX + 14}`}
            />
            <path
              d={`M ${innerX + innerW - 14},${innerY + innerH} H ${innerX + innerW} V ${innerY + innerH - 14}`}
            />
          </g>
        ) : null}

        {/* Top-Right Pure Vector Gaming Illustration Cluster */}
        <GamingClusterArt
          x={gamingClusterX}
          y={gamingClusterY}
          scale={gamingClusterScale}
          art={palette.art}
        />

        {/* Poster Main Display Headline */}
        <g>
          <text
            x={contentX}
            y={headlineY}
            fontFamily={palette.titleFont}
            fontSize={headlineFontSize}
            fontWeight={700}
            letterSpacing={1.2}
            dominantBaseline="alphabetic"
          >
            {headlineSpans}
          </text>

          {palette.showHeadlineFlower ? (
            <HeadlineAccentFlower
              x={contentX + 4}
              y={headlineY - headlineFontSize * 0.66}
              petalFill={palette.flowerPetal}
              centerFill={palette.flowerCenter}
            />
          ) : null}

          <text
            x={headlineCenterX}
            y={subheadlineY}
            fill={palette.subheadlineFill}
            fontFamily={palette.titleFont}
            fontSize={25}
            fontWeight={700}
            letterSpacing={2.2}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {subheadline}
          </text>

          {childName ? (
            <text
              x={headlineCenterX}
              y={childNameY}
              fill={palette.childNameFill}
              fontFamily={palette.accentFont}
              fontSize={11.5}
              fontWeight={700}
              letterSpacing={0.9}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {childName.toUpperCase()}
            </text>
          ) : null}
        </g>

        {/* Section 1: Daily Habit Checklist */}
        <g>
          <text
            x={contentX}
            y={checklistHeadingY}
            fill={palette.sectionHeadingFill}
            fontFamily={palette.titleFont}
            fontSize={21.5}
            fontWeight={700}
            letterSpacing={0.6}
            dominantBaseline="alphabetic"
          >
            {checklistHeading}
          </text>

          {visibleHabits.map((habit, index) => {
            const rowBaselineY = firstHabitY + index * habitRowStep;
            const boxY = rowBaselineY - checkboxSize + 3;
            const label = clampText(habit.label || `HABIT ${index + 1}`, 34).toUpperCase();
            const labelX = contentX + checkboxSize + 14;
            const estW = estimateTextWidth(label, habitFontSize, true);
            const iconSize = habitCount <= 7 ? 23 : 20;
            const iconX = Math.min(labelX + estW + 10, habitIconMaxX);
            const iconY = rowBaselineY - iconSize + 4;

            return (
              <g key={habit.id}>
                <rect
                  x={contentX + 2}
                  y={boxY}
                  width={checkboxSize}
                  height={checkboxSize}
                  rx={4}
                  fill={palette.checkboxFill}
                  stroke={palette.checkboxStroke}
                  strokeWidth={1.7}
                />
                <text
                  x={labelX}
                  y={rowBaselineY}
                  fill={palette.bodyTextFill}
                  fontFamily={palette.bodyFont}
                  fontSize={habitFontSize}
                  fontWeight={700}
                  letterSpacing={0.3}
                  dominantBaseline="alphabetic"
                >
                  {label}
                </text>
                <HabitVectorIcon
                  icon={habit.icon}
                  x={iconX}
                  y={iconY}
                  size={iconSize}
                  art={palette.art}
                />
              </g>
            );
          })}
        </g>

        {/* Section 2: Time Gate & Proceed Decision Flow */}
        <g>
          <text
            x={contentX}
            y={timeGateY}
            fill={palette.sectionHeadingFill}
            fontFamily={palette.titleFont}
            fontSize={timeGateFontSize}
            fontWeight={700}
            letterSpacing={0.4}
            dominantBaseline="alphabetic"
          >
            {timeGateQuestion}
          </text>

          {/* YES Checkbox */}
          <rect
            x={yesBoxX}
            y={timeGateY - 17}
            width={19}
            height={19}
            rx={4}
            fill={palette.checkboxFill}
            stroke={palette.checkboxStroke}
            strokeWidth={1.7}
          />
          <text
            x={yesTextX}
            y={timeGateY - 1}
            fill={palette.bodyTextFill}
            fontFamily={palette.bodyFont}
            fontSize={14.5}
            fontWeight={700}
            dominantBaseline="alphabetic"
          >
            {yesLabel}
          </text>

          {/* NO Checkbox */}
          <rect
            x={noBoxX}
            y={timeGateY - 17}
            width={19}
            height={19}
            rx={4}
            fill={palette.checkboxFill}
            stroke={palette.checkboxStroke}
            strokeWidth={1.7}
          />
          <text
            x={noTextX}
            y={timeGateY - 1}
            fill={palette.bodyTextFill}
            fontFamily={palette.bodyFont}
            fontSize={14.5}
            fontWeight={700}
            dominantBaseline="alphabetic"
          >
            {noLabel}
          </text>

          {/* Curved Decision Flow Arrows (NO -> Back to Checklist, YES -> Proceed) */}
          {form.showFlowArrows
            ? (() => {
                const noAngle = Math.atan2(
                  noArrowEndY - noArrowControlY,
                  noArrowEndX - noArrowControlX
                );
                const noWingLen = 19;
                const noSpread = 0.56;
                const noW1X = noArrowEndX - noWingLen * Math.cos(noAngle - noSpread);
                const noW1Y = noArrowEndY - noWingLen * Math.sin(noAngle - noSpread);
                const noW2X = noArrowEndX - noWingLen * Math.cos(noAngle + noSpread);
                const noW2Y = noArrowEndY - noWingLen * Math.sin(noAngle + noSpread);

                const yesCtrlX = yesArrowStartX + 18;
                const yesCtrlY = yesArrowStartY + 2;
                const yesAngle = Math.atan2(
                  yesArrowEndY - yesCtrlY,
                  yesArrowEndX - yesCtrlX
                );
                const yesWingLen = 10;
                const yesSpread = 0.62;
                const yesW1X = yesArrowEndX - yesWingLen * Math.cos(yesAngle - yesSpread);
                const yesW1Y = yesArrowEndY - yesWingLen * Math.sin(yesAngle - yesSpread);
                const yesW2X = yesArrowEndX - yesWingLen * Math.cos(yesAngle + yesSpread);
                const yesW2Y = yesArrowEndY - yesWingLen * Math.sin(yesAngle + yesSpread);

                return (
                  <g
                    fill="none"
                    stroke={palette.arrowColor}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {/* Long curved loop arrow from NO back up to TODAY HAVE YOU? */}
                    <path
                      d={`M ${noArrowStartX.toFixed(1)},${noArrowStartY.toFixed(1)} Q ${noArrowControlX.toFixed(1)},${noArrowControlY.toFixed(1)} ${noArrowEndX.toFixed(1)},${noArrowEndY.toFixed(1)}`}
                      strokeWidth={4}
                    />
                    <path
                      d={`M ${noW1X.toFixed(1)},${noW1Y.toFixed(1)} L ${noArrowEndX.toFixed(1)},${noArrowEndY.toFixed(1)} L ${noW2X.toFixed(1)},${noW2Y.toFixed(1)}`}
                      strokeWidth={4}
                    />

                    {/* Short curved arrow from YES down to PROCEED TO SCREEN TIME? */}
                    <path
                      d={`M ${yesArrowStartX.toFixed(1)},${yesArrowStartY.toFixed(1)} Q ${yesCtrlX.toFixed(1)},${yesCtrlY.toFixed(1)} ${yesArrowEndX.toFixed(1)},${yesArrowEndY.toFixed(1)}`}
                      strokeWidth={3.1}
                    />
                    <path
                      d={`M ${yesW1X.toFixed(1)},${yesW1Y.toFixed(1)} L ${yesArrowEndX.toFixed(1)},${yesArrowEndY.toFixed(1)} L ${yesW2X.toFixed(1)},${yesW2Y.toFixed(1)}`}
                      strokeWidth={3.1}
                    />
                  </g>
                );
              })()
            : null}

          {/* Proceed to Screen Time Line */}
          <text
            x={contentX}
            y={proceedY}
            fill={palette.bodyTextFill}
            fontFamily={palette.titleFont}
            fontSize={proceedFontSize}
            fontWeight={700}
            letterSpacing={0.3}
            dominantBaseline="alphabetic"
          >
            {screenTimeRule}
          </text>
        </g>

        {/* Section 3: Bonus Screen Time Activities (Open Minimalist Typographic Columns) */}
        <g>
          <text
            x={contentX}
            y={bonusHeadingY}
            fill={palette.bonusHeadingFill}
            fontFamily={palette.titleFont}
            fontSize={bonusHeadingFontSize}
            fontWeight={700}
            letterSpacing={0.4}
            dominantBaseline="alphabetic"
          >
            {bonusHeading}
          </text>

          {bonusSubLine1 ? (
            <text
              x={bonusSubX}
              y={bonusSubLine2 ? bonusHeadingY - 7 : bonusHeadingY - 1}
              fill={palette.bonusSubruleFill}
              fontFamily={palette.bodyFont}
              fontSize={9.5}
              fontWeight={700}
              letterSpacing={0.3}
              dominantBaseline="alphabetic"
            >
              {bonusSubLine1}
            </text>
          ) : null}
          {bonusSubLine2 ? (
            <text
              x={bonusSubX}
              y={bonusHeadingY + 6}
              fill={palette.bonusSubruleFill}
              fontFamily={palette.bodyFont}
              fontSize={9.5}
              fontWeight={700}
              letterSpacing={0.3}
              dominantBaseline="alphabetic"
            >
              {bonusSubLine2}
            </text>
          ) : null}

          {bonusRows.map((rowItems, rowIdx) => {
            const rowY = bonusFirstRowY + rowIdx * bonusRowStep;
            const colCenters =
              rowItems.length === 1
                ? [centerX]
                : rowItems.length === 2
                  ? [contentX + contentW * 0.28, contentX + contentW * 0.72]
                  : [
                      contentX + contentW * 0.17,
                      contentX + contentW * 0.5,
                      contentX + contentW * 0.83,
                    ];

            return (
              <g key={`bonus-row-${rowIdx}`}>
                {rowItems.map((activity, colIdx) => {
                  const globalIdx = rowIdx * 3 + colIdx;
                  const fill =
                    palette.bonusItemColors[globalIdx % palette.bonusItemColors.length];
                  const itemFontSize = activity.length > 18 ? 11.5 : 13;

                  return (
                    <text
                      key={`bonus-item-${globalIdx}`}
                      x={colCenters[colIdx]}
                      y={rowY}
                      fill={fill}
                      fontFamily={palette.accentFont}
                      fontSize={itemFontSize}
                      fontWeight={700}
                      letterSpacing={0.5}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {activity}
                    </text>
                  );
                })}
              </g>
            );
          })}
        </g>

        {/* Section 4: Weekly Goal & Star Progress Tracker */}
        <g>
          <text
            x={contentX}
            y={goalY}
            fill={palette.goalColor}
            fontFamily={palette.titleFont}
            fontSize={16}
            fontWeight={700}
            letterSpacing={0.4}
            dominantBaseline="alphabetic"
          >
            {goalLabel}
          </text>

          <line
            x1={goalLineStartX}
            y1={goalY + 2}
            x2={goalLineEndX}
            y2={goalY + 2}
            stroke={palette.goalColor}
            strokeWidth={2}
            strokeLinecap="round"
          />

          {goalText ? (
            <text
              x={goalLineStartX + 6}
              y={goalY - 3}
              fill={palette.goalTextFill}
              fontFamily={palette.bodyFont}
              fontSize={12.5}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {goalText}
            </text>
          ) : null}

          {/* Centered Outline Stars for Coloring / Stickers */}
          <g>
            {Array.from({ length: form.starCount }, (_, idx) => (
              <VectorStar
                key={`star-${idx}`}
                cx={firstStarX + idx * starSpacing}
                cy={starsY}
                outerRadius={starRadius}
                fill={palette.starFill}
                stroke={palette.starStroke}
                strokeWidth={1.6}
              />
            ))}
          </g>
        </g>

        {/* Conditional Free-Tier Centered Footer Watermark (NEVER rendered on Pro themes or Pro tier) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={innerY + innerH - 4}
            fill="#94A3B8"
            fontFamily={palette.bodyFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}

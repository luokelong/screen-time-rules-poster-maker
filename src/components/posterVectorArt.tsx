import React from 'react';
import type { HabitIconId } from '../types/print';

export interface HabitIconOption {
  id: HabitIconId;
  label: string;
}

export const HABIT_ICON_OPTIONS: HabitIconOption[] = [
  { id: 'bed', label: 'Bed' },
  { id: 'shirt', label: 'Shirt' },
  { id: 'teeth', label: 'Tooth & Brush' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lightbulb', label: 'Idea / Create' },
  { id: 'book', label: 'Open Book' },
  { id: 'broom', label: 'Broom / Chore' },
  { id: 'pencil', label: 'Homework' },
  { id: 'water', label: 'Water Bottle' },
  { id: 'sun', label: 'Play Outside' },
  { id: 'music', label: 'Music' },
  { id: 'heart', label: 'Kindness' },
  { id: 'none', label: 'No Icon' },
];

export interface VectorArtPalette {
  isMonochrome: boolean;
  stroke: string;
  // Gaming cluster colors
  tabletBezel: string;
  tabletScreen: string;
  tabletHighlight: string;
  clapperBody: string;
  clapperStripe: string;
  clapperLines: string;
  controllerBody: string;
  controllerInner: string;
  controllerTrim: string;
  controllerButtons: [string, string, string, string];
  // Mini icon palette
  iconPrimary: string;
  iconSecondary: string;
  iconAccent: string;
  iconWarm: string;
  iconSoft: string;
  iconWhite: string;
}

interface GamingClusterArtProps {
  x: number;
  y: number;
  scale?: number;
  art: VectorArtPalette;
}

/**
 * Pure vector gaming & media illustration cluster (tablet + clapperboard + dual-stick game controller).
 * Uses strictly flat fills and clean strokes (zero filters, gradients, or foreignObject).
 */
export function GamingClusterArt({ x, y, scale = 1, art }: GamingClusterArtProps) {
  const sw = art.isMonochrome ? 1.5 : 1.3;
  const [btnTop, btnRight, btnBottom, btnLeft] = art.controllerButtons;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* 1. Movie Clapperboard (back right, tilted slightly) */}
      <g transform="translate(56, 2) rotate(15)">
        {/* Clapperboard main body */}
        <rect
          x={0}
          y={16}
          width={62}
          height={44}
          rx={3.5}
          fill={art.clapperBody}
          stroke={art.stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        {/* Slate ruling lines */}
        <line
          x1={7}
          y1={30}
          x2={55}
          y2={30}
          stroke={art.clapperLines}
          strokeWidth={1.1}
          strokeLinecap="round"
        />
        <line
          x1={7}
          y1={40}
          x2={55}
          y2={40}
          stroke={art.clapperLines}
          strokeWidth={1.1}
          strokeLinecap="round"
        />
        <line
          x1={7}
          y1={50}
          x2={36}
          y2={50}
          stroke={art.clapperLines}
          strokeWidth={1.1}
          strokeLinecap="round"
        />
        <line
          x1={26}
          y1={30}
          x2={26}
          y2={50}
          stroke={art.clapperLines}
          strokeWidth={1}
        />

        {/* Lower fixed hinge strip */}
        <rect
          x={0}
          y={16}
          width={62}
          height={8}
          fill={art.clapperBody}
          stroke={art.stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon points="8,16 15,16 11,24 4,24" fill={art.clapperStripe} />
        <polygon points="22,16 29,16 25,24 18,24" fill={art.clapperStripe} />
        <polygon points="36,16 43,16 39,24 32,24" fill={art.clapperStripe} />
        <polygon points="50,16 57,16 53,24 46,24" fill={art.clapperStripe} />

        {/* Hinged top clapper arm (angled open) */}
        <g transform="translate(0, 15) rotate(-18)">
          <rect
            x={0}
            y={-9}
            width={62}
            height={9}
            rx={2}
            fill={art.clapperBody}
            stroke={art.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon points="9,-9 16,-9 20,0 13,0" fill={art.clapperStripe} />
          <polygon points="23,-9 30,-9 34,0 27,0" fill={art.clapperStripe} />
          <polygon points="37,-9 44,-9 48,0 41,0" fill={art.clapperStripe} />
          <polygon points="51,-9 58,-9 61,0 55,0" fill={art.clapperStripe} />
          {/* Pivot bolt */}
          <circle cx={4.5} cy={-4.5} r={1.8} fill={art.clapperStripe} />
        </g>
      </g>

      {/* 2. Tablet / Handheld Screen (left, angled) */}
      <g transform="translate(2, 34) rotate(-32)">
        {/* Outer tablet shell */}
        <rect
          x={0}
          y={0}
          width={48}
          height={68}
          rx={6}
          fill={art.tabletBezel}
          stroke={art.stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        {/* Inner screen */}
        <rect
          x={4.5}
          y={7}
          width={39}
          height={52}
          rx={2.5}
          fill={art.tabletScreen}
          stroke={art.stroke}
          strokeWidth={art.isMonochrome ? 1.1 : 0.9}
        />
        {/* Flat diagonal sheen stripe on screen */}
        <polygon
          points="9,12 18,12 11,34 6,34"
          fill={art.tabletHighlight}
        />
        <polygon
          points="22,12 26,12 19,34 15,34"
          fill={art.tabletHighlight}
        />
        {/* Camera dot & bottom indicator bar */}
        <circle cx={24} cy={3.6} r={1.2} fill={art.isMonochrome ? art.stroke : art.iconWhite} />
        <line
          x1={18}
          y1={63.2}
          x2={30}
          y2={63.2}
          stroke={art.isMonochrome ? art.stroke : art.iconWhite}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      </g>

      {/* 3. Video Game Controller (foreground hero, tilted playfully) */}
      <g transform="translate(45, 51) rotate(13)">
        {/* Shoulder bumpers (L1 / R1) */}
        <path
          d="M 11,6 C 14,1 26,1 30,5 L 28,11 L 10,11 Z"
          fill={art.controllerTrim}
          stroke={art.stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <path
          d="M 60,5 C 64,1 76,1 79,6 L 80,11 L 62,11 Z"
          fill={art.controllerTrim}
          stroke={art.stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />

        {/* Contoured dual-grip controller chassis */}
        <path
          d="M 19,7
             C 30,6 60,6 71,7
             C 80,8 86,15 88,25
             C 91,37 92,49 87,57
             C 83,63 75,62 71,55
             L 63,43
             C 60,39 56,38 52,38
             L 38,38
             C 34,38 30,39 27,43
             L 19,55
             C 15,62 7,63 3,57
             C -2,49 -1,37 2,25
             C 4,15 10,8 19,7 Z"
          fill={art.controllerBody}
          stroke={art.stroke}
          strokeWidth={sw + 0.2}
          strokeLinejoin="round"
        />

        {/* Center touchpad panel */}
        <rect
          x={32}
          y={10}
          width={26}
          height={14}
          rx={3}
          fill={art.controllerInner}
          stroke={art.stroke}
          strokeWidth={1.1}
        />

        {/* Small option/share buttons */}
        <rect
          x={26.5}
          y={12}
          width={2.6}
          height={6}
          rx={1.3}
          fill={art.controllerTrim}
        />
        <rect
          x={60.9}
          y={12}
          width={2.6}
          height={6}
          rx={1.3}
          fill={art.controllerTrim}
        />

        {/* Left D-Pad */}
        <path
          d="M 14.5,14 H 19.5 V 18.5 H 24 V 23.5 H 19.5 V 28 H 14.5 V 23.5 H 10 V 18.5 H 14.5 Z"
          fill={art.controllerTrim}
          stroke={art.stroke}
          strokeWidth={1}
          strokeLinejoin="round"
        />

        {/* Left & Right Analog Thumbsticks */}
        <g>
          <circle
            cx={31}
            cy={31}
            r={6.6}
            fill={art.controllerTrim}
            stroke={art.stroke}
            strokeWidth={1.1}
          />
          <circle
            cx={31}
            cy={31}
            r={4.1}
            fill={art.controllerInner}
            stroke={art.stroke}
            strokeWidth={0.9}
          />
          <circle
            cx={59}
            cy={31}
            r={6.6}
            fill={art.controllerTrim}
            stroke={art.stroke}
            strokeWidth={1.1}
          />
          <circle
            cx={59}
            cy={31}
            r={4.1}
            fill={art.controllerInner}
            stroke={art.stroke}
            strokeWidth={0.9}
          />
        </g>

        {/* Center Home button */}
        <circle
          cx={45}
          cy={30}
          r={3.2}
          fill={art.controllerInner}
          stroke={art.stroke}
          strokeWidth={1}
        />

        {/* Right 4-Button Diamond */}
        <circle cx={73} cy={14.5} r={2.8} fill={btnTop} stroke={art.stroke} strokeWidth={0.9} />
        <circle cx={79} cy={20.5} r={2.8} fill={btnRight} stroke={art.stroke} strokeWidth={0.9} />
        <circle cx={73} cy={26.5} r={2.8} fill={btnBottom} stroke={art.stroke} strokeWidth={0.9} />
        <circle cx={67} cy={20.5} r={2.8} fill={btnLeft} stroke={art.stroke} strokeWidth={0.9} />
      </g>
    </g>
  );
}

interface HabitVectorIconProps {
  icon: HabitIconId;
  x: number;
  y: number;
  size?: number;
  art: VectorArtPalette;
}

/**
 * Pure vector 24x24 habit mini illustrations rendered beside each checklist item.
 */
export function HabitVectorIcon({
  icon,
  x,
  y,
  size = 24,
  art,
}: HabitVectorIconProps) {
  if (icon === 'none') {
    return null;
  }

  const scale = size / 24;
  const sw = 1.4;
  const s = art.stroke;
  const white = art.iconWhite;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {icon === 'bed' ? (
        <g>
          {/* Headboard & legs */}
          <path
            d="M 2,19 V 8 C 2,7 2.8,6.5 3.8,6.5 H 5 V 19"
            fill={art.iconWarm}
            stroke={s}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <line x1={22} y1={13} x2={22} y2={19} stroke={s} strokeWidth={sw + 0.3} strokeLinecap="round" />
          {/* Pillow */}
          <rect
            x={5.5}
            y={9.5}
            width={5.5}
            height={3.6}
            rx={1.5}
            fill={white}
            stroke={s}
            strokeWidth={1.1}
          />
          {/* Blanket */}
          <path
            d="M 11,10.5 H 20.5 C 21.4,10.5 22,11.2 22,12.2 V 14.8 H 11 Z"
            fill={art.iconPrimary}
            stroke={s}
            strokeWidth={1.1}
            strokeLinejoin="round"
          />
          {/* Mattress base */}
          <rect
            x={2}
            y={14.5}
            width={20}
            height={3.2}
            rx={1}
            fill={art.iconSoft}
            stroke={s}
            strokeWidth={sw}
          />
        </g>
      ) : null}

      {icon === 'shirt' ? (
        <g>
          <path
            d="M 8.5,4.5 L 12,6.5 L 15.5,4.5 L 21.5,8 L 19.2,12.2 L 17,10.8 V 19.8 H 7 V 10.8 L 4.8,12.2 L 2.5,8 Z"
            fill={art.iconSoft}
            stroke={s}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Collar curve */}
          <path
            d="M 9.2,4.8 C 10.2,7.2 13.8,7.2 14.8,4.8"
            fill="none"
            stroke={s}
            strokeWidth={1.1}
            strokeLinecap="round"
          />
          {/* Pocket detail */}
          <rect
            x={13}
            y={10.5}
            width={2.6}
            height={2.6}
            rx={0.5}
            fill={art.iconPrimary}
            stroke={s}
            strokeWidth={0.8}
          />
        </g>
      ) : null}

      {icon === 'teeth' ? (
        <g>
          {/* Tooth */}
          <path
            d="M 7.5,7.5 C 5.3,7.5 4.2,9.5 4.7,12.3 L 5.8,18.2 C 6.1,19.7 7.6,20.2 8.4,18.8 L 9.8,16.2 C 10.2,15.5 11.2,15.5 11.6,16.2 L 13,18.8 C 13.8,20.2 15.3,19.7 15.6,18.2 L 16.7,12.3 C 17.2,9.5 16.1,7.5 13.9,7.5 C 12.6,7.5 11.7,8.3 10.7,8.3 C 9.7,8.3 8.8,7.5 7.5,7.5 Z"
            fill={white}
            stroke={s}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Toothbrush handle + bristles */}
          <line
            x1={10.5}
            y1={5}
            x2={21.5}
            y2={5}
            stroke={art.iconPrimary}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          <rect
            x={10}
            y={2.5}
            width={4.8}
            height={2.4}
            rx={0.8}
            fill={art.iconSecondary}
            stroke={s}
            strokeWidth={0.9}
          />
          {/* Sparkle */}
          <line x1={19.5} y1={10} x2={19.5} y2={13} stroke={s} strokeWidth={1} strokeLinecap="round" />
          <line x1={18} y1={11.5} x2={21} y2={11.5} stroke={s} strokeWidth={1} strokeLinecap="round" />
        </g>
      ) : null}

      {icon === 'breakfast' ? (
        <g>
          {/* Bowl */}
          <path
            d="M 3.5,11.5 H 20.5 C 20.3,16.5 16.7,19.5 12,19.5 C 7.3,19.5 3.7,16.5 3.5,11.5 Z"
            fill={art.iconWarm}
            stroke={s}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Base rim */}
          <line x1={8.5} y1={20.2} x2={15.5} y2={20.2} stroke={s} strokeWidth={sw} strokeLinecap="round" />
          {/* Spoon handle */}
          <line x1={15.5} y1={11} x2={19.5} y2={5} stroke={s} strokeWidth={1.6} strokeLinecap="round" />
          {/* Steam wisps */}
          <path
            d="M 8,9 C 7.2,7.5 8.8,6.5 8,5"
            fill="none"
            stroke={art.iconPrimary}
            strokeWidth={1.2}
            strokeLinecap="round"
          />
          <path
            d="M 12,8.8 C 11.2,7.3 12.8,6.3 12,4.8"
            fill="none"
            stroke={art.iconPrimary}
            strokeWidth={1.2}
            strokeLinecap="round"
          />
        </g>
      ) : null}

      {icon === 'lightbulb' ? (
        <g>
          {/* Bulb glass */}
          <path
            d="M 12,5.5 C 8.8,5.5 6.8,7.8 6.8,10.5 C 6.8,12.5 8,14 9.1,15.3 L 9.5,16.8 H 14.5 L 14.9,15.3 C 16,14 17.2,12.5 17.2,10.5 C 17.2,7.8 15.2,5.5 12,5.5 Z"
            fill={art.iconWarm}
            stroke={s}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Screw base */}
          <rect
            x={9.5}
            y={17}
            width={5}
            height={3.2}
            rx={1}
            fill={art.iconSoft}
            stroke={s}
            strokeWidth={1.1}
          />
          {/* Light rays */}
          <line x1={12} y1={1.8} x2={12} y2={3.5} stroke={s} strokeWidth={1.2} strokeLinecap="round" />
          <line x1={4.5} y1={5.5} x2={6} y2={6.8} stroke={s} strokeWidth={1.2} strokeLinecap="round" />
          <line x1={19.5} y1={5.5} x2={18} y2={6.8} stroke={s} strokeWidth={1.2} strokeLinecap="round" />
          <line x1={2.8} y1={10.8} x2={4.7} y2={10.8} stroke={s} strokeWidth={1.2} strokeLinecap="round" />
          <line x1={21.2} y1={10.8} x2={19.3} y2={10.8} stroke={s} strokeWidth={1.2} strokeLinecap="round" />
        </g>
      ) : null}

      {icon === 'book' ? (
        <g>
          {/* Left page */}
          <path
            d="M 12,7 C 9.4,5.4 5.8,5.3 3,6.4 V 18.2 C 5.8,17.2 9.4,17.4 12,19 Z"
            fill={art.iconSoft}
            stroke={s}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Right page */}
          <path
            d="M 12,7 C 14.6,5.4 18.2,5.3 21,6.4 V 18.2 C 18.2,17.2 14.6,17.4 12,19 Z"
            fill={art.iconPrimary}
            stroke={s}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Page text lines */}
          <line x1={5.5} y1={10} x2={9.5} y2={10.5} stroke={s} strokeWidth={1} strokeLinecap="round" />
          <line x1={5.5} y1={13.2} x2={9.5} y2={13.7} stroke={s} strokeWidth={1} strokeLinecap="round" />
          <line x1={14.5} y1={10.5} x2={18.5} y2={10} stroke={art.isMonochrome ? s : white} strokeWidth={1} strokeLinecap="round" />
          <line x1={14.5} y1={13.7} x2={18.5} y2={13.2} stroke={art.isMonochrome ? s : white} strokeWidth={1} strokeLinecap="round" />
        </g>
      ) : null}

      {icon === 'broom' ? (
        <g>
          {/* Wooden handle */}
          <line
            x1={17.5}
            y1={3}
            x2={10.2}
            y2={13.2}
            stroke={s}
            strokeWidth={2}
            strokeLinecap="round"
          />
          {/* Bristle head */}
          <path
            d="M 8,12.2 L 13,14.8 L 11,21 L 4.5,18.2 Z"
            fill={art.iconWarm}
            stroke={s}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Binding strap */}
          <line x1={8.4} y1={13.6} x2={12.3} y2={15.6} stroke={art.iconAccent} strokeWidth={1.6} />
          {/* Bristle marks */}
          <line x1={7} y1={16.5} x2={6} y2={18.8} stroke={s} strokeWidth={1} strokeLinecap="round" />
          <line x1={9.4} y1={17.5} x2={8.5} y2={19.9} stroke={s} strokeWidth={1} strokeLinecap="round" />
        </g>
      ) : null}

      {icon === 'pencil' ? (
        <g>
          <path
            d="M 5.5,19.5 L 7,14 L 16.5,4.5 L 20,8 L 10.5,17.5 Z"
            fill={art.iconWarm}
            stroke={s}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <line x1={14.2} y1={6.8} x2={17.7} y2={10.3} stroke={s} strokeWidth={1.2} />
          <polygon points="5.5,19.5 7,14 10.5,17.5" fill={art.iconSoft} stroke={s} strokeWidth={1.1} strokeLinejoin="round" />
          <circle cx={6.1} cy={18.9} r={1} fill={s} />
        </g>
      ) : null}

      {icon === 'water' ? (
        <g>
          <rect
            x={9.5}
            y={3}
            width={5}
            height={2.8}
            rx={1}
            fill={art.iconAccent}
            stroke={s}
            strokeWidth={1.1}
          />
          <path
            d="M 8,8.2 C 8,6.8 9.2,6 10.2,6 H 13.8 C 14.8,6 16,6.8 16,8.2 V 19 C 16,20.1 15.1,21 14,21 H 10 C 8.9,21 8,20.1 8,19 Z"
            fill={art.iconSoft}
            stroke={s}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <rect x={8.5} y={12} width={7} height={5} fill={art.iconPrimary} />
          <line x1={8.5} y1={12} x2={15.5} y2={12} stroke={s} strokeWidth={1} />
        </g>
      ) : null}

      {icon === 'sun' ? (
        <g>
          <circle
            cx={12}
            cy={12}
            r={4.8}
            fill={art.iconWarm}
            stroke={s}
            strokeWidth={sw}
          />
          <line x1={12} y1={3} x2={12} y2={5.2} stroke={s} strokeWidth={1.4} strokeLinecap="round" />
          <line x1={12} y1={18.8} x2={12} y2={21} stroke={s} strokeWidth={1.4} strokeLinecap="round" />
          <line x1={3} y1={12} x2={5.2} y2={12} stroke={s} strokeWidth={1.4} strokeLinecap="round" />
          <line x1={18.8} y1={12} x2={21} y2={12} stroke={s} strokeWidth={1.4} strokeLinecap="round" />
          <line x1={5.6} y1={5.6} x2={7.2} y2={7.2} stroke={s} strokeWidth={1.4} strokeLinecap="round" />
          <line x1={16.8} y1={16.8} x2={18.4} y2={18.4} stroke={s} strokeWidth={1.4} strokeLinecap="round" />
          <line x1={18.4} y1={5.6} x2={16.8} y2={7.2} stroke={s} strokeWidth={1.4} strokeLinecap="round" />
          <line x1={7.2} y1={16.8} x2={5.6} y2={18.4} stroke={s} strokeWidth={1.4} strokeLinecap="round" />
        </g>
      ) : null}

      {icon === 'music' ? (
        <g>
          <path
            d="M 9,16.5 V 6.5 L 18.5,4.5 V 14.5"
            fill="none"
            stroke={s}
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1={9} y1={9.8} x2={18.5} y2={7.8} stroke={art.iconAccent} strokeWidth={1.6} />
          <ellipse cx={7} cy={17} rx={2.8} ry={2.1} fill={art.iconPrimary} stroke={s} strokeWidth={1.2} />
          <ellipse cx={16.5} cy={15} rx={2.8} ry={2.1} fill={art.iconAccent} stroke={s} strokeWidth={1.2} />
        </g>
      ) : null}

      {icon === 'heart' ? (
        <path
          d="M 12,19.8 C 12,19.8 4.2,14.8 4.2,9.4 C 4.2,6.8 6.2,5 8.5,5 C 10.1,5 11.3,5.9 12,7.1 C 12.7,5.9 13.9,5 15.5,5 C 17.8,5 19.8,6.8 19.8,9.4 C 19.8,14.8 12,19.8 12,19.8 Z"
          fill={art.iconAccent}
          stroke={s}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      ) : null}
    </g>
  );
}

interface VectorStarProps {
  cx: number;
  cy: number;
  outerRadius: number;
  stroke: string;
  fill: string;
  strokeWidth?: number;
}

/**
 * Pure 5-point vector outline star for weekly goal tracking.
 */
export function VectorStar({
  cx,
  cy,
  outerRadius,
  stroke,
  fill,
  strokeWidth = 1.6,
}: VectorStarProps) {
  const innerRadius = outerRadius * 0.43;
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = ((i * 36 - 90) * Math.PI) / 180;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const px = cx + r * Math.cos(angle);
    const py = cy + r * Math.sin(angle);
    pts.push(`${px.toFixed(2)},${py.toFixed(2)}`);
  }

  return (
    <polygon
      points={pts.join(' ')}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  );
}

interface HeadlineAccentFlowerProps {
  x: number;
  y: number;
  petalFill: string;
  centerFill: string;
}

/**
 * Subtle playful 5-petal vector accent perched on the headline's first letter (Playful Color theme).
 */
export function HeadlineAccentFlower({
  x,
  y,
  petalFill,
  centerFill,
}: HeadlineAccentFlowerProps) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${x}, ${y})`}>
      {petals.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const px = Math.cos(rad) * 4.4;
        const py = Math.sin(rad) * 4.4;
        return <circle key={deg} cx={px} cy={py} r={3.1} fill={petalFill} />;
      })}
      <circle cx={0} cy={0} r={2.3} fill={centerFill} />
    </g>
  );
}

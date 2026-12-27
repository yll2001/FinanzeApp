import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { useColors } from '@/theme';

/** Vizatimet e prezantimit: lista, ekipi, ora, matësi, fatura. */
export function IntroArt({ index }: { index: number }) {
  const c = useColors();
  const shapes = [
    <>
      <Rect x={40} y={20} width={160} height={170} rx={18} fill={c.raised === c.accent ? c.surface3 : c.surface2} />
      <Rect x={58} y={44} width={124} height={14} rx={7} fill={c.accent} />
      {[0, 1, 2, 3].map((i) => <Rect key={i} x={58} y={74 + i * 26} width={124 - i * 18} height={14} rx={7} fill={c.line} />)}
      <Circle cx={182} cy={166} r={26} fill={c.accent} />
      <Path d="M182 154v24M170 166h24" stroke={c.onAccent} strokeWidth={5} strokeLinecap="round" />
    </>,
    <>
      <Path d="M60 100l50 18M120 100v12M180 100l-50 18" stroke={c.line} strokeWidth={3} />
      {[60, 120, 180].map((x) => <Circle key={x} cx={x} cy={70} r={26} fill={c.surface3} />)}
      {[60, 120, 180].map((x) => <Path key={x} d={`M${x - 14} 84a14 12 0 0 1 28 0zM${x - 8} 62a8 8 0 1 0 16 0 8 8 0 1 0-16 0`} fill={c.text} />)}
      <Circle cx={120} cy={140} r={26} fill={c.accent} />
      <Path d="M106 154a14 12 0 0 1 28 0zM112 132a8 8 0 1 0 16 0 8 8 0 1 0-16 0" fill={c.onAccent} />
    </>,
    <>
      <Circle cx={120} cy={100} r={74} fill={c.surface3} />
      <Circle cx={120} cy={100} r={62} fill="none" stroke={c.line} strokeWidth={6} />
      <Path d="M120 100V58M120 100l30 18" stroke={c.accent} strokeWidth={8} strokeLinecap="round" />
      <Circle cx={120} cy={100} r={8} fill={c.text} />
    </>,
    <>
      <Path d="M30 150a90 90 0 0 1 180 0" fill="none" stroke={c.line} strokeWidth={14} strokeLinecap="round" />
      <Path d="M120 60a90 90 0 0 1 78 45M120 150l46-62" fill="none" stroke={c.accent} strokeWidth={12} strokeLinecap="round" />
      <Circle cx={120} cy={150} r={12} fill={c.text} />
    </>,
    <>
      <Path d="M70 20h80l30 30v130H70z" fill={c.surface3} />
      <Path d="M150 20v30h30" fill={c.line} />
      {[0, 1, 2].map((i) => <Rect key={i} x={86} y={70 + i * 22} width={78} height={10} rx={5} fill={c.line} />)}
      <Circle cx={172} cy={160} r={30} fill={c.accent} />
      <Path d="M158 160l10 10 18-20" fill="none" stroke={c.onAccent} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    </>,
  ];
  return (
    <Svg width={240} height={200} viewBox="0 0 240 200" aria-hidden>
      {shapes[index]}
    </Svg>
  );
}

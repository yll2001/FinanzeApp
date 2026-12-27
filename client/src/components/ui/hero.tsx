import { HeroTheme, isIos } from '@/theme';
import { Surface } from './surface';
import type { SurfaceProps } from './surface.types';

/** Karta kryesore: në Android ndryshon edhe ngjyrat e tekstit brenda saj. */
export function Hero({ style, children }: Pick<SurfaceProps, 'style' | 'children'>) {
  return (
    <Surface kind="hero" style={style}>
      {isIos ? children : <HeroTheme>{children}</HeroTheme>}
    </Surface>
  );
}

import type { EdgeInsets } from 'react-native-safe-area-context';

declare global {
  var __previewInsets: EdgeInsets | undefined;
}

const NONE: EdgeInsets = { top: 0, bottom: 0, left: 0, right: 0 };

/** Parapamja në web vendos vetë hapësirën e shiritit të statusit brenda kornizës së telefonit. */
export const useInsets = (): EdgeInsets => globalThis.__previewInsets ?? NONE;

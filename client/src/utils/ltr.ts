import { Platform, type ViewStyle } from 'react-native';

/** Letrat gjermane (oferta, fatura) lexohen majtas-djathtas edhe kur aplikacioni është në arabisht ose persisht. */
export const LTR_STYLE: ViewStyle = { direction: 'ltr' };
/** Në shfletues drejtimi vjen edhe nga atributi `dir`, që t'i kthejë saktë anët fillim/fund. */
export const LTR_PROPS = Platform.OS === 'web' ? { dir: 'ltr' as const } : {};

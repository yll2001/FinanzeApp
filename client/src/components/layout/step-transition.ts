import { Animated, Easing } from 'react-native';
import type { StackNavigationOptions } from 'expo-router/js-stack';

const timing = { animation: 'timing', config: { duration: 340, easing: Easing.bezier(0.22, 1, 0.36, 1) } } as const;

/**
 * Hapat rrëshqasin anash: i vjetri del dhe i riu hyn ngjitur me të, pa zbehje.
 * Nuk mbivendosen kurrë, prandaj sfondi i përbashkët pas tyre mbetet në vend.
 */
export const stepTransition: StackNavigationOptions = {
  transitionSpec: { open: timing, close: timing },
  cardStyleInterpolator: ({ current, next, inverted, layouts: { screen } }) => {
    const enter = current.progress.interpolate({ inputRange: [0, 1], outputRange: [screen.width, 0], extrapolate: 'clamp' });
    const leave = next?.progress.interpolate({ inputRange: [0, 1], outputRange: [0, -screen.width], extrapolate: 'clamp' });
    return { cardStyle: { transform: [{ translateX: Animated.multiply(leave ? Animated.add(enter, leave) : enter, inverted) }] } };
  },
};

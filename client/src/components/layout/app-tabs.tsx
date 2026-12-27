import { NativeTabs } from 'expo-router/native-tabs';
import { useNewOrder } from '@/hooks/use-new-order';
import { useI18n } from '@/hooks/use-i18n';
import { isIos, useColors } from '@/theme';

/**
 * Shiriti poshtë, i vizatuar nga vetë sistemi: Liquid Glass në iOS 26+, Material 3 në Android.
 * Emrat merren me `tr`, sepse navigimi NUK ka kllapa me gjermanishten.
 */
export function AppTabs() {
  const { tr } = useI18n();
  const c = useColors();
  const newOrder = useNewOrder();
  return (
    <NativeTabs
      tintColor={c.accentInk}
      minimizeBehavior="onScrollDown"
      backgroundColor={isIos ? undefined : c.surface}
      indicatorColor={c.accentSoft}
      labelVisibilityMode="labeled">
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" />
        <NativeTabs.Trigger.Label>{tr('nav.start')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="orders">
        <NativeTabs.Trigger.Icon sf={{ default: 'doc.text', selected: 'doc.text.fill' }} md="receipt_long" />
        <NativeTabs.Trigger.Label>{tr('nav.orders')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="team">
        <NativeTabs.Trigger.Icon sf={{ default: 'person.2', selected: 'person.2.fill' }} md="group" />
        <NativeTabs.Trigger.Label>{tr('nav.team')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="business">
        <NativeTabs.Trigger.Icon sf={{ default: 'building.2', selected: 'building.2.fill' }} md="storefront" />
        <NativeTabs.Trigger.Label>{tr('nav.firm')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      {/* iOS: „+“ i rrumbullakët, i ndarë djathtas. `disabled` e bën buton: hap punën e re, jo një skedë. */}
      <NativeTabs.Trigger name="new" role="search" disabled hidden={!isIos} listeners={{ tabPress: () => newOrder() }}>
        <NativeTabs.Trigger.Icon sf="plus" md="add" />
        <NativeTabs.Trigger.Label>{tr('nav.new')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

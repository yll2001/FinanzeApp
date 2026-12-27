import { TabList, Tabs, TabSlot, TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet, View } from 'react-native';
import type { IconName } from '@/constants/icons';
import { useI18n } from '@/hooks/use-i18n';
import { useInsets } from '@/hooks/use-insets';
import { useNewOrder } from '@/hooks/use-new-order';
import { isIos, useColors } from '@/theme';
import { Icon, IconButton, Surface, Txt } from '@/components/ui';

const TABS = [
  { name: 'index', href: '/(tabs)', icon: 'start', label: 'nav.start' },
  { name: 'orders', href: '/(tabs)/orders', icon: 'orders', label: 'nav.orders' },
  { name: 'team', href: '/(tabs)/team', icon: 'team', label: 'nav.team' },
  { name: 'business', href: '/(tabs)/business', icon: 'firm', label: 'nav.firm' },
] as const;

interface TabButtonProps extends Omit<TabTriggerSlotProps, 'ref'> {
  icon: IconName;
  label: string;
}

function TabButton({ icon, label, isFocused, ...press }: TabButtonProps) {
  const c = useColors();
  const ink = isFocused ? (isIos ? c.accentInk : c.text) : isIos ? c.text : c.muted;
  return (
    <Pressable {...press} role="tab" aria-selected={isFocused} style={[styles.tab, isIos && isFocused && { backgroundColor: c.surface3, borderRadius: 30 }]}>
      <View style={!isIos && [styles.indicator, isFocused && { backgroundColor: c.accentSoft }]}>
        <Icon name={icon} size={23} color={isFocused && !isIos ? c.onAccentSoft : ink} />
      </View>
      <Txt variant="tiny" text={label} color={ink} />
    </Pressable>
  );
}

/** Parapamja e shiritit në web; në pajisje e vizaton sistemi (app-tabs.tsx). */
export function AppTabs() {
  const { tr } = useI18n();
  const c = useColors();
  const insets = useInsets();
  const newOrder = useNewOrder();
  const items = (
    <View role="tablist" aria-label={tr('a11y.mainNav')} style={styles.items}>
      {TABS.map((tab) => (
        <TabTrigger key={tab.name} name={tab.name} asChild>
          <TabButton icon={tab.icon} label={tr(tab.label)} />
        </TabTrigger>
      ))}
    </View>
  );
  return (
    <Tabs style={styles.fill}>
      <TabSlot style={styles.fill} />
      <View style={isIos ? [styles.floating, { bottom: insets.bottom + 12 }] : [styles.docked, { backgroundColor: c.surface, paddingBottom: insets.bottom + 6 }]}>
        {isIos ? (
          <>
            <Surface kind="control" style={styles.capsule}>
              {items}
            </Surface>
            <IconButton icon="plus" size={64} label={tr('nav.new')} tint={c.accent} color={c.onAccent} onPress={() => newOrder()} />
          </>
        ) : (
          items
        )}
      </View>
      <TabList style={styles.routes}>
        {TABS.map((tab) => (
          <TabTrigger key={tab.name} name={tab.name} href={tab.href} />
        ))}
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  floating: { position: 'absolute', start: 16, end: 16, flexDirection: 'row', gap: 10 },
  docked: { position: 'absolute', start: 0, end: 0, bottom: 0, paddingTop: 8, paddingHorizontal: 6 },
  capsule: { flex: 1, height: 64, borderRadius: 32, padding: 4 },
  items: { flex: 1, flexDirection: 'row' },
  tab: { flex: 1, minHeight: 56, alignItems: 'center', justifyContent: 'center', gap: 3 },
  indicator: { width: 60, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  routes: { display: 'none' },
});

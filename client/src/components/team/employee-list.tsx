import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Button, EmptyState, Info, Section, Surface, TextButton, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import type { Role } from '@/types';
import { EmployeeCard } from './employee-card';

/** Punonjësit dhe nxënësit, secili me koston e vet për orë. */
export function EmployeeList() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const employees = useAppStore((s) => s.employees);
  const add = useAppStore((s) => s.addEmployee);
  const create = (role: Role) => router.push({ pathname: '/employee/[id]', params: { id: add(role) } });
  if (!employees.length) {
    return (
      <EmptyState text={tr('team.empty')}>
        <Button variant="primary" icon="plus" label={t('team.add')} onPress={() => create('geselle')} />
        <TextButton center label={t('t2.addAzubi')} icon="plus" onPress={() => create('azubi')} />
      </EmptyState>
    );
  }
  return (
    <>
      <Txt variant="lead" text={tr('team.lead')} />
      <Section title={t('team.tabEmp')}>
        <View style={styles.list}>
          {employees.filter((e) => e.role !== 'azubi').map((e) => <EmployeeCard key={e.id} employee={e} />)}
        </View>
        <TextButton icon="plus" label={t('team.add')} onPress={() => create('geselle')} />
      </Section>
      <Section title={t('t2.azubis')}>
        <View style={styles.list}>
          {employees.filter((e) => e.role === 'azubi').map((e) => <EmployeeCard key={e.id} employee={e} />)}
        </View>
        <TextButton icon="plus" label={t('t2.addAzubi')} onPress={() => create('azubi')} />
      </Section>
      <Surface style={styles.card}>
        <Txt variant="strong" text={t('team.why')} />
        <Info term="bill" />
        <Txt variant="note" text={tr('team.whyText')} />
      </Surface>
    </>
  );
}

const styles = StyleSheet.create({ list: { gap: 8 }, card: { gap: 10 } });

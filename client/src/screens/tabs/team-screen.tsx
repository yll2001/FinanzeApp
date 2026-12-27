import { useState } from 'react';
import { Screen } from '@/components/layout';
import { EmployeeList } from '@/components/team/employee-list';
import { HoursList } from '@/components/team/hours-list';
import { Segmented, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';

type Tab = 'people' | 'hours';

export function TeamScreen() {
  const { t } = useI18n();
  const [tab, setTab] = useState<Tab>('people');
  return (
    <Screen inTabs>
      <Txt variant="h1" text={t('team.title')} accessibilityRole="header" />
      <Segmented<Tab> value={tab} options={[{ value: 'people', label: t('team.tabEmp') }, { value: 'hours', label: t('team.tabHours') }]} onChange={setTab} />
      {tab === 'people' ? <EmployeeList /> : <HoursList />}
    </Screen>
  );
}

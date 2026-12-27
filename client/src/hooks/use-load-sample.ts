import { useRouter } from 'expo-router';
import { sampleData, type SampleBranch } from '@/data/sample';
import { useAppStore } from '@/store/app-store';
import { useToastStore } from '@/store/toast-store';
import { useI18n } from './use-i18n';

/** Ngarkon biznesin model dhe hap Kreun. */
export function useLoadSample() {
  const router = useRouter();
  const { tr } = useI18n();
  const replaceAll = useAppStore((s) => s.replaceAll);
  const toast = useToastStore((s) => s.show);
  return (branch: SampleBranch) => {
    replaceAll(sampleData(branch, tr));
    toast(tr('demo.loaded', { x: tr(`br.${branch}`) }));
    router.dismissTo('/(tabs)');
  };
}

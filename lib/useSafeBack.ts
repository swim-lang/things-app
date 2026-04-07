import { useRouter, useNavigation } from 'expo-router';
import { useCallback } from 'react';

/**
 * Returns a callback that navigates "back" safely.
 * Falls back to `/` if there's no history (e.g. direct link landing).
 */
export function useSafeBack(fallback: string = '/') {
  const router = useRouter();
  const navigation = useNavigation();
  return useCallback(() => {
    if (navigation.canGoBack()) {
      router.back();
    } else {
      router.replace(fallback as any);
    }
  }, [router, navigation, fallback]);
}

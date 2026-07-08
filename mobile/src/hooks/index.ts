import { useState, useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { useAppStore } from '@/store';

/**
 * Hook to track app state changes (active, background, inactive)
 */
export function useAppState() {
  const [appState, setAppState] = useState<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      setAppState(nextAppState);
    });

    return () => subscription.remove();
  }, []);

  return appState;
}

/**
 * Hook to track network connectivity
 */
export function useNetworkStatus() {
  const [isConnected, setIsConnected] = useState(true);
  const setAppState = useAppStore((state) => state.setAppState);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected = state.isConnected ?? true;
      setIsConnected(connected);
      setAppState({ isOffline: !connected });
    });

    return () => unsubscribe();
  }, [setAppState]);

  return isConnected;
}

/**
 * Hook to debounce a value
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Hook to check if a feature is accessible based on subscription tier
 */
export function useFeatureAccess(feature: string, requiredTier?: string) {
  const subscriptionTier = useAppStore((state) => state.subscriptionTier);
  const isPromoActive = useAppStore((state) => state.isPromoActive);

  const tierOrder = ['free', 'basic', 'pro', 'elite'];
  const currentIndex = tierOrder.indexOf(subscriptionTier);
  const requiredIndex = requiredTier ? tierOrder.indexOf(requiredTier) : 0;

  return isPromoActive || currentIndex >= requiredIndex;
}

/**
 * Hook to get loading state with timeout
 */
export function useLoadingWithTimeout(timeout: number = 10000) {
  const [isLoading, setIsLoading] = useState(false);
  const [hasTimedOut, setHasTimedOut] = useState(false);

  const startLoading = () => {
    setIsLoading(true);
    setHasTimedOut(false);
  };

  const stopLoading = () => {
    setIsLoading(false);
    setHasTimedOut(false);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isLoading) {
      timer = setTimeout(() => {
        setHasTimedOut(true);
        setIsLoading(false);
      }, timeout);
    }

    return () => clearTimeout(timer);
  }, [isLoading, timeout]);

  return { isLoading, hasTimedOut, startLoading, stopLoading };
}

/**
 * Hook to track scroll position for parallax effects
 */
export function useScrollPosition() {
  const [scrollY, setScrollY] = useState(0);

  const onScroll = (event: { nativeEvent: { contentOffset: { y: number } } }) => {
    setScrollY(event.nativeEvent.contentOffset.y);
  };

  return { scrollY, onScroll };
}

/**
 * Hook to handle back button press (Android)
 */
export function useBackHandler(handler: () => boolean) {
  useEffect(() => {
    const BackHandler = require('react-native').BackHandler;
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handler);

    return () => backHandler.remove();
  }, [handler]);
}

/**
 * Hook to check if a value has changed from previous render
 */
export function usePrevious<T>(value: T): T | undefined {
  const [prev, setPrev] = useState<T | undefined>(undefined);
  const [current, setCurrent] = useState<T>(value);

  if (value !== current) {
    setPrev(current);
    setCurrent(value);
  }

  return prev;
}

/**
 * Hook for safe async operations with cleanup
 */
export function useAsyncEffect(
  effect: () => Promise<void | (() => void)>,
  deps: React.DependencyList
) {
  useEffect(() => {
    let cleanup: void | (() => void);
    let isMounted = true;

    const runEffect = async () => {
      try {
        const result = await effect();
        if (isMounted) {
          cleanup = result;
        }
      } catch (error) {
        console.warn('useAsyncEffect error:', error);
      }
    };

    runEffect();

    return () => {
      isMounted = false;
      if (cleanup) cleanup();
    };
  }, deps);
}

import type { RootStackParamList, MainTabParamList } from './index';

/**
 * Combined param list for the whole app. Screens live in both the root
 * stack and the bottom-tab navigator, and they navigate across both,
 * so the global ReactNavigation RootParamList merges the two.
 */
export type AppParamList = RootStackParamList & MainTabParamList;

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace -- React Navigation's documented typing pattern
  namespace ReactNavigation {
    interface RootParamList extends AppParamList {}
  }
}

export {};

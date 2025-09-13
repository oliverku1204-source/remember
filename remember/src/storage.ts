import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from './types';

const KEY = 'remember_state_v4'; // v4: 修正“更新後項目被隱藏”

export async function loadState(): Promise<AppState | undefined> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return undefined;
  return JSON.parse(raw);
}

export async function saveState(s: AppState) {
  await AsyncStorage.setItem(KEY, JSON.stringify(s));
}

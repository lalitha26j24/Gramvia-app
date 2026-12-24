import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

export async function getStoredJson<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function setStoredJson<T>(key: string, value: T): Promise<boolean> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export async function removeStoredKey(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch {
    // Ignore storage removal errors gracefully
  }
}

export async function setSecureValue(key: string, value: string): Promise<boolean> {
  try {
    if (Platform.OS === 'web') {
      return false;
    }
    await SecureStore.setItemAsync(key, value);
    return true;
  } catch {
    return false;
  }
}

export async function getSecureValue(key: string): Promise<string | null> {
  try {
    if (Platform.OS === 'web') {
      return null;
    }
    return await SecureStore.getItemAsync(key);
  } catch {
    return null;
  }
}


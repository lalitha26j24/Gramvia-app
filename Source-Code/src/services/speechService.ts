import * as Speech from 'expo-speech';
import { Platform } from 'react-native';

export type SpeechSpeed = 0.75 | 1.0 | 1.25 | 1.5;

export interface SpeakOptions {
  language?: string;
  rate?: SpeechSpeed;
  onDone?: () => void;
  onError?: () => void;
}

export function isSpeechAvailable(): boolean {
  return Platform.OS === 'android' || Platform.OS === 'ios' || typeof window !== 'undefined';
}

export function speakText(text: string, options: SpeakOptions = {}): boolean {
  try {
    Speech.stop();
    Speech.speak(text, {
      language: options.language ?? 'en-IN',
      rate: options.rate ?? 1.0,
      onDone: options.onDone,
      onError: options.onError,
    });
    return true;
  } catch {
    options.onError?.();
    return false;
  }
}

export function pauseSpeech(): void {
  try {
    if (Platform.OS === 'ios' || Platform.OS === 'web') {
      void Speech.pause();
    } else {
      // Android TextToSpeech does not natively support true pause across all OEM engines; stop gracefully.
      void Speech.stop();
    }
  } catch {
    // Ignore errors gracefully
  }
}

export function stopSpeech(): void {
  try {
    void Speech.stop();
  } catch {
    // Ignore errors gracefully
  }
}


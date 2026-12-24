import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { useI18n } from '@/i18n/I18nContext';
import {
  isSpeechAvailable,
  pauseSpeech,
  speakText,
  stopSpeech,
  type SpeechSpeed,
} from '@/services/speechService';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';

const SPEEDS: readonly SpeechSpeed[] = [0.75, 1.0, 1.25, 1.5];

export interface ReadAloudBarProps {
  text: string;
  label?: string;
}

export function ReadAloudBar({ text, label }: ReadAloudBarProps) {
  const { colors } = useAppTheme();
  const { t, speechLocale } = useI18n();
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<SpeechSpeed>(1.0);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const handlePlay = () => {
    if (!isSpeechAvailable()) {
      setNotice('Voice playback is not available on this device. Full text is shown below.');
      return;
    }
    setNotice(null);
    setPlaying(true);
    const ok = speakText(text, {
      language: speechLocale,
      rate: speed,
      onDone: () => setPlaying(false),
      onError: () => {
        setPlaying(false);
        setNotice('Could not start voice playback. Please read the text directly.');
      },
    });
    if (!ok) {
      setPlaying(false);
    }
  };

  const handlePause = () => {
    pauseSpeech();
    setPlaying(false);
  };

  const handleStop = () => {
    stopSpeech();
    setPlaying(false);
  };

  const cycleSpeed = () => {
    const idx = SPEEDS.indexOf(speed);
    const next = SPEEDS[(idx + 1) % SPEEDS.length];
    setSpeed(next);
    if (playing) {
      speakText(text, {
        language: speechLocale,
        rate: next,
        onDone: () => setPlaying(false),
      });
    }
  };

  return (
    <View
      style={[
        styles.bar,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.row}>
        <View style={styles.left}>
          <Ionicons name="volume-high-outline" size={18} color={colors.primary} />
          <AppText variant="caption" weight="700" tone="primary">
            {label ?? t.common.readAloud}
          </AppText>
        </View>
        <View style={styles.controls}>
          {!playing ? (
            <Pressable
              onPress={handlePlay}
              accessibilityRole="button"
              accessibilityLabel={t.common.readAloud}
              style={[styles.btn, { backgroundColor: colors.primary }]}
            >
              <Ionicons name="play" size={14} color={colors.textInverse} />
              <AppText variant="micro" style={{ color: colors.textInverse }}>
                Play
              </AppText>
            </Pressable>
          ) : (
            <Pressable
              onPress={handlePause}
              accessibilityRole="button"
              accessibilityLabel={t.common.pause}
              style={[styles.btn, { backgroundColor: colors.secondary }]}
            >
              <Ionicons name="pause" size={14} color={colors.textInverse} />
              <AppText variant="micro" style={{ color: colors.textInverse }}>
                {t.common.pause}
              </AppText>
            </Pressable>
          )}
          <Pressable
            onPress={handleStop}
            accessibilityRole="button"
            accessibilityLabel={t.common.stop}
            style={[styles.btn, { backgroundColor: colors.surfaceMuted }]}
          >
            <Ionicons name="stop" size={14} color={colors.textPrimary} />
          </Pressable>
          <Pressable
            onPress={cycleSpeed}
            accessibilityRole="button"
            accessibilityLabel={`Reading speed ${speed}x`}
            style={[styles.btn, { backgroundColor: colors.surfaceElevated, borderColor: colors.border, borderWidth: 1 }]}
          >
            <AppText variant="micro" tone="primary">
              {speed}x
            </AppText>
          </Pressable>
        </View>
      </View>
      {notice ? (
        <AppText variant="micro" tone="warning">
          {notice}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    padding: SPACING.sm + 2,
    gap: SPACING.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs + 2,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs + 2,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: RADIUS.xs,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 6,
  },
});


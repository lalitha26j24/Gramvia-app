import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import {
  AppButton,
  AppHeader,
  AppInput,
  AppText,
  InfoCallout,
  ReadAloudBar,
  StatusBadge,
} from '@/components';
import { buildGroundedAiReply } from '@/services/aiAssistant';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';
import type { AiChatMessage } from '@/types/civic';

const QUICK_PROMPTS = [
  'My village streetlight is not working',
  'I want to change my house ownership details',
  'Baby certificate guide',
  'Old people pension',
  'Track my application status',
];

function makeUserMessage(text: string): AiChatMessage {
  return {
    id: `user-${Date.now()}`,
    role: 'user',
    text,
    createdAt: new Date().toISOString(),
  };
}

export default function AssistantScreen() {
  const { colors } = useAppTheme();
  const { chatMessages, appendChatMessages, flagAiMessage, clearChatHistory } = useAppStore();
  const [input, setInput] = useState('');

  const handleSend = (preset?: string) => {
    const query = (preset ?? input).trim();
    if (!query) return;

    const userMsg = makeUserMessage(query);
    const reply = buildGroundedAiReply(query);
    appendChatMessages([userMsg, reply]);
    setInput('');
  };

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <AppHeader
        title="Gramvia AI Guide"
        subtitle="Grounded in verified local civic sources"
        rightSlot={
          <AppButton label="Clear" size="sm" variant="ghost" onPress={clearChatHistory} />
        }
      />

      <ScrollView contentContainerStyle={styles.messages} showsVerticalScrollIndicator={false}>
        <InfoCallout
          tone="info"
          title="AI Safety & Integrity"
          message="Gramvia AI uses verified local guides and official links only. It cannot submit applications, check live status, or store sensitive OTP/Aadhaar/bank details."
        />

        {chatMessages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <View
              key={msg.id}
              style={[
                styles.bubble,
                {
                  alignSelf: isUser ? 'flex-end' : 'flex-start',
                  backgroundColor: isUser ? colors.primary : colors.surfaceElevated,
                  borderColor: isUser ? colors.primary : msg.isUncertain ? colors.accent : colors.border,
                },
              ]}
            >
              {!isUser && msg.isUncertain ? (
                <StatusBadge label="Verify Officially" tone="warning" icon="alert-circle-outline" />
              ) : null}

              <AppText variant="body" style={{ color: isUser ? colors.textInverse : colors.textPrimary }}>
                {msg.text}
              </AppText>

              {!isUser && msg.references && msg.references.length > 0 ? (
                <View style={styles.refsWrap}>
                  <AppText variant="micro" tone="muted">
                    Sources:
                  </AppText>
                  {msg.references.map((ref, idx) => (
                    <Pressable
                      key={`${msg.id}-ref-${idx}`}
                      onPress={() => {
                        if (ref.sourceUrl) {
                          void Linking.openURL(ref.sourceUrl);
                        }
                      }}
                      style={styles.refRow}
                    >
                      <Ionicons
                        name={ref.type === 'official' ? 'shield-checkmark-outline' : 'bulb-outline'}
                        size={13}
                        color={colors.secondary}
                      />
                      <AppText variant="micro" tone="navy" numberOfLines={1} style={styles.flex1}>
                        {ref.title}
                      </AppText>
                    </Pressable>
                  ))}
                </View>
              ) : null}

              {!isUser && msg.recommendedAction ? (
                <AppButton
                  label={msg.recommendedAction.label}
                  size="sm"
                  variant="secondary"
                  icon="arrow-forward"
                  onPress={() => router.push(msg.recommendedAction!.route as never)}
                />
              ) : null}

              {!isUser ? (
                <View style={styles.aiFooter}>
                  <ReadAloudBar text={msg.text} label="Listen" />
                  <Pressable
                    onPress={() => flagAiMessage(msg.id)}
                    accessibilityRole="button"
                    accessibilityLabel="Report incorrect AI answer"
                    style={styles.flagBtn}
                  >
                    <Ionicons
                      name={msg.flaggedIncorrect ? 'flag' : 'flag-outline'}
                      size={14}
                      color={msg.flaggedIncorrect ? colors.error : colors.textMuted}
                    />
                    <AppText variant="micro" tone={msg.flaggedIncorrect ? 'error' : 'muted'}>
                      {msg.flaggedIncorrect ? 'Reported for review' : 'Report incorrect answer'}
                    </AppText>
                  </Pressable>
                </View>
              ) : null}

              {!isUser && msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 ? (
                <View style={styles.followUps}>
                  {msg.suggestedFollowUps.map((f) => (
                    <Pressable
                      key={f}
                      onPress={() => handleSend(f)}
                      style={[
                        styles.followChip,
                        { backgroundColor: colors.primarySoft, borderColor: colors.primary },
                      ]}
                    >
                      <AppText variant="micro" tone="brand">
                        {f}
                      </AppText>
                    </Pressable>
                  ))}
                </View>
              ) : null}
            </View>
          );
        })}
      </ScrollView>

      <View
        style={[
          styles.composer,
          { backgroundColor: colors.surfaceElevated, borderTopColor: colors.border },
        ]}
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickRow}>
          {QUICK_PROMPTS.map((q) => (
            <Pressable
              key={q}
              onPress={() => handleSend(q)}
              style={[styles.quickChip, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <AppText variant="micro" tone="secondary">
                {q}
              </AppText>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.inputRow}>
          <View style={styles.flex1}>
            <AppInput
              placeholder="Ask about services, schemes, or village issues..."
              value={input}
              onChangeText={setInput}
              onSubmitEditing={() => handleSend()}
              returnKeyType="send"
            />
          </View>
          <AppButton label="Send" icon="send" onPress={() => handleSend()} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  messages: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xl },
  bubble: {
    maxWidth: '94%',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  refsWrap: { gap: 4, paddingTop: 4 },
  refRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  aiFooter: { gap: SPACING.xs },
  flagBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start', paddingTop: 2 },
  followUps: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  followChip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 5,
  },
  composer: {
    padding: SPACING.md,
    borderTopWidth: 1,
    gap: SPACING.sm,
  },
  quickRow: { gap: 6 },
  quickChip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 5,
  },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  flex1: { flex: 1 },
});

import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { makeStyles, useColors } from '@/lib/theme';
import Constants from 'expo-constants';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen } from '@/components/Screen';
import { Card, Touchable, type IconName } from '@/components/ui';
import { font, radius, spacing } from '@/constants/theme';
import { confirmAction } from '@/lib/confirm';
import { clearSaved, useSavedItems } from '@/lib/savedStore';
import { deleteDownloadedLessons, resetProgress, useLearn } from '@/lib/learnStore';
import { TOTAL_LESSONS } from '@/data/curriculum';
import { accuracy, resetQuizResults, useQuizResults } from '@/lib/quizStore';

export default function SettingsScreen() {
  const colors = useColors();
  const styles = useStyles();
  const { items } = useSavedItems();
  const [clearing, setClearing] = useState(false);
  const { reviewed, downloaded } = useLearn();
  const reviewedCount = Object.keys(reviewed).length;
  const { totals } = useQuizResults();

  async function onResetQuizzes() {
    const ok = await confirmAction(
      'Reset quiz results?',
      'Your quiz history, best scores and accuracy will be cleared.',
      'Reset'
    );
    if (ok) await resetQuizResults();
  }

  async function onDeleteLessons() {
    const ok = await confirmAction(
      'Delete downloaded lessons?',
      `${downloaded.length} full lessons will be removed from this device. You can get them again any time.`,
      'Delete'
    );
    if (ok) await deleteDownloadedLessons();
  }

  async function onResetProgress() {
    const ok = await confirmAction(
      'Reset learning progress?',
      'All lessons will be marked as not reviewed, and “Continue learning” will be cleared.',
      'Reset'
    );
    if (ok) await resetProgress();
  }

  async function onClear() {
    const ok = await confirmAction(
      'Delete all saved solutions?',
      `All ${items.length} saved photos and their answers will be removed from this device. This can’t be undone.`,
      'Delete all'
    );
    if (!ok) return;
    setClearing(true);
    try {
      await clearSaved();
    } finally {
      setClearing(false);
    }
  }

  return (
    <Screen title="Settings">
      <View>
        <Text style={styles.sectionTitle}>SAVED DATA</Text>
        <Card style={styles.group}>
          <Row icon="bookmark-outline" label="Saved solutions" value={String(items.length)} />
          <Touchable
            accessibilityLabel="Delete all saved solutions"
            onPress={items.length && !clearing ? onClear : undefined}
            style={[styles.row, styles.divider, !items.length && styles.disabled]}
          >
            <View style={[styles.rowIcon, styles.dangerIcon]}>
              <Ionicons name="trash-outline" size={18} color={colors.danger} />
            </View>
            <Text style={[styles.rowLabel, styles.dangerText]}>Delete all saved solutions</Text>
            {clearing ? <ActivityIndicator color={colors.danger} /> : null}
          </Touchable>
        </Card>
        <Text style={styles.footnote}>Saved photos and answers are stored only on this device.</Text>
      </View>

      <View>
        <Text style={styles.sectionTitle}>LEARNING</Text>
        <Card style={styles.group}>
          <Row icon="checkmark-circle-outline" label="Lessons reviewed" value={`${reviewedCount} / ${TOTAL_LESSONS}`} />
          <Row icon="download-outline" label="Downloaded full lessons" value={String(downloaded.length)} divider />
          <DangerRow label="Delete downloaded lessons" icon="trash-outline" disabled={!downloaded.length} onPress={onDeleteLessons} />
          <DangerRow label="Reset learning progress" icon="refresh-outline" disabled={!reviewedCount} onPress={onResetProgress} />
        </Card>
      </View>

      <View>
        <Text style={styles.sectionTitle}>QUIZZES</Text>
        <Card style={styles.group}>
          <Row icon="checkmark-done-outline" label="Quizzes taken" value={String(totals.taken)} />
          <Row icon="analytics-outline" label="Accuracy" value={totals.answered ? `${accuracy(totals)}%` : '–'} divider />
          <DangerRow label="Reset quiz results" icon="refresh-outline" disabled={!totals.taken} onPress={onResetQuizzes} />
        </Card>
      </View>

      <View>
        <Text style={styles.sectionTitle}>ABOUT</Text>
        <Card style={styles.group}>
          <Row icon="sparkles-outline" label="AI engine" value="Google Gemini" />
          <Row icon="information-circle-outline" label="Version" value={Constants.expoConfig?.version ?? '1.0.0'} divider />
        </Card>
        <Text style={styles.footnote}>AI can make mistakes. Check important answers with your teacher or textbook.</Text>
      </View>
    </Screen>
  );
}

function DangerRow({ label, icon, disabled, onPress }: { label: string; icon: IconName; disabled?: boolean; onPress: () => void }) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <Touchable
      accessibilityLabel={label}
      onPress={disabled ? undefined : onPress}
      style={[styles.row, styles.divider, disabled && styles.disabled]}
    >
      <View style={[styles.rowIcon, styles.dangerIcon]}>
        <Ionicons name={icon} size={18} color={colors.danger} />
      </View>
      <Text style={[styles.rowLabel, styles.dangerText]}>{label}</Text>
    </Touchable>
  );
}

function Row({ icon, label, value, divider }: { icon: IconName; label: string; value: string; divider?: boolean }) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <View style={[styles.row, divider && styles.divider]}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={18} color={colors.primary} />
      </View>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  sectionTitle: {
    fontSize: font.tiny,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: colors.textMuted,
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
  },
  group: { paddingVertical: 0, paddingHorizontal: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 56 },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  disabled: { opacity: 0.45 },
  rowIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dangerIcon: { backgroundColor: colors.dangerSoft },
  rowLabel: { flex: 1, fontSize: font.body, fontWeight: '500', color: colors.text },
  dangerText: { color: colors.danger, fontWeight: '600' },
  value: { fontSize: font.body, color: colors.textMuted },
  footnote: { fontSize: font.small, color: colors.textMuted, marginTop: spacing.sm, marginHorizontal: spacing.xs, lineHeight: 18 },
}));

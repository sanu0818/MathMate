import { useState } from 'react';
import { ActivityIndicator, Image, Platform, ScrollView, Text, View } from 'react-native';
import { makeStyles, useColors } from '@/lib/theme';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Chip, PrimaryButton, SectionHeader, Touchable } from '@/components/ui';
import { font, radius, spacing, lightColors } from '@/constants/theme';
import { getLatestSolution } from '@/lib/solutionStore';
import { confirmAction } from '@/lib/confirm';
import { formatDate, removeSaved, saveSolution, useSavedItems } from '@/lib/savedStore';
import type { Confidence, Difficulty, SolvedProblem } from '@/types/solution';

const mono = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

const difficultyColor: Record<Difficulty, string> = {
  Easy: lightColors.success,
  Medium: lightColors.accent,
  Hard: lightColors.danger,
};

const confidenceLabel: Record<Confidence, { text: string; color: string; icon: 'shield-checkmark' | 'shield-half' | 'alert-circle' }> = {
  high: { text: 'High confidence', color: lightColors.success, icon: 'shield-checkmark' },
  medium: { text: 'Medium confidence', color: lightColors.accent, icon: 'shield-half' },
  low: { text: 'Low confidence: double-check this', color: lightColors.danger, icon: 'alert-circle' },
};

export default function SolutionScreen() {
  const colors = useColors();
  const styles = useStyles();
  // ?id=… opens a saved solution; without it, the one just solved is shown.
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { items, loaded } = useSavedItems();
  const latest = getLatestSolution();
  const [index, setIndex] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const savedItem = items.find((i) => i.id === (id ?? latest?.id));
  const entry =
    id && id !== latest?.id
      ? savedItem
        ? { solution: savedItem.solution, photoUri: savedItem.imageUri }
        : null
      : latest
        ? { solution: latest.solution, photoUri: savedItem?.imageUri ?? latest.photo.uri }
        : null;

  if (id && !entry && !loaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  async function onSave() {
    if (!latest || savedItem) return;
    setSaving(true);
    setSaveError(null);
    try {
      await saveSolution(latest);
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : 'Couldn’t save. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    if (!savedItem) return;
    const ok = await confirmAction('Delete saved solution?', 'The photo and its answer will be removed from Saved.');
    if (!ok) return;
    await removeSaved(savedItem.id);
    if (id) router.back();
  }

  if (!entry) {
    return (
      <Centered
        icon="document-outline"
        title="No solution yet"
        text="Take or upload a photo of a math problem on the Dashboard, then tap Solve."
      />
    );
  }

  const { solution, photoUri } = entry;

  if (solution.status !== 'solved' || solution.problems.length === 0) {
    const unreadable = solution.status === 'unreadable';
    return (
      <Centered
        icon={unreadable ? 'eye-off-outline' : 'help-circle-outline'}
        title={unreadable ? 'We couldn’t read that photo' : 'No math problem found'}
        text={
          solution.message ||
          (unreadable
            ? 'Try again in good light, hold the camera steady, and fill the frame with the problem.'
            : 'Make sure the photo shows a math question.')
        }
        photoUri={photoUri}
      />
    );
  }

  const problems = solution.problems;
  const problem = problems[Math.min(index, problems.length - 1)];

  const canSave = !!latest && (!id || id === latest.id);
  const headerButton = savedItem ? (
    <Touchable accessibilityLabel="Delete from Saved" onPress={onDelete} style={styles.headerButton}>
      <Ionicons name="bookmark" size={22} color={colors.primary} />
    </Touchable>
  ) : canSave ? (
    <Touchable accessibilityLabel="Save solution" onPress={saving ? undefined : onSave} style={styles.headerButton}>
      {saving ? <ActivityIndicator color={colors.primary} /> : <Ionicons name="bookmark-outline" size={22} color={colors.primary} />}
    </Touchable>
  ) : null;

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ headerRight: () => headerButton }} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {savedItem ? (
          <View style={styles.savedBanner}>
            <Ionicons name="bookmark" size={16} color={colors.successText} />
            <Text style={styles.savedBannerText}>Saved {formatDate(savedItem.savedAt)}</Text>
          </View>
        ) : null}
        {solution.message ? (
          <View style={styles.banner}>
            <Ionicons name="sparkles" size={16} color={colors.primary} />
            <Text style={styles.bannerText}>{solution.message}</Text>
          </View>
        ) : null}

        {problems.length > 1 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs} style={styles.tabsScroll}>
            {problems.map((_, i) => (
              <Chip key={i} label={`Problem ${i + 1}`} active={i === index} onPress={() => setIndex(i)} />
            ))}
          </ScrollView>
        ) : null}

        <ProblemView problem={problem} photoUri={photoUri} />

        <View style={styles.footerButtons}>
          {savedItem ? (
            <>
              <View style={styles.savedNote}>
                <Ionicons name="checkmark-circle" size={18} color={colors.successText} />
                <Text style={styles.savedNoteText}>This solution is in your Saved section</Text>
              </View>
              <Touchable accessibilityLabel="Delete from Saved" onPress={onDelete} style={styles.deleteButton}>
                <Ionicons name="trash-outline" size={18} color={colors.danger} />
                <Text style={styles.deleteText}>Delete from Saved</Text>
              </Touchable>
            </>
          ) : canSave ? (
            <PrimaryButton label={saving ? 'Saving…' : 'Save solution'} icon="bookmark" onPress={onSave} loading={saving} />
          ) : null}
          {saveError ? <Text style={styles.saveError}>{saveError}</Text> : null}
          {!id ? (
            <Touchable accessibilityLabel="Scan another problem" onPress={() => router.back()} style={styles.secondaryButton}>
              <Ionicons name="camera-outline" size={18} color={colors.primary} />
              <Text style={styles.secondaryText}>Scan another problem</Text>
            </Touchable>
          ) : null}
          <Text style={styles.disclaimer}>AI can make mistakes. Check important answers with your teacher or textbook.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ProblemView({ problem, photoUri }: { problem: SolvedProblem; photoUri: string }) {
  const colors = useColors();
  const styles = useStyles();
  const conf = confidenceLabel[problem.confidence];
  return (
    <>
      {/* The problem */}
      <Card style={styles.gapMd}>
        <View style={styles.problemHeader}>
          <Image source={{ uri: photoUri }} style={styles.thumb} accessibilityLabel="Your photo" />
          <View style={styles.flex}>
            <Text style={styles.overline}>PROBLEM</Text>
            <View style={styles.tagRow}>
              <Tag text={problem.topic} color={colors.primary} />
              <Tag text={problem.difficulty} color={difficultyColor[problem.difficulty]} />
            </View>
          </View>
        </View>
        <Text style={styles.problemText} selectable>
          {problem.problem_statement}
        </Text>
        {problem.assumptions ? (
          <View style={styles.assumption}>
            <Ionicons name="information-circle" size={16} color={colors.textMuted} />
            <Text style={styles.assumptionText}>{problem.assumptions}</Text>
          </View>
        ) : null}
      </Card>

      {/* The answer */}
      <Card style={styles.answerCard}>
        <View style={styles.answerTop}>
          <Ionicons name="checkmark-circle" size={20} color={colors.successText} />
          <Text style={styles.answerLabel}>Answer</Text>
          <View style={[styles.confidence, { backgroundColor: conf.color + '1F' }]}>
            <Ionicons name={conf.icon} size={12} color={conf.color} />
            <Text style={[styles.confidenceText, { color: conf.color }]}>{conf.text}</Text>
          </View>
        </View>
        <Text style={styles.answer} selectable>
          {problem.final_answer}
        </Text>
        <Text style={styles.answerExplanation}>{problem.answer_explanation}</Text>
      </Card>

      {/* Key concepts */}
      {problem.key_concepts.length ? (
        <View>
          <SectionHeader title="Key concepts" />
          <Card style={styles.gapMd}>
            {problem.key_concepts.map((c, i) => (
              <View key={i} style={styles.conceptRow}>
                <View style={styles.conceptDot} />
                <View style={styles.flex}>
                  <Text style={styles.conceptName}>{c.name}</Text>
                  <Text style={styles.body}>{c.description}</Text>
                </View>
              </View>
            ))}
          </Card>
        </View>
      ) : null}

      {/* Step-by-step */}
      <View>
        <SectionHeader title={`Step-by-step (${problem.steps.length})`} />
        <View>
          {problem.steps.map((step, i) => {
            const last = i === problem.steps.length - 1;
            return (
              <View key={i} style={styles.stepRow}>
                <View style={styles.stepRail}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{i + 1}</Text>
                  </View>
                  {!last ? <View style={styles.stepLine} /> : null}
                </View>
                <Card style={[styles.stepCard, !last && styles.stepCardSpacing]}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.body}>{step.explanation}</Text>
                  {step.work.trim() ? (
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.workBox}>
                      <Text style={styles.work} selectable>
                        {step.work.trim()}
                      </Text>
                    </ScrollView>
                  ) : null}
                </Card>
              </View>
            );
          })}
        </View>
      </View>

      {/* Verification */}
      {problem.verification ? (
        <View>
          <SectionHeader title="Check the answer" />
          <Card style={[styles.gapSm, styles.verifyCard]}>
            <View style={styles.inlineTitle}>
              <Ionicons name="checkmark-done" size={18} color={colors.primary} />
              <Text style={styles.verifyTitle}>Verification</Text>
            </View>
            <Text style={styles.verifyText} selectable>
              {problem.verification}
            </Text>
          </Card>
        </View>
      ) : null}

      {/* Common mistakes */}
      {problem.common_mistakes.length ? (
        <View>
          <SectionHeader title="Watch out for" />
          <Card style={[styles.gapSm, styles.mistakesCard]}>
            {problem.common_mistakes.map((m, i) => (
              <View key={i} style={styles.mistakeRow}>
                <Ionicons name="warning" size={16} color={colors.accentStrong} />
                <Text style={styles.mistakeText}>{m}</Text>
              </View>
            ))}
          </Card>
        </View>
      ) : null}
    </>
  );
}

function Tag({ text, color }: { text: string; color: string }) {
  const styles = useStyles();
  return <Text style={[styles.tag, { color, backgroundColor: color + '1A' }]}>{text}</Text>;
}

function Centered({
  icon,
  title,
  text,
  photoUri,
}: {
  icon: 'document-outline' | 'eye-off-outline' | 'help-circle-outline';
  title: string;
  text: string;
  photoUri?: string;
}) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.centered}>
        {photoUri ? <Image source={{ uri: photoUri }} style={styles.centeredPhoto} /> : null}
        <View style={styles.centeredIcon}>
          <Ionicons name={icon} size={32} color={colors.primary} />
        </View>
        <Text style={styles.centeredTitle}>{title}</Text>
        <Text style={styles.centeredText}>{text}</Text>
        <View style={styles.fullWidth}>
          <PrimaryButton label="Try another photo" icon="camera" onPress={() => router.back()} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = makeStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.xl },
  flex: { flex: 1 },
  fullWidth: { alignSelf: 'stretch' },
  gapSm: { gap: spacing.sm },
  gapMd: { gap: spacing.md },
  body: { fontSize: font.body, color: colors.text, lineHeight: 22 },
  banner: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
  },
  bannerText: { flex: 1, color: colors.primary, fontSize: font.small, fontWeight: '600', lineHeight: 19 },
  tabsScroll: { marginHorizontal: -spacing.lg, marginVertical: -spacing.sm },
  tabs: { gap: spacing.sm, paddingHorizontal: spacing.lg },
  problemHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  thumb: { width: 56, height: 56, borderRadius: radius.sm, backgroundColor: colors.border },
  overline: { fontSize: font.tiny, fontWeight: '800', letterSpacing: 0.8, color: colors.textMuted, marginBottom: spacing.xs },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  tag: {
    fontSize: font.tiny,
    fontWeight: '700',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  problemText: { fontSize: font.h3, fontWeight: '600', color: colors.text, lineHeight: 25 },
  assumption: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
    padding: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
  },
  assumptionText: { flex: 1, fontSize: font.small, color: colors.textMuted, lineHeight: 18 },
  answerCard: { backgroundColor: colors.successSoft, borderColor: colors.successBorder, gap: spacing.sm },
  answerTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  answerLabel: { fontSize: font.h3, fontWeight: '800', color: colors.successText, flex: 1 },
  confidence: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  confidenceText: { fontSize: font.tiny, fontWeight: '700' },
  answer: { fontSize: 24, fontWeight: '800', color: colors.successStrong, lineHeight: 32 },
  answerExplanation: { fontSize: font.body, color: colors.successStrong, lineHeight: 22 },
  conceptRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
  conceptDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary, marginTop: 7 },
  conceptName: { fontSize: font.body, fontWeight: '700', color: colors.text, marginBottom: 2 },
  stepRow: { flexDirection: 'row', gap: spacing.md },
  stepRail: { alignItems: 'center', width: 30 },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: { color: '#fff', fontWeight: '800', fontSize: font.small },
  stepLine: { flex: 1, width: 2, backgroundColor: colors.primaryBorder, marginVertical: spacing.xs },
  stepCard: { flex: 1, gap: spacing.sm },
  stepCardSpacing: { marginBottom: spacing.md },
  stepTitle: { fontSize: font.h3, fontWeight: '700', color: colors.text },
  workBox: { backgroundColor: colors.codeBg, borderRadius: radius.sm, padding: spacing.md },
  work: { fontFamily: mono, fontSize: 14, color: colors.codeText, lineHeight: 22 },
  verifyCard: { borderColor: colors.primaryBorder },
  inlineTitle: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  verifyTitle: { fontSize: font.body, fontWeight: '700', color: colors.primary },
  verifyText: { fontSize: font.body, color: colors.text, lineHeight: 22 },
  mistakesCard: { backgroundColor: colors.accentSoft, borderColor: colors.accentBorder },
  mistakeRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
  mistakeText: { flex: 1, fontSize: font.body, color: colors.accentText, lineHeight: 22 },
  footerButtons: { gap: spacing.sm },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  headerButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  savedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.successSoft,
    marginBottom: -spacing.sm,
  },
  savedBannerText: { color: colors.successText, fontWeight: '700', fontSize: font.small },
  savedNote: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, minHeight: 44 },
  savedNoteText: { color: colors.successText, fontWeight: '700', fontSize: font.body },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 48,
    borderRadius: radius.md,
    backgroundColor: colors.dangerSoft,
  },
  deleteText: { color: colors.danger, fontWeight: '700', fontSize: font.body },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: colors.card,
  },
  secondaryText: { color: colors.primary, fontWeight: '700', fontSize: font.body },
  saveError: { color: colors.danger, fontSize: font.small, textAlign: 'center' },
  disclaimer: { fontSize: font.small, color: colors.textMuted, textAlign: 'center' },
  centered: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, gap: spacing.md },
  centeredPhoto: { width: 140, height: 140, borderRadius: radius.md, marginBottom: spacing.sm },
  centeredIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centeredTitle: { fontSize: font.h2, fontWeight: '800', color: colors.text, textAlign: 'center' },
  centeredText: { fontSize: font.body, color: colors.textMuted, textAlign: 'center', lineHeight: 22, marginBottom: spacing.sm },
}));

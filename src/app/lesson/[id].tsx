import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { makeStyles, useColors } from '@/lib/theme';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, EmptyState, PrimaryButton, SectionHeader, Touchable } from '@/components/ui';
import { font, radius, spacing, lightColors } from '@/constants/theme';
import { getCourse, getNeighbours, getLesson, type Lesson } from '@/data/curriculum';
import { fetchFullLesson, getDownloadedLesson, markOpened, setReviewed, useLearn } from '@/lib/learnStore';
import type { LessonContent } from '@/types/lesson';

const mono = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });
const difficultyColor = { Easy: lightColors.success, Medium: lightColors.accent, Hard: lightColors.danger } as const;

export default function LessonScreen() {
  const colors = useColors();
  const styles = useStyles();
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = getLesson(id);
  const course = lesson ? getCourse(lesson.courseId) : undefined;
  const { reviewed } = useLearn();
  const scrollRef = useRef<ScrollView>(null);

  const [content, setContent] = useState<LessonContent | null>(null);
  const [checkingCache, setCheckingCache] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load a previously downloaded full lesson (if any) and remember this lesson as recently opened
  useEffect(() => {
    let cancelled = false;
    setContent(null);
    setError(null);
    setCheckingCache(true);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
    if (!lesson) return;
    markOpened(lesson.id);
    getDownloadedLesson(lesson.id).then((c) => {
      if (cancelled) return;
      setContent(c);
      setCheckingCache(false);
    });
    return () => {
      cancelled = true;
    };
  }, [lesson]);

  if (!lesson || !course) {
    return (
      <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: 'Lesson' }} />
        <View style={styles.content}>
          <EmptyState icon="alert-circle-outline" title="Lesson not found" text="This lesson doesn’t exist any more." />
        </View>
      </SafeAreaView>
    );
  }

  const isReviewed = !!reviewed[lesson.id];
  const { previous, next } = getNeighbours(lesson);
  const unit = course.units[lesson.unitIndex];

  async function generate() {
    if (!lesson) return;
    setGenerating(true);
    setError(null);
    try {
      setContent(await fetchFullLesson(lesson.id));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong while writing the lesson.');
    } finally {
      setGenerating(false);
    }
  }

  const goTo = (target: Lesson) => router.replace({ pathname: '/lesson/[id]', params: { id: target.id } });

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: course.title }} />
      <ScrollView ref={scrollRef} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <View style={styles.titleBlock}>
          <Text style={[styles.overline, { color: course.color }]}>
            UNIT {lesson.unitIndex + 1} · LESSON {lesson.lessonIndex + 1} OF {unit.lessons.length}
          </Text>
          <Text style={styles.unitName}>{lesson.unitTitle}</Text>
          <Text style={styles.title}>{lesson.title}</Text>
          <Text style={styles.summary}>{lesson.summary}</Text>
          {isReviewed ? (
            <View style={styles.reviewedTag}>
              <Ionicons name="checkmark-circle" size={14} color={colors.successText} />
              <Text style={styles.reviewedTagText}>Reviewed</Text>
            </View>
          ) : null}
        </View>

        {/* Quick review sheet (built in, works offline) */}
        {lesson.keyPoints.length ? (
          <View>
            <SectionHeader title="Key points" />
            <Card style={styles.gapMd}>
              {lesson.keyPoints.map((p, i) => (
                <View key={i} style={styles.bulletRow}>
                  <View style={[styles.bullet, { backgroundColor: course.color }]} />
                  <Text style={styles.body}>{p}</Text>
                </View>
              ))}
            </Card>
          </View>
        ) : null}

        {lesson.formulas.length ? (
          <View>
            <SectionHeader title="Key formulas" />
            <Card style={styles.formulaCard}>
              {lesson.formulas.map((f, i) => (
                <ScrollView key={i} horizontal showsHorizontalScrollIndicator={false} style={styles.formulaRow}>
                  <Text style={styles.formula} selectable>
                    {f}
                  </Text>
                </ScrollView>
              ))}
            </Card>
          </View>
        ) : null}

        {/* Full lesson written by Gemini */}
        {checkingCache ? (
          <ActivityIndicator color={colors.primary} />
        ) : content ? (
          <FullLesson content={content} onRewrite={generate} rewriting={generating} />
        ) : (
          <Card style={styles.generateCard}>
            <View style={styles.generateTop}>
              <View style={styles.sparkle}>
                <Ionicons name="sparkles" size={20} color={colors.primary} />
              </View>
              <View style={styles.flex}>
                <Text style={styles.generateTitle}>Full lesson</Text>
                <Text style={styles.muted}>Explanations, worked examples and practice questions</Text>
              </View>
            </View>
            <Text style={styles.body}>
              Get an in-depth lesson on this topic written by Google Gemini, with step-by-step examples and 5 practice
              questions with full solutions. It’s saved on this device afterwards.
            </Text>
            <PrimaryButton
              label={generating ? 'Writing your lesson…' : 'Get full lesson'}
              icon="sparkles"
              onPress={generate}
              loading={generating}
            />
            {generating ? <Text style={styles.note}>This usually takes up to a minute.</Text> : null}
          </Card>
        )}
        {error ? (
          <View style={styles.error} accessibilityLiveRegion="polite">
            <Ionicons name="alert-circle" size={16} color={colors.danger} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {/* Progress and navigation */}
        <Touchable
          accessibilityLabel={isReviewed ? 'Mark as not reviewed' : 'Mark as reviewed'}
          onPress={() => setReviewed(lesson.id, !isReviewed)}
          style={[styles.reviewButton, isReviewed && styles.reviewButtonDone]}
        >
          <Ionicons
            name={isReviewed ? 'checkmark-circle' : 'checkmark-circle-outline'}
            size={20}
            color={isReviewed ? '#fff' : colors.success}
          />
          <Text style={[styles.reviewText, isReviewed && styles.reviewTextDone]}>
            {isReviewed ? 'Reviewed' : 'Mark as reviewed'}
          </Text>
        </Touchable>

        <View style={styles.navRow}>
          {previous ? (
            <NavCard direction="previous" lesson={previous} onPress={() => goTo(previous)} />
          ) : (
            <View style={styles.flex} />
          )}
          {next ? (
            <NavCard direction="next" lesson={next} onPress={() => goTo(next)} />
          ) : (
            <Touchable
              accessibilityLabel="Back to course"
              onPress={() => router.back()}
              style={[styles.navCard, styles.navCardEnd]}
            >
              <Text style={styles.navLabel}>Finished</Text>
              <Text style={styles.navTitle}>Back to course</Text>
            </Touchable>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function NavCard({ direction, lesson, onPress }: { direction: 'previous' | 'next'; lesson: Lesson; onPress: () => void }) {
  const colors = useColors();
  const styles = useStyles();
  const isNext = direction === 'next';
  return (
    <Touchable
      accessibilityLabel={`${isNext ? 'Next' : 'Previous'} lesson: ${lesson.title}`}
      onPress={onPress}
      style={[styles.navCard, isNext && styles.navCardEnd]}
    >
      <View style={[styles.navLabelRow, isNext && styles.navLabelRowEnd]}>
        {!isNext ? <Ionicons name="arrow-back" size={14} color={colors.primary} /> : null}
        <Text style={styles.navLabel}>{isNext ? 'Next' : 'Previous'}</Text>
        {isNext ? <Ionicons name="arrow-forward" size={14} color={colors.primary} /> : null}
      </View>
      <Text style={[styles.navTitle, isNext && styles.textRight]} numberOfLines={2}>
        {lesson.title}
      </Text>
    </Touchable>
  );
}

/** Splits text on blank lines into paragraphs. */
function Paragraphs({ text, style }: { text: string; style?: object }) {
  const styles = useStyles();
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <Text key={i} style={[styles.body, style]} selectable>
            {p}
          </Text>
        ))}
    </>
  );
}

function WorkBox({ text }: { text: string }) {
  const styles = useStyles();
  if (!text.trim()) return null;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.workBox}>
      <Text style={styles.work} selectable>
        {text.trim()}
      </Text>
    </ScrollView>
  );
}

function FullLesson({ content, onRewrite, rewriting }: { content: LessonContent; onRewrite: () => void; rewriting: boolean }) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <>
      <View>
        <SectionHeader title="Full lesson" />
        <Card style={[styles.gapSm, styles.overviewCard]}>
          <View style={styles.inlineTitle}>
            <Ionicons name="sparkles" size={16} color={colors.primary} />
            <Text style={styles.overviewLabel}>Overview</Text>
          </View>
          <Paragraphs text={content.overview} />
        </Card>
      </View>

      {content.sections.map((s, i) => (
        <View key={i} style={styles.gapSm}>
          <Text style={styles.sectionHeading}>{s.heading}</Text>
          <Paragraphs text={s.content} />
        </View>
      ))}

      {content.worked_examples.length ? (
        <View>
          <SectionHeader title="Worked examples" />
          <View style={styles.gapMd}>
            {content.worked_examples.map((ex, i) => (
              <Card key={i} style={styles.gapMd}>
                <Text style={styles.exampleLabel}>EXAMPLE {i + 1}</Text>
                <Text style={styles.exampleProblem} selectable>
                  {ex.problem}
                </Text>
                {ex.steps.map((step, j) => (
                  <View key={j} style={styles.stepRow}>
                    <View style={styles.stepNumber}>
                      <Text style={styles.stepNumberText}>{j + 1}</Text>
                    </View>
                    <View style={[styles.flex, styles.gapSm]}>
                      <Text style={styles.body}>{step.explanation}</Text>
                      <WorkBox text={step.work} />
                    </View>
                  </View>
                ))}
                <View style={styles.answerPill}>
                  <Ionicons name="checkmark-circle" size={16} color={colors.successText} />
                  <Text style={styles.answerText} selectable>
                    {ex.answer}
                  </Text>
                </View>
              </Card>
            ))}
          </View>
        </View>
      ) : null}

      {content.practice.length ? (
        <View>
          <SectionHeader title="Practice" />
          <Text style={[styles.muted, styles.practiceIntro]}>Try each one first, then check your answer.</Text>
          <View style={styles.gapMd}>
            {content.practice.map((q, i) => (
              <PracticeCard key={i} index={i} question={q} />
            ))}
          </View>
        </View>
      ) : null}

      {content.common_mistakes.length ? (
        <View>
          <SectionHeader title="Common mistakes" />
          <Card style={[styles.gapSm, styles.mistakesCard]}>
            {content.common_mistakes.map((m, i) => (
              <View key={i} style={styles.bulletRow}>
                <Ionicons name="warning" size={16} color={colors.accentStrong} />
                <Text style={styles.mistakeText}>{m}</Text>
              </View>
            ))}
          </Card>
        </View>
      ) : null}

      {content.real_world ? (
        <View>
          <SectionHeader title="In the real world" />
          <Card style={styles.gapSm}>
            <Paragraphs text={content.real_world} />
          </Card>
        </View>
      ) : null}

      {content.vocabulary.length ? (
        <View>
          <SectionHeader title="Vocabulary" />
          <Card style={styles.vocabCard}>
            {content.vocabulary.map((v, i) => (
              <View key={i} style={[styles.vocabRow, i > 0 && styles.divider]}>
                <Text style={styles.vocabTerm}>{v.term}</Text>
                <Text style={styles.muted}>{v.definition}</Text>
              </View>
            ))}
          </Card>
        </View>
      ) : null}

      <View style={styles.rewriteRow}>
        <Text style={styles.disclaimer}>Written by Google Gemini. AI can make mistakes.</Text>
        <Touchable accessibilityLabel="Rewrite this lesson" onPress={rewriting ? undefined : onRewrite} style={styles.rewriteButton}>
          {rewriting ? <ActivityIndicator color={colors.primary} /> : <Ionicons name="refresh" size={16} color={colors.primary} />}
          <Text style={styles.rewriteText}>{rewriting ? 'Rewriting…' : 'Rewrite lesson'}</Text>
        </Touchable>
      </View>
    </>
  );
}

function PracticeCard({ index, question }: { index: number; question: LessonContent['practice'][number] }) {
  const colors = useColors();
  const styles = useStyles();
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const color = difficultyColor[question.difficulty] ?? colors.primary;
  return (
    <Card style={styles.gapMd}>
      <View style={styles.practiceTop}>
        <Text style={styles.exampleLabel}>QUESTION {index + 1}</Text>
        <Text style={[styles.difficulty, { color, backgroundColor: color + '1A' }]}>{question.difficulty}</Text>
      </View>
      <Text style={styles.exampleProblem} selectable>
        {question.question}
      </Text>
      <View style={styles.revealRow}>
        <Touchable
          accessibilityLabel={showHint ? 'Hide hint' : 'Show hint'}
          onPress={() => setShowHint((v) => !v)}
          style={[styles.revealButton, showHint && styles.revealButtonActive]}
        >
          <Ionicons name="bulb-outline" size={16} color={colors.accent} />
          <Text style={styles.revealText}>{showHint ? 'Hide hint' : 'Hint'}</Text>
        </Touchable>
        <Touchable
          accessibilityLabel={showAnswer ? 'Hide answer' : 'Show answer'}
          onPress={() => setShowAnswer((v) => !v)}
          style={[styles.revealButton, showAnswer && styles.revealButtonActive]}
        >
          <Ionicons name={showAnswer ? 'eye-off-outline' : 'eye-outline'} size={16} color={colors.primary} />
          <Text style={styles.revealText}>{showAnswer ? 'Hide answer' : 'Show answer'}</Text>
        </Touchable>
      </View>
      {showHint ? (
        <View style={styles.hintBox}>
          <Text style={styles.hintText}>{question.hint}</Text>
        </View>
      ) : null}
      {showAnswer ? (
        <View style={styles.gapSm}>
          <View style={styles.answerPill}>
            <Ionicons name="checkmark-circle" size={16} color={colors.successText} />
            <Text style={styles.answerText} selectable>
              {question.answer}
            </Text>
          </View>
          <WorkBox text={question.solution} />
        </View>
      ) : null}
    </Card>
  );
}

const useStyles = makeStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.xl },
  flex: { flex: 1 },
  gapSm: { gap: spacing.sm },
  gapMd: { gap: spacing.md },
  body: { fontSize: font.body, color: colors.text, lineHeight: 23, flexShrink: 1 },
  muted: { fontSize: font.small, color: colors.textMuted, lineHeight: 18 },
  titleBlock: { gap: spacing.xs },
  overline: { fontSize: font.tiny, fontWeight: '800', letterSpacing: 0.8 },
  unitName: { fontSize: font.small, fontWeight: '600', color: colors.textMuted },
  title: { fontSize: font.title - 2, fontWeight: '800', color: colors.text, lineHeight: 32 },
  summary: { fontSize: font.body + 1, color: colors.textMuted, lineHeight: 23 },
  reviewedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
    backgroundColor: colors.successSoft,
  },
  reviewedTagText: { fontSize: font.tiny, fontWeight: '700', color: colors.successText },
  bulletRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
  bullet: { width: 7, height: 7, borderRadius: 4, marginTop: 8 },
  formulaCard: { gap: spacing.sm, backgroundColor: colors.codeBg, borderColor: colors.primaryBorder },
  formulaRow: { paddingVertical: 2 },
  formula: { fontFamily: mono, fontSize: 15, color: colors.codeText, lineHeight: 24 },
  generateCard: { gap: spacing.md, borderColor: colors.primaryBorder },
  generateTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  sparkle: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  generateTitle: { fontSize: font.h3, fontWeight: '800', color: colors.text },
  note: { fontSize: font.small, color: colors.textMuted, textAlign: 'center', marginTop: -spacing.xs },
  error: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.dangerSoft,
    marginTop: -spacing.md,
  },
  errorText: { flex: 1, fontSize: font.small, color: colors.dangerText, lineHeight: 18 },
  overviewCard: { backgroundColor: colors.primarySoft, borderColor: colors.primaryBorder },
  inlineTitle: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  overviewLabel: { fontSize: font.body, fontWeight: '800', color: colors.primary },
  sectionHeading: { fontSize: font.h3 + 1, fontWeight: '800', color: colors.text },
  exampleLabel: { fontSize: font.tiny, fontWeight: '800', letterSpacing: 0.8, color: colors.primary },
  exampleProblem: { fontSize: font.body + 1, fontWeight: '700', color: colors.text, lineHeight: 23 },
  stepRow: { flexDirection: 'row', gap: spacing.md },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepNumberText: { color: '#fff', fontWeight: '800', fontSize: font.tiny },
  workBox: { backgroundColor: colors.codeBg, borderRadius: radius.sm, padding: spacing.md },
  work: { fontFamily: mono, fontSize: 14, color: colors.codeText, lineHeight: 22 },
  answerPill: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.successSoft,
  },
  answerText: { flex: 1, fontSize: font.body, fontWeight: '700', color: colors.successStrong, lineHeight: 21 },
  practiceIntro: { marginTop: -spacing.sm, marginBottom: spacing.md },
  practiceTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  difficulty: {
    fontSize: font.tiny,
    fontWeight: '700',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  revealRow: { flexDirection: 'row', gap: spacing.sm },
  revealButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    minHeight: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  revealButtonActive: { backgroundColor: colors.background },
  revealText: { fontSize: font.small, fontWeight: '700', color: colors.text },
  hintBox: { padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.accentSoft },
  hintText: { fontSize: font.body, color: colors.accentText, lineHeight: 21 },
  mistakesCard: { backgroundColor: colors.accentSoft, borderColor: colors.accentBorder },
  mistakeText: { flex: 1, fontSize: font.body, color: colors.accentText, lineHeight: 22 },
  vocabCard: { paddingVertical: spacing.xs },
  vocabRow: { paddingVertical: spacing.md, gap: 2 },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  vocabTerm: { fontSize: font.body, fontWeight: '700', color: colors.text },
  rewriteRow: { alignItems: 'center', gap: spacing.xs },
  disclaimer: { fontSize: font.small, color: colors.textMuted, textAlign: 'center' },
  rewriteButton: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, minHeight: 44, paddingHorizontal: spacing.md },
  rewriteText: { fontSize: font.small, fontWeight: '700', color: colors.primary },
  reviewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.success,
    backgroundColor: colors.card,
  },
  reviewButtonDone: { backgroundColor: colors.success },
  reviewText: { fontSize: font.body, fontWeight: '700', color: colors.success },
  reviewTextDone: { color: '#fff' },
  navRow: { flexDirection: 'row', gap: spacing.md, marginTop: -spacing.sm },
  navCard: {
    flex: 1,
    gap: 4,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    minHeight: 64,
  },
  navCardEnd: { alignItems: 'flex-end' },
  navLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  navLabelRowEnd: { justifyContent: 'flex-end' },
  navLabel: { fontSize: font.tiny, fontWeight: '800', color: colors.primary, letterSpacing: 0.5 },
  navTitle: { fontSize: font.small, fontWeight: '700', color: colors.text },
  textRight: { textAlign: 'right' },
}));

import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { makeStyles, useColors } from '@/lib/theme';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen } from '@/components/Screen';
import { Card, Chip, PrimaryButton, SectionHeader, Touchable, type IconName } from '@/components/ui';
import { font, radius, spacing } from '@/constants/theme';
import { LEVELS, levelInfo, type Course, type Level } from '@/data/curriculum';
import {
  DIFFICULTIES,
  MIX_SIZE,
  QUIZZES,
  QUIZ_COURSES,
  TOTAL_QUESTIONS,
  getCourseQuizzes,
  type MixDifficulty,
  type MixLevel,
} from '@/data/quizzes';
import { accuracy, useQuizResults, type QuizAttempt, type QuizBest } from '@/lib/quizStore';
import { formatDate } from '@/lib/savedStore';

const openQuiz = (id: string) => router.push({ pathname: '/quiz/[id]', params: { id } });

export default function QuizScreen() {
  const colors = useColors();
  const styles = useStyles();
  const { results, history, totals } = useQuizResults();
  const [mixLevel, setMixLevel] = useState<MixLevel>('all');
  const [mixDifficulty, setMixDifficulty] = useState<MixDifficulty>('mixed');
  const [filter, setFilter] = useState<Level | 'all'>('all');

  const levels = filter === 'all' ? LEVELS : LEVELS.filter((l) => l.id === filter);
  const recent = history.slice(0, 3);

  return (
    <Screen title="Quiz" subtitle={`${QUIZZES.length} quizzes · ${TOTAL_QUESTIONS} questions`}>
      {totals.taken ? (
        <View style={styles.statsRow}>
          <Stat icon="checkmark-done" color={colors.primary} value={String(totals.taken)} label="Quizzes taken" />
          <Stat icon="analytics" color={colors.success} value={`${accuracy(totals)}%`} label="Accuracy" />
          <Stat icon="trophy" color={colors.accent} value={String(totals.perfect)} label="Perfect scores" />
        </View>
      ) : (
        <Card style={styles.intro}>
          <Text style={styles.introTitle}>Test what you’ve learned</Text>
          <Text style={styles.introText}>
            Every course has three short quizzes: Easy, Medium and Hard. At the end you’ll see every correct answer with a
            clear explanation.
          </Text>
        </Card>
      )}

      {/* Quick practice: random questions */}
      <Card style={styles.quick}>
        <View style={styles.quickTop}>
          <View style={styles.quickIcon}>
            <Ionicons name="shuffle" size={22} color={colors.primary} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.quickTitle}>Quick practice</Text>
            <Text style={styles.muted}>{MIX_SIZE} random questions from different courses</Text>
          </View>
        </View>
        <Text style={styles.pickLabel}>DIFFICULTY</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          <Chip label="Mixed" active={mixDifficulty === 'mixed'} onPress={() => setMixDifficulty('mixed')} />
          {DIFFICULTIES.map((d) => (
            <Chip key={d.id} label={d.label} active={mixDifficulty === d.id} onPress={() => setMixDifficulty(d.id)} />
          ))}
        </ScrollView>
        <Text style={styles.pickLabel}>LEVEL</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          <Chip label="All levels" active={mixLevel === 'all'} onPress={() => setMixLevel('all')} />
          {LEVELS.map((l) => (
            <Chip key={l.id} label={l.label} active={mixLevel === l.id} onPress={() => setMixLevel(l.id)} />
          ))}
        </ScrollView>
        <PrimaryButton label="Start quick practice" icon="play" onPress={() => openQuiz(`mix--${mixLevel}--${mixDifficulty}`)} />
      </Card>

      {/* Recent results */}
      {recent.length ? (
        <View>
          <SectionHeader title="Recent results" />
          <Card style={styles.group}>
            {recent.map((a, i) => (
              <RecentRow key={`${a.at}-${i}`} attempt={a} divider={i > 0} />
            ))}
          </Card>
        </View>
      ) : null}

      {/* Course quizzes */}
      <View>
        <SectionHeader title="Quizzes by course" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll} contentContainerStyle={styles.chipsPadded}>
          <Chip label="All levels" active={filter === 'all'} onPress={() => setFilter('all')} />
          {LEVELS.map((l) => (
            <Chip key={l.id} label={l.label} active={filter === l.id} onPress={() => setFilter(l.id)} />
          ))}
        </ScrollView>
      </View>

      {levels.map((level) => (
        <View key={level.id}>
          <View style={styles.levelHeader}>
            <View style={[styles.levelBar, { backgroundColor: level.color }]} />
            <Text style={styles.levelTitle}>{level.label}</Text>
            <Text style={styles.levelGrades}>{level.grades}</Text>
          </View>
          <View style={styles.list}>
            {QUIZ_COURSES.filter((c) => c.level === level.id).map((course) => (
              <CourseQuizCard key={course.id} course={course} results={results} />
            ))}
          </View>
        </View>
      ))}
    </Screen>
  );
}

function Stat({ icon, color, value, label }: { icon: IconName; color: string; value: string; label: string }) {
  const styles = useStyles();
  return (
    <Card style={styles.stat}>
      <Ionicons name={icon} size={20} color={color} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Card>
  );
}

function RecentRow({ attempt, divider }: { attempt: QuizAttempt; divider: boolean }) {
  const colors = useColors();
  const styles = useStyles();
  const pct = attempt.score / attempt.total;
  const color = pct >= 0.8 ? colors.success : pct >= 0.5 ? colors.accent : colors.danger;
  // Missed-question rounds can't be reopened on their own, so those rows open the full quiz.
  const quizId = attempt.quizId.replace(/--missed$/, '');
  return (
    <Touchable
      accessibilityLabel={`${attempt.title}, ${attempt.score} out of ${attempt.total}. Take again`}
      onPress={() => openQuiz(quizId)}
      style={[styles.recentRow, divider && styles.divider]}
    >
      <View style={styles.flex}>
        <Text style={styles.recentTitle} numberOfLines={1}>
          {attempt.title}
        </Text>
        <Text style={styles.muted}>{formatDate(attempt.at)}</Text>
      </View>
      <View style={[styles.scorePill, { backgroundColor: color + '1F' }]}>
        <Text style={[styles.scorePillText, { color }]}>
          {attempt.score}/{attempt.total}
        </Text>
      </View>
      <Ionicons name="refresh" size={18} color={colors.textMuted} />
    </Touchable>
  );
}

function CourseQuizCard({ course, results }: { course: Course; results: Record<string, QuizBest> }) {
  const colors = useColors();
  const styles = useStyles();
  const quizzes = getCourseQuizzes(course.id);
  const questionCount = quizzes.reduce((n, q) => n + q.questions.length, 0);
  return (
    <Card style={styles.courseCard}>
      <View style={styles.courseTop}>
        <View style={[styles.courseIcon, { backgroundColor: course.color + '1A' }]}>
          <Ionicons name={course.icon as IconName} size={22} color={course.color} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <Text style={styles.muted}>
            {levelInfo(course.level).label} · {quizzes.length} quizzes · {questionCount} questions
          </Text>
        </View>
      </View>
      <View style={styles.diffRow}>
        {quizzes.map((quiz) => {
          const d = DIFFICULTIES.find((x) => x.id === quiz.difficulty)!;
          const best = results[quiz.id];
          const perfect = best && best.best === best.total;
          return (
            <Touchable
              key={quiz.id}
              accessibilityLabel={`${course.title} ${d.label} quiz${best ? `, best score ${best.best} out of ${best.total}` : ''}`}
              onPress={() => openQuiz(quiz.id)}
              style={[styles.diffButton, { backgroundColor: (colors.dark ? d.color + '2E' : d.soft) }]}
            >
              <Text style={[styles.diffLabel, { color: colors.dark ? d.bright : d.color }]}>{d.label}</Text>
              <View style={styles.diffScore}>
                {perfect ? <Ionicons name="star" size={12} color={colors.dark ? d.bright : d.color} /> : null}
                <Text style={[styles.diffScoreText, { color: colors.dark ? d.bright : d.color }]}>
                  {best ? `Best ${best.best}/${best.total}` : `${quiz.questions.length} Qs`}
                </Text>
              </View>
            </Touchable>
          );
        })}
      </View>
    </Card>
  );
}

const useStyles = makeStyles((colors) => ({
  flex: { flex: 1 },
  muted: { fontSize: font.small, color: colors.textMuted },
  statsRow: { flexDirection: 'row', gap: spacing.md },
  stat: { flex: 1, alignItems: 'center', gap: 2, paddingVertical: spacing.md, paddingHorizontal: spacing.sm },
  statValue: { fontSize: font.h2, fontWeight: '800', color: colors.text, marginTop: spacing.xs },
  statLabel: { fontSize: font.tiny, color: colors.textMuted, fontWeight: '600', textAlign: 'center' },
  intro: { backgroundColor: colors.primary, borderColor: colors.primary, gap: spacing.sm },
  introTitle: { color: '#fff', fontSize: font.h2, fontWeight: '800' },
  introText: { color: '#E0E7FF', fontSize: font.body, lineHeight: 21 },
  quick: { gap: spacing.sm },
  quickTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.xs },
  quickIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickTitle: { fontSize: font.h3, fontWeight: '800', color: colors.text },
  pickLabel: { fontSize: font.tiny, fontWeight: '800', letterSpacing: 0.8, color: colors.textMuted, marginTop: spacing.xs },
  chips: { gap: spacing.sm },
  chipsScroll: { marginHorizontal: -spacing.lg },
  chipsPadded: { gap: spacing.sm, paddingHorizontal: spacing.lg },
  group: { paddingVertical: 0, paddingHorizontal: spacing.md },
  recentRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 60, paddingVertical: spacing.sm },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  recentTitle: { fontSize: font.body, fontWeight: '700', color: colors.text },
  scorePill: { paddingHorizontal: spacing.sm + 2, paddingVertical: 4, borderRadius: radius.pill },
  scorePillText: { fontSize: font.small, fontWeight: '800' },
  levelHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  levelBar: { width: 4, height: 20, borderRadius: 2 },
  levelTitle: { fontSize: font.h2, fontWeight: '800', color: colors.text },
  levelGrades: { fontSize: font.small, color: colors.textMuted, marginTop: 3 },
  list: { gap: spacing.sm },
  courseCard: { gap: spacing.md },
  courseTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  courseIcon: { width: 44, height: 44, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  courseTitle: { fontSize: font.h3, fontWeight: '700', color: colors.text },
  diffRow: { flexDirection: 'row', gap: spacing.sm },
  diffButton: { flex: 1, minHeight: 56, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.sm },
  diffLabel: { fontSize: font.body, fontWeight: '800' },
  diffScore: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
  diffScoreText: { fontSize: font.tiny, fontWeight: '700' },
}));

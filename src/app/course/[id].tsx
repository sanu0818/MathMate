import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { makeStyles, useColors } from '@/lib/theme';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, EmptyState, PrimaryButton, ProgressBar, Touchable, type IconName } from '@/components/ui';
import { font, radius, spacing } from '@/constants/theme';
import { getCourse, getCourseLessons, levelInfo } from '@/data/curriculum';
import { DIFFICULTIES, getCourseQuizzes } from '@/data/quizzes';
import { useQuizResults } from '@/lib/quizStore';
import { useLearn } from '@/lib/learnStore';

export default function CourseScreen() {
  const colors = useColors();
  const styles = useStyles();
  const { id } = useLocalSearchParams<{ id: string }>();
  const course = getCourse(id);
  const { reviewed } = useLearn();
  const { results } = useQuizResults();

  if (!course) {
    return (
      <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: 'Course' }} />
        <View style={styles.content}>
          <EmptyState icon="alert-circle-outline" title="Course not found" text="This course doesn’t exist any more." />
        </View>
      </SafeAreaView>
    );
  }

  const lessons = getCourseLessons(course.id);
  const done = lessons.filter((l) => reviewed[l.id]).length;
  const nextLesson = lessons.find((l) => !reviewed[l.id]) ?? lessons[0];
  const level = levelInfo(course.level);
  const openLesson = (lessonId: string) => router.push({ pathname: '/lesson/[id]', params: { id: lessonId } });

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: course.title }} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Course header */}
        <Card style={styles.hero}>
          <View style={styles.heroTop}>
            <View style={[styles.heroIcon, { backgroundColor: course.color + '1A' }]}>
              <Ionicons name={course.icon as IconName} size={28} color={course.color} />
            </View>
            <View style={styles.flex}>
              <Text style={[styles.levelTag, { color: level.color }]}>
                {level.label.toUpperCase()} · {level.grades.toUpperCase()}
              </Text>
              <Text style={styles.title}>{course.title}</Text>
            </View>
          </View>
          <Text style={styles.description}>{course.description}</Text>
          <View style={styles.statsRow}>
            <Stat icon="layers-outline" label={`${course.units.length} units`} />
            <Stat icon="book-outline" label={`${course.lessonCount} lessons`} />
            <Stat icon="checkmark-circle-outline" label={`${done} reviewed`} />
          </View>
          <ProgressBar value={done / course.lessonCount} color={course.color} />
          <PrimaryButton
            label={done === 0 ? 'Start course' : done === course.lessonCount ? 'Review again' : 'Continue course'}
            icon="play"
            onPress={() => openLesson(nextLesson.id)}
          />
        </Card>

        {/* Quizzes for this course */}
        {getCourseQuizzes(course.id).length ? (
          <Card style={styles.quizCard}>
            <View style={styles.quizHead}>
              <Ionicons name="help-circle-outline" size={20} color={colors.primary} />
              <Text style={styles.quizTitle}>Test yourself</Text>
            </View>
            <View style={styles.quizRow}>
              {getCourseQuizzes(course.id).map((quiz) => {
                const d = DIFFICULTIES.find((x) => x.id === quiz.difficulty)!;
                const best = results[quiz.id];
                return (
                  <Touchable
                    key={quiz.id}
                    accessibilityLabel={`${d.label} quiz`}
                    onPress={() => router.push({ pathname: '/quiz/[id]', params: { id: quiz.id } })}
                    style={[styles.quizButton, { backgroundColor: (colors.dark ? d.color + '2E' : d.soft) }]}
                  >
                    <Text style={[styles.quizLabel, { color: colors.dark ? d.bright : d.color }]}>{d.label}</Text>
                    <Text style={[styles.quizScore, { color: colors.dark ? d.bright : d.color }]}>
                      {best ? `Best ${best.best}/${best.total}` : `${quiz.questions.length} Qs`}
                    </Text>
                  </Touchable>
                );
              })}
            </View>
          </Card>
        ) : null}

        {/* Units and lessons */}
        {course.units.map((unit, u) => {
          const unitDone = unit.lessons.filter((l) => reviewed[l.id]).length;
          return (
            <View key={unit.title}>
              <View style={styles.unitHeader}>
                <View style={styles.flex}>
                  <Text style={styles.unitOverline}>UNIT {u + 1}</Text>
                  <Text style={styles.unitTitle}>{unit.title}</Text>
                </View>
                <Text style={styles.unitCount}>
                  {unitDone}/{unit.lessons.length}
                </Text>
              </View>
              <Card style={styles.lessonGroup}>
                {unit.lessons.map((lesson, i) => {
                  const isDone = !!reviewed[lesson.id];
                  return (
                    <Touchable
                      key={lesson.id}
                      accessibilityLabel={`${lesson.title}${isDone ? ', reviewed' : ''}`}
                      onPress={() => openLesson(lesson.id)}
                      style={[styles.lessonRow, i > 0 && styles.divider]}
                    >
                      <View style={[styles.lessonBadge, isDone && { backgroundColor: colors.success }]}>
                        {isDone ? (
                          <Ionicons name="checkmark" size={16} color="#fff" />
                        ) : (
                          <Text style={styles.lessonNumber}>{i + 1}</Text>
                        )}
                      </View>
                      <View style={styles.flex}>
                        <Text style={styles.lessonTitle}>{lesson.title}</Text>
                        <Text style={styles.lessonSummary} numberOfLines={2}>
                          {lesson.summary}
                        </Text>
                      </View>
                      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                    </Touchable>
                  );
                })}
              </Card>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

function Stat({ icon, label }: { icon: IconName; label: string }) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <View style={styles.stat}>
      <Ionicons name={icon} size={14} color={colors.textMuted} />
      <Text style={styles.statText}>{label}</Text>
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.xl },
  flex: { flex: 1 },
  hero: { gap: spacing.md },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  heroIcon: { width: 56, height: 56, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
  levelTag: { fontSize: font.tiny, fontWeight: '800', letterSpacing: 0.6 },
  title: { fontSize: font.title - 4, fontWeight: '800', color: colors.text, marginTop: 2 },
  description: { fontSize: font.body, color: colors.textMuted, lineHeight: 21 },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statText: { fontSize: font.small, fontWeight: '600', color: colors.textMuted },
  quizCard: { gap: spacing.md },
  quizHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  quizTitle: { fontSize: font.h3, fontWeight: '800', color: colors.text },
  quizRow: { flexDirection: 'row', gap: spacing.sm },
  quizButton: { flex: 1, minHeight: 56, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  quizLabel: { fontSize: font.body, fontWeight: '800' },
  quizScore: { fontSize: font.tiny, fontWeight: '700', marginTop: 2 },
  unitHeader: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: spacing.sm, gap: spacing.md },
  unitOverline: { fontSize: font.tiny, fontWeight: '800', letterSpacing: 0.8, color: colors.primary },
  unitTitle: { fontSize: font.h3 + 1, fontWeight: '800', color: colors.text, marginTop: 2 },
  unitCount: { fontSize: font.small, fontWeight: '700', color: colors.textMuted },
  lessonGroup: { paddingVertical: 0, paddingHorizontal: spacing.md },
  lessonRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md, minHeight: 60 },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  lessonBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonNumber: { fontSize: font.small, fontWeight: '800', color: colors.primary },
  lessonTitle: { fontSize: font.body, fontWeight: '700', color: colors.text },
  lessonSummary: { fontSize: font.small, color: colors.textMuted, lineHeight: 18, marginTop: 2 },
}));

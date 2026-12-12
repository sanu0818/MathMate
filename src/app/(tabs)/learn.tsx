import { useMemo, useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { makeStyles, useColors } from '@/lib/theme';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen } from '@/components/Screen';
import { Card, Chip, EmptyState, ProgressBar, SectionHeader, Touchable, type IconName } from '@/components/ui';
import { font, radius, spacing } from '@/constants/theme';
import {
  COURSES,
  LEVELS,
  TOTAL_LESSONS,
  getCourse,
  getCourseLessons,
  getLesson,
  levelInfo,
  searchLessons,
  type Course,
  type Level,
} from '@/data/curriculum';
import { useLearn } from '@/lib/learnStore';
import { itemTopics, useSavedItems } from '@/lib/savedStore';

type Filter = Level | 'all';

export default function LearnScreen() {
  const colors = useColors();
  const styles = useStyles();
  const { reviewed, recent } = useLearn();
  const { items: savedItems } = useSavedItems();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const reviewedCount = Object.keys(reviewed).length;
  const results = useMemo(() => searchLessons(query), [query]);
  const continueLesson = recent.map(getLesson).find(Boolean);
  const savedTopics = useMemo(
    () => [...new Set(savedItems.flatMap(itemTopics))].slice(0, 12),
    [savedItems]
  );

  const levels = filter === 'all' ? LEVELS : LEVELS.filter((l) => l.id === filter);

  return (
    <Screen title="Learn" subtitle={`${COURSES.length} courses · ${TOTAL_LESSONS} lessons`}>
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search topics, e.g. fractions, derivatives"
          placeholderTextColor={colors.textMuted}
          style={styles.searchInput}
          autoCorrect={false}
          returnKeyType="search"
          accessibilityLabel="Search lessons"
        />
        {query ? (
          <Touchable accessibilityLabel="Clear search" onPress={() => setQuery('')} style={styles.clearButton}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </Touchable>
        ) : null}
      </View>

      {query.trim() ? (
        results.length === 0 ? (
          <EmptyState icon="search" title="No lessons found" text="Try a different word, like “angles”, “percent” or “integral”." />
        ) : (
          <View style={styles.list}>
            <Text style={styles.muted}>
              {results.length} {results.length === 1 ? 'lesson' : 'lessons'}
            </Text>
            {results.map(({ lesson, course }) => (
              <Touchable
                key={lesson.id}
                accessibilityLabel={`${lesson.title}, ${course.title}`}
                onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })}
              >
                <Card style={styles.resultRow}>
                  <View style={[styles.dot, { backgroundColor: course.color }]} />
                  <View style={styles.flex}>
                    <Text style={styles.resultTitle}>{lesson.title}</Text>
                    <Text style={styles.muted} numberOfLines={1}>
                      {course.title} · {levelInfo(course.level).label}
                    </Text>
                  </View>
                  {reviewed[lesson.id] ? <Ionicons name="checkmark-circle" size={18} color={colors.success} /> : null}
                  <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                </Card>
              </Touchable>
            ))}
          </View>
        )
      ) : (
        <>
          {/* Continue where you left off */}
          {continueLesson ? (
            <Touchable
              accessibilityLabel={`Continue ${continueLesson.title}`}
              onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: continueLesson.id } })}
            >
              <Card style={styles.continueCard}>
                <View style={styles.flex}>
                  <Text style={styles.continueOverline}>CONTINUE LEARNING</Text>
                  <Text style={styles.continueTitle} numberOfLines={2}>
                    {continueLesson.title}
                  </Text>
                  <Text style={styles.continueMeta} numberOfLines={1}>
                    {getCourse(continueLesson.courseId)?.title} · {continueLesson.unitTitle}
                  </Text>
                </View>
                <View style={styles.playButton}>
                  <Ionicons name="play" size={20} color={colors.primary} />
                </View>
              </Card>
            </Touchable>
          ) : null}

          {reviewedCount > 0 ? (
            <Card style={styles.overall}>
              <View style={styles.overallTop}>
                <Text style={styles.overallLabel}>Your progress</Text>
                <Text style={styles.muted}>
                  {reviewedCount} of {TOTAL_LESSONS} lessons reviewed
                </Text>
              </View>
              <ProgressBar value={reviewedCount / TOTAL_LESSONS} />
            </Card>
          ) : null}

          {/* Level filter */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll} contentContainerStyle={styles.chips}>
            <Chip label="All levels" active={filter === 'all'} onPress={() => setFilter('all')} />
            {LEVELS.map((l) => (
              <Chip key={l.id} label={l.label} active={filter === l.id} onPress={() => setFilter(l.id)} />
            ))}
          </ScrollView>

          {levels.map((level) => (
            <View key={level.id}>
              <View style={styles.levelHeader}>
                <View style={[styles.levelBar, { backgroundColor: level.color }]} />
                <Text style={styles.levelTitle}>{level.label}</Text>
                <Text style={styles.levelGrades}>{level.grades}</Text>
              </View>
              <View style={styles.list}>
                {COURSES.filter((c) => c.level === level.id).map((course) => (
                  <CourseCard key={course.id} course={course} reviewed={reviewed} />
                ))}
              </View>
            </View>
          ))}

          {/* Topics from saved problems */}
          {savedTopics.length ? (
            <View>
              <SectionHeader title="From your saved problems" />
              <View style={styles.topicWrap}>
                {savedTopics.map((t) => (
                  <Chip key={t} label={t} onPress={() => setQuery(t)} />
                ))}
              </View>
              <Text style={[styles.muted, styles.topicHint]}>Tap a topic to find lessons about it.</Text>
            </View>
          ) : null}
        </>
      )}
    </Screen>
  );
}

function CourseCard({ course, reviewed }: { course: Course; reviewed: Record<string, number> }) {
  const colors = useColors();
  const styles = useStyles();
  const done = getCourseLessons(course.id).filter((l) => reviewed[l.id]).length;
  return (
    <Touchable
      accessibilityLabel={`${course.title} course`}
      onPress={() => router.push({ pathname: '/course/[id]', params: { id: course.id } })}
    >
      <Card style={styles.courseCard}>
        <View style={[styles.courseIcon, { backgroundColor: course.color + '1A' }]}>
          <Ionicons name={course.icon as IconName} size={24} color={course.color} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <Text style={styles.courseDescription} numberOfLines={2}>
            {course.description}
          </Text>
          <Text style={styles.courseMeta}>
            {course.units.length} units · {course.lessonCount} lessons
            {done ? ` · ${done} reviewed` : ''}
          </Text>
          {done ? (
            <View style={styles.courseProgress}>
              <ProgressBar value={done / course.lessonCount} color={course.color} height={6} />
            </View>
          ) : null}
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </Card>
    </Touchable>
  );
}

const useStyles = makeStyles((colors) => ({
  flex: { flex: 1 },
  muted: { fontSize: font.small, color: colors.textMuted },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 48,
    paddingLeft: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, fontSize: font.body, color: colors.text, paddingVertical: spacing.md },
  clearButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  list: { gap: spacing.sm },
  resultRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  dot: { width: 10, height: 10, borderRadius: 5 },
  resultTitle: { fontSize: font.body, fontWeight: '700', color: colors.text },
  continueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  continueOverline: { fontSize: font.tiny, fontWeight: '800', letterSpacing: 0.8, color: '#C7D2FE' },
  continueTitle: { fontSize: font.h3, fontWeight: '800', color: '#fff', marginTop: 2 },
  continueMeta: { fontSize: font.small, color: '#E0E7FF', marginTop: 2 },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  overall: { gap: spacing.sm },
  overallTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: spacing.xs },
  overallLabel: { fontSize: font.body, fontWeight: '700', color: colors.text },
  chipsScroll: { marginHorizontal: -spacing.lg, marginVertical: -spacing.sm },
  chips: { gap: spacing.sm, paddingHorizontal: spacing.lg },
  levelHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  levelBar: { width: 4, height: 20, borderRadius: 2 },
  levelTitle: { fontSize: font.h2, fontWeight: '800', color: colors.text },
  levelGrades: { fontSize: font.small, color: colors.textMuted, marginTop: 3 },
  courseCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  courseIcon: { width: 48, height: 48, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  courseTitle: { fontSize: font.h3, fontWeight: '700', color: colors.text },
  courseDescription: { fontSize: font.small, color: colors.textMuted, lineHeight: 18, marginTop: 2 },
  courseMeta: { fontSize: font.tiny, fontWeight: '700', color: colors.textMuted, marginTop: spacing.xs },
  courseProgress: { marginTop: spacing.sm },
  topicWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  topicHint: { marginTop: spacing.sm },
}));

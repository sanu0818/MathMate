import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { makeStyles, useColors } from '@/lib/theme';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, EmptyState, PrimaryButton, ProgressBar, SecondaryButton, Touchable } from '@/components/ui';
import { font, radius, spacing } from '@/constants/theme';
import { LEVELS, getCourse } from '@/data/curriculum';
import {
  DIFFICULTIES,
  buildSession,
  difficultyInfo,
  getQuiz,
  mixTitle,
  pickMixedQuestions,
  quizTitle,
  type MixDifficulty,
  type MixLevel,
  type Question,
  type SessionQuestion,
} from '@/data/quizzes';
import { recordAttempt, useQuizResults } from '@/lib/quizStore';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

type Source =
  | { kind: 'quiz'; quizId: string; title: string; questions: Question[]; courseId: string }
  | { kind: 'mix'; quizId: string; title: string; level: MixLevel; difficulty: MixDifficulty };

/** Works out what to ask from the route id: a course quiz id, or "mix--<level>--<difficulty>". */
function resolveSource(id: string): Source | null {
  const quiz = getQuiz(id);
  if (quiz) return { kind: 'quiz', quizId: quiz.id, title: quizTitle(quiz), questions: quiz.questions, courseId: quiz.courseId };
  const [prefix, level, difficulty] = id.split('--');
  const levelOk = level === 'all' || LEVELS.some((l) => l.id === level);
  const diffOk = difficulty === 'mixed' || DIFFICULTIES.some((d) => d.id === difficulty);
  if (prefix === 'mix' && levelOk && diffOk) {
    const l = level as MixLevel;
    const d = difficulty as MixDifficulty;
    return { kind: 'mix', quizId: id, title: mixTitle(l, d), level: l, difficulty: d };
  }
  return null;
}

type Round = { questions: SessionQuestion[]; missedRound: boolean };

export default function QuizPlayScreen() {
  const colors = useColors();
  const styles = useStyles();
  const { id } = useLocalSearchParams<{ id: string }>();
  const source = useMemo(() => resolveSource(String(id ?? '')), [id]);
  const { results } = useQuizResults();
  const scrollRef = useRef<ScrollView>(null);

  const [round, setRound] = useState<Round | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [finished, setFinished] = useState(false);

  const start = useCallback((questions: SessionQuestion[], missedRound = false) => {
    setRound({ questions, missedRound });
    setAnswers(questions.map(() => null));
    setIndex(0);
    setFinished(false);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, []);

  /** A fresh set: course quizzes reshuffle their answers; quick practice draws new questions. */
  const startFresh = useCallback(() => {
    if (!source) return;
    if (source.kind === 'quiz') start(buildSession(source.questions));
    else start(buildSession(pickMixedQuestions(source.level, source.difficulty)));
  }, [source, start]);

  // Shuffling is random, so it happens after the first render (keeps web server rendering consistent).
  useEffect(() => {
    startFresh();
  }, [startFresh]);

  if (!source) {
    return (
      <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: 'Quiz' }} />
        <View style={styles.content}>
          <EmptyState icon="alert-circle-outline" title="Quiz not found" text="This quiz doesn’t exist any more." />
        </View>
      </SafeAreaView>
    );
  }

  const headerTitle = source.kind === 'quiz' ? getCourse(source.courseId)?.title ?? 'Quiz' : 'Quick practice';

  if (!round) {
    return (
      <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: headerTitle }} />
        <View style={[styles.content, styles.center]}>
          <ActivityIndicator color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  const questions = round.questions;
  const total = questions.length;
  const score = questions.reduce((n, q, i) => n + (answers[i] === q.correctIndex ? 1 : 0), 0);

  function choose(option: number) {
    setAnswers((prev) => prev.map((a, i) => (i === index ? option : a)));
  }

  function goTo(next: number) {
    setIndex(next);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }

  function finish() {
    if (!source || !round) return;
    setFinished(true);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
    recordAttempt(
      {
        quizId: round.missedRound ? `${source.quizId}--missed` : source.quizId,
        title: round.missedRound ? `${source.title} · Missed questions` : source.title,
        score,
        total,
      },
      source.kind === 'quiz' && !round.missedRound ? source.quizId : undefined
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: headerTitle }} />
      <ScrollView ref={scrollRef} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {finished ? (
          <Results
            source={source}
            round={round}
            answers={answers}
            score={score}
            best={source.kind === 'quiz' ? results[source.quizId]?.best : undefined}
            onRetryMissed={() =>
              start(
                buildSession(questions.filter((q, i) => answers[i] !== q.correctIndex).map((q) => q.question)),
                true
              )
            }
            onRestart={startFresh}
          />
        ) : (
          <QuestionView
            source={source}
            item={questions[index]}
            index={index}
            total={total}
            selected={answers[index]}
            missedRound={round.missedRound}
            onChoose={choose}
            onBack={index > 0 ? () => goTo(index - 1) : undefined}
            onNext={index < total - 1 ? () => goTo(index + 1) : finish}
            isLast={index === total - 1}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ---------- while answering ----------

function QuestionView({
  source,
  item,
  index,
  total,
  selected,
  missedRound,
  onChoose,
  onBack,
  onNext,
  isLast,
}: {
  source: Source;
  item: SessionQuestion;
  index: number;
  total: number;
  selected: number | null;
  missedRound: boolean;
  onChoose: (option: number) => void;
  onBack?: () => void;
  onNext: () => void;
  isLast: boolean;
}) {
  const colors = useColors();
  const styles = useStyles();
  const d = difficultyInfo(item.question.difficulty);
  const course = getCourse(item.question.courseId);
  return (
    <>
      <View style={styles.topBar}>
        <Text style={styles.overline}>
          {missedRound ? 'MISSED QUESTIONS · ' : ''}QUESTION {index + 1} OF {total}
        </Text>
        <View style={[styles.diffTag, { backgroundColor: (colors.dark ? d.color + '2E' : d.soft) }]}>
          <Text style={[styles.diffTagText, { color: colors.dark ? d.bright : d.color }]}>{d.label}</Text>
        </View>
      </View>
      <ProgressBar value={(index + (selected === null ? 0 : 1)) / total} />

      <Card style={styles.questionCard}>
        {source.kind === 'mix' && course ? (
          <Text style={[styles.courseTag, { color: course.color }]}>{course.title.toUpperCase()}</Text>
        ) : null}
        <Text style={styles.prompt} accessibilityRole="header">
          {item.question.prompt}
        </Text>
      </Card>

      <View style={styles.options} accessibilityRole="radiogroup">
        {item.options.map((option, i) => {
          const active = selected === i;
          return (
            <Touchable
              key={`${item.question.id}-${i}`}
              accessibilityLabel={`Option ${LETTERS[i]}: ${option}${active ? ', selected' : ''}`}
              onPress={() => onChoose(i)}
              style={[styles.option, active && styles.optionActive]}
            >
              <View style={[styles.letter, active && styles.letterActive]}>
                <Text style={[styles.letterText, active && styles.letterTextActive]}>{LETTERS[i]}</Text>
              </View>
              <Text style={[styles.optionText, active && styles.optionTextActive]}>{option}</Text>
            </Touchable>
          );
        })}
      </View>

      <Text style={styles.hint}>
        {selected === null ? 'Choose an answer to continue.' : 'You can change your answer until you finish the quiz.'}
      </Text>

      <View style={styles.navRow}>
        {onBack ? (
          <View style={styles.navBack}>
            <SecondaryButton label="Back" icon="arrow-back" onPress={onBack} />
          </View>
        ) : null}
        <View style={styles.flex}>
          <PrimaryButton
            label={isLast ? 'Finish quiz' : 'Next question'}
            icon={isLast ? 'flag' : 'arrow-forward'}
            disabled={selected === null}
            onPress={onNext}
          />
        </View>
      </View>
    </>
  );
}

// ---------- results ----------

function resultMessage(pct: number) {
  if (pct === 1) return { title: 'Perfect score! 🎉', text: 'You got every question right.' };
  if (pct >= 0.8) return { title: 'Great job! 💪', text: 'You really know this. Check the explanations for anything you missed.' };
  if (pct >= 0.6) return { title: 'Good effort 👍', text: 'You’re getting there. Read the explanations below, then try the missed questions again.' };
  return { title: 'Keep practicing 📚', text: 'Go through the explanations below carefully. Reviewing the course lessons can help too.' };
}

function Results({
  source,
  round,
  answers,
  score,
  best,
  onRetryMissed,
  onRestart,
}: {
  source: Source;
  round: Round;
  answers: (number | null)[];
  score: number;
  best?: number;
  onRetryMissed: () => void;
  onRestart: () => void;
}) {
  const colors = useColors();
  const styles = useStyles();
  const total = round.questions.length;
  const pct = total ? score / total : 0;
  const missed = total - score;
  const message = resultMessage(pct);
  const color = pct >= 0.8 ? colors.success : pct >= 0.5 ? colors.accent : colors.danger;

  // After a strong result on a course quiz, suggest the next difficulty up.
  let nextQuizId: string | undefined;
  let nextLabel: string | undefined;
  if (source.kind === 'quiz' && !round.missedRound && pct >= 0.8) {
    const order = DIFFICULTIES.map((d) => d.id);
    const current = getQuiz(source.quizId)!;
    const nextDiff = order[order.indexOf(current.difficulty) + 1];
    if (nextDiff) {
      nextQuizId = `${current.courseId}--${nextDiff}`;
      nextLabel = `Try the ${difficultyInfo(nextDiff).label} quiz`;
    }
  }

  return (
    <>
      <Card style={styles.scoreCard}>
        <Text style={styles.overline}>{round.missedRound ? 'MISSED QUESTIONS' : 'YOUR SCORE'}</Text>
        <View style={[styles.scoreCircle, { borderColor: color }]}>
          <Text style={[styles.scoreBig, { color }]}>
            {score}/{total}
          </Text>
          <Text style={styles.scorePct}>{Math.round(pct * 100)}%</Text>
        </View>
        <Text style={styles.scoreTitle}>{message.title}</Text>
        <Text style={styles.scoreText}>{message.text}</Text>
        <Text style={styles.scoreMeta}>{source.title}</Text>
        {best !== undefined && !round.missedRound ? (
          <Text style={styles.scoreMeta}>
            Your best on this quiz: {best}/{total}
          </Text>
        ) : null}
      </Card>

      <View style={styles.actions}>
        {missed > 0 ? (
          <PrimaryButton label={`Retry ${missed} missed ${missed === 1 ? 'question' : 'questions'}`} icon="refresh" onPress={onRetryMissed} />
        ) : nextQuizId && nextLabel ? (
          <PrimaryButton
            label={nextLabel}
            icon="trending-up"
            onPress={() => router.replace({ pathname: '/quiz/[id]', params: { id: nextQuizId } })}
          />
        ) : null}
        <SecondaryButton
          label={source.kind === 'mix' ? 'New set of questions' : 'Retake the whole quiz'}
          icon={source.kind === 'mix' ? 'shuffle' : 'reload'}
          onPress={onRestart}
        />
      </View>

      <Text style={styles.sectionTitle}>Answers & explanations</Text>
      {round.questions.map((item, i) => (
        <ReviewCard key={item.question.id} item={item} number={i + 1} chosen={answers[i]} showCourse={source.kind === 'mix'} />
      ))}

      <View style={styles.actions}>
        {source.kind === 'quiz' ? (
          <SecondaryButton
            label="Review the course lessons"
            icon="book-outline"
            onPress={() => router.push({ pathname: '/course/[id]', params: { id: source.courseId } })}
          />
        ) : null}
        <SecondaryButton label="Back to quizzes" icon="grid-outline" onPress={() => router.navigate('/quiz')} />
      </View>
    </>
  );
}

function ReviewCard({
  item,
  number,
  chosen,
  showCourse,
}: {
  item: SessionQuestion;
  number: number;
  chosen: number | null;
  showCourse: boolean;
}) {
  const colors = useColors();
  const styles = useStyles();
  const correct = chosen === item.correctIndex;
  const course = getCourse(item.question.courseId);
  return (
    <Card style={styles.reviewCard}>
      <View style={styles.reviewTop}>
        <View style={[styles.reviewBadge, { backgroundColor: correct ? colors.success : colors.danger }]}>
          <Ionicons name={correct ? 'checkmark' : 'close'} size={16} color="#fff" />
        </View>
        <Text style={styles.reviewNumber}>
          Question {number} · {correct ? 'Correct' : 'Incorrect'}
        </Text>
      </View>
      {showCourse && course ? <Text style={[styles.courseTag, { color: course.color }]}>{course.title.toUpperCase()}</Text> : null}
      <Text style={styles.reviewPrompt}>{item.question.prompt}</Text>

      <View style={styles.reviewOptions}>
        {item.options.map((option, i) => {
          const isAnswer = i === item.correctIndex;
          const isWrongPick = i === chosen && !isAnswer;
          return (
            <View
              key={i}
              style={[styles.reviewOption, isAnswer && styles.reviewOptionRight, isWrongPick && styles.reviewOptionWrong]}
            >
              <Text style={[styles.reviewLetter, isAnswer && styles.rightText, isWrongPick && styles.wrongText]}>{LETTERS[i]}</Text>
              <Text style={[styles.reviewOptionText, isAnswer && styles.rightText, isWrongPick && styles.wrongText]}>{option}</Text>
              {isAnswer ? (
                <Text style={[styles.reviewNote, styles.rightText]}>{i === chosen ? 'Your answer ✓' : 'Correct answer'}</Text>
              ) : isWrongPick ? (
                <Text style={[styles.reviewNote, styles.wrongText]}>Your answer</Text>
              ) : null}
            </View>
          );
        })}
      </View>

      <View style={styles.explanation}>
        <View style={styles.explanationHead}>
          <Ionicons name="bulb-outline" size={16} color={colors.primary} />
          <Text style={styles.explanationTitle}>Explanation</Text>
        </View>
        <Text style={styles.explanationText}>{item.question.explanation}</Text>
      </View>
    </Card>
  );
}

const useStyles = makeStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  flex: { flex: 1 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  overline: { fontSize: font.tiny, fontWeight: '800', letterSpacing: 0.8, color: colors.primary },
  diffTag: { paddingHorizontal: spacing.sm + 2, paddingVertical: 3, borderRadius: radius.pill },
  diffTagText: { fontSize: font.tiny, fontWeight: '800' },
  questionCard: { gap: spacing.sm, paddingVertical: spacing.xl },
  courseTag: { fontSize: font.tiny, fontWeight: '800', letterSpacing: 0.6 },
  prompt: { fontSize: font.h2, fontWeight: '700', color: colors.text, lineHeight: 28 },
  options: { gap: spacing.sm },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 56,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  optionActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  letter: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  letterActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  letterText: { fontSize: font.small, fontWeight: '800', color: colors.textMuted },
  letterTextActive: { color: '#fff' },
  optionText: { flex: 1, fontSize: font.body + 1, color: colors.text, lineHeight: 22 },
  optionTextActive: { fontWeight: '700' },
  hint: { fontSize: font.small, color: colors.textMuted, textAlign: 'center' },
  navRow: { flexDirection: 'row', gap: spacing.sm },
  navBack: { minWidth: 110 },
  scoreCard: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xl },
  scoreCircle: {
    width: 132,
    height: 132,
    borderRadius: 66,
    borderWidth: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.sm,
  },
  scoreBig: { fontSize: 34, fontWeight: '800' },
  scorePct: { fontSize: font.small, fontWeight: '700', color: colors.textMuted },
  scoreTitle: { fontSize: font.h2, fontWeight: '800', color: colors.text, textAlign: 'center' },
  scoreText: { fontSize: font.body, color: colors.textMuted, textAlign: 'center', lineHeight: 21 },
  scoreMeta: { fontSize: font.small, color: colors.textMuted, textAlign: 'center' },
  actions: { gap: spacing.sm },
  sectionTitle: { fontSize: font.h2, fontWeight: '800', color: colors.text, marginTop: spacing.sm },
  reviewCard: { gap: spacing.sm },
  reviewTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  reviewBadge: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  reviewNumber: { fontSize: font.small, fontWeight: '800', color: colors.textMuted },
  reviewPrompt: { fontSize: font.h3, fontWeight: '700', color: colors.text, lineHeight: 24 },
  reviewOptions: { gap: 6 },
  reviewOption: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  reviewOptionRight: { backgroundColor: colors.successSoft, borderColor: colors.success },
  reviewOptionWrong: { backgroundColor: colors.dangerSoft, borderColor: colors.danger },
  reviewLetter: { fontSize: font.small, fontWeight: '800', color: colors.textMuted, width: 14 },
  reviewOptionText: { flex: 1, minWidth: 120, fontSize: font.body, color: colors.text },
  reviewNote: { fontSize: font.tiny, fontWeight: '800' },
  rightText: { color: colors.successText, fontWeight: '700' },
  wrongText: { color: colors.dangerText, fontWeight: '700' },
  explanation: { backgroundColor: colors.primarySoft, borderRadius: radius.md, padding: spacing.md, gap: 4, marginTop: spacing.xs },
  explanationHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  explanationTitle: { fontSize: font.small, fontWeight: '800', color: colors.primary },
  explanationText: { fontSize: font.body, color: colors.text, lineHeight: 22 },
}));

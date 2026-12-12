import { Image, Text, View } from 'react-native';
import { makeStyles, useColors } from '@/lib/theme';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen } from '@/components/Screen';
import { PhotoUploadWidget } from '@/components/PhotoUploadWidget';
import { Card, SectionHeader, Touchable, type IconName } from '@/components/ui';
import { font, radius, spacing } from '@/constants/theme';
import { formatDate, itemAnswer, itemTitle, itemTopics, useSavedItems } from '@/lib/savedStore';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning 👋' : h < 18 ? 'Good afternoon 👋' : 'Good evening 👋';
}

export default function DashboardScreen() {
  const colors = useColors();
  const styles = useStyles();
  const { items } = useSavedItems();
  const problemCount = items.reduce((n, i) => n + i.solution.problems.length, 0);
  const topicCount = new Set(items.flatMap(itemTopics).map((t) => t.toLowerCase())).size;
  const recent = items.slice(0, 3);

  return (
    <Screen subtitle={greeting()} title="MathMate">
      {/* Intro */}
      <Card style={styles.hero}>
        <Text style={styles.heroTitle}>Stuck on a problem?</Text>
        <Text style={styles.heroText}>
          Snap a photo or upload a picture of your homework to get the answer with a step-by-step solution.
        </Text>
      </Card>

      {/* Take or upload a photo of a problem */}
      <PhotoUploadWidget />

      {/* Stats from your saved solutions */}
      <View style={styles.statsRow}>
        <Stat icon="bookmark" color={colors.primary} value={items.length} label="Saved" />
        <Stat icon="checkmark-done" color={colors.success} value={problemCount} label="Problems" />
        <Stat icon="shapes" color={colors.accent} value={topicCount} label="Topics" />
      </View>

      {/* Recently saved */}
      <View>
        <SectionHeader
          title="Recently saved"
          action={items.length > 3 ? 'See all' : undefined}
          onAction={() => router.navigate('/saved')}
        />
        {recent.length === 0 ? (
          <Card style={styles.emptyRecent}>
            <Ionicons name="bookmark-outline" size={20} color={colors.textMuted} />
            <Text style={styles.emptyRecentText}>
              Nothing saved yet. Solve a problem, then tap Save to keep it here.
            </Text>
          </Card>
        ) : (
          <View style={styles.list}>
            {recent.map((item) => (
              <Touchable
                key={item.id}
                accessibilityLabel={itemTitle(item)}
                onPress={() => router.push({ pathname: '/solution', params: { id: item.id } })}
              >
                <Card style={styles.problemRow}>
                  <Image source={{ uri: item.imageUri }} style={styles.thumb} />
                  <View style={styles.problemText}>
                    <Text style={styles.problem} numberOfLines={1}>
                      {itemTitle(item)}
                    </Text>
                    <Text style={styles.answer} numberOfLines={1}>
                      {itemAnswer(item)}
                    </Text>
                    <Text style={styles.muted} numberOfLines={1}>
                      {itemTopics(item)[0] ?? 'Math'} · {formatDate(item.savedAt)}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                </Card>
              </Touchable>
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}

function Stat({ icon, color, value, label }: { icon: IconName; color: string; value: number; label: string }) {
  const styles = useStyles();
  return (
    <Card style={styles.stat}>
      <Ionicons name={icon} size={20} color={color} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Card>
  );
}

const useStyles = makeStyles((colors) => ({
  hero: { backgroundColor: colors.primary, borderColor: colors.primary, gap: spacing.sm },
  heroTitle: { color: '#fff', fontSize: font.h2, fontWeight: '800' },
  heroText: { color: '#E0E7FF', fontSize: font.body, lineHeight: 21 },
  statsRow: { flexDirection: 'row', gap: spacing.md },
  stat: { flex: 1, alignItems: 'center', gap: 2, paddingVertical: spacing.md, paddingHorizontal: spacing.sm },
  statValue: { fontSize: font.h2, fontWeight: '800', color: colors.text, marginTop: spacing.xs },
  statLabel: { fontSize: font.tiny, color: colors.textMuted, fontWeight: '600' },
  muted: { fontSize: font.small, color: colors.textMuted },
  emptyRecent: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  emptyRecentText: { flex: 1, fontSize: font.small, color: colors.textMuted, lineHeight: 19 },
  list: { gap: spacing.sm },
  problemRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  thumb: { width: 52, height: 52, borderRadius: radius.sm, backgroundColor: colors.border },
  problemText: { flex: 1, gap: 2 },
  problem: { fontSize: font.body, fontWeight: '700', color: colors.text },
  answer: { fontSize: font.small, fontWeight: '700', color: colors.successText },
}));

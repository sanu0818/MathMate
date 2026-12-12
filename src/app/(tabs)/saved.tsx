import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TextInput, View } from 'react-native';
import { makeStyles, useColors } from '@/lib/theme';
import { router, useLocalSearchParams } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen } from '@/components/Screen';
import { Card, Chip, EmptyState, Touchable } from '@/components/ui';
import { font, radius, spacing } from '@/constants/theme';
import { confirmAction } from '@/lib/confirm';
import {
  formatDate,
  itemAnswer,
  itemTitle,
  itemTopics,
  removeSaved,
  useSavedItems,
  type SavedItem,
} from '@/lib/savedStore';

const ALL = 'All';

export default function SavedScreen() {
  const colors = useColors();
  const styles = useStyles();
  const { items, loaded } = useSavedItems();
  const params = useLocalSearchParams<{ topic?: string }>();
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState(ALL);
  const [newestFirst, setNewestFirst] = useState(true);

  // Opening Saved from a topic (e.g. on the Learn tab) pre-selects that filter
  useEffect(() => {
    if (params.topic) setTopic(params.topic);
  }, [params.topic]);

  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    items.flatMap(itemTopics).forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
  }, [items]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = items.filter((item) => {
      if (topic !== ALL && !itemTopics(item).some((t) => t.toLowerCase() === topic.toLowerCase())) return false;
      if (!q) return true;
      return item.solution.problems.some((p) =>
        [p.problem_statement, p.final_answer, p.topic].some((s) => s.toLowerCase().includes(q))
      );
    });
    return newestFirst ? filtered : [...filtered].reverse();
  }, [items, query, topic, newestFirst]);

  async function onDelete(item: SavedItem) {
    const ok = await confirmAction('Delete saved solution?', `“${itemTitle(item)}” will be removed from Saved.`);
    if (ok) await removeSaved(item.id);
  }

  const activeTopic = topic === ALL || topics.some((t) => t.toLowerCase() === topic.toLowerCase()) ? topic : ALL;

  return (
    <Screen
      title="Saved"
      subtitle={loaded ? `${items.length} ${items.length === 1 ? 'solution' : 'solutions'}` : 'Loading…'}
      right={
        items.length > 1 ? (
          <Touchable
            accessibilityLabel={newestFirst ? 'Showing newest first. Switch to oldest first' : 'Showing oldest first. Switch to newest first'}
            style={styles.iconButton}
            onPress={() => setNewestFirst((v) => !v)}
          >
            <Ionicons name={newestFirst ? 'arrow-down' : 'arrow-up'} size={20} color={colors.text} />
          </Touchable>
        ) : null
      }
    >
      {!loaded ? (
        <ActivityIndicator color={colors.primary} style={styles.loader} />
      ) : items.length === 0 ? (
        <EmptyState
          icon="bookmark-outline"
          title="No saved solutions yet"
          text="Take or upload a photo of a math problem on the Dashboard, tap Solve, then tap Save. Your photo and its full solution will appear here."
          actionLabel="Scan a problem"
          onAction={() => router.navigate('/')}
        />
      ) : (
        <>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={18} color={colors.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search problems and answers"
              placeholderTextColor={colors.textMuted}
              style={styles.searchInput}
              returnKeyType="search"
              autoCorrect={false}
              accessibilityLabel="Search saved solutions"
            />
            {query ? (
              <Touchable accessibilityLabel="Clear search" onPress={() => setQuery('')} style={styles.clearButton}>
                <Ionicons name="close-circle" size={18} color={colors.textMuted} />
              </Touchable>
            ) : null}
          </View>

          {topics.length > 1 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filters}
              style={styles.filtersScroll}
            >
              {[ALL, ...topics].map((t) => (
                <Chip key={t} label={t} active={t.toLowerCase() === activeTopic.toLowerCase()} onPress={() => setTopic(t)} />
              ))}
            </ScrollView>
          ) : null}

          {visible.length === 0 ? (
            <EmptyState icon="search" title="No matches" text="Try a different search or topic." />
          ) : (
            <View style={styles.list}>
              {visible.map((item) => (
                <SavedRow key={item.id} item={item} onDelete={() => onDelete(item)} />
              ))}
            </View>
          )}
        </>
      )}
    </Screen>
  );
}

function SavedRow({ item, onDelete }: { item: SavedItem; onDelete: () => void }) {
  const colors = useColors();
  const styles = useStyles();
  const count = item.solution.problems.length;
  const topic = itemTopics(item)[0] ?? 'Math';
  // The open area and the delete button are siblings (a button can't contain another button)
  return (
    <Card style={styles.row}>
      <Touchable
        accessibilityLabel={`Open ${itemTitle(item)}`}
        onPress={() => router.push({ pathname: '/solution', params: { id: item.id } })}
        style={styles.openArea}
      >
        <Image source={{ uri: item.imageUri }} style={styles.thumb} accessibilityLabel="Saved photo" />
        <View style={styles.rowText}>
          <Text style={styles.title} numberOfLines={2}>
            {itemTitle(item)}
          </Text>
          <Text style={styles.answer} numberOfLines={1}>
            {itemAnswer(item)}
          </Text>
          <View style={styles.metaRow}>
            <Text style={styles.badge}>{topic}</Text>
            <Text style={styles.meta}>
              {formatDate(item.savedAt)}
              {count > 1 ? ` · ${count} problems` : ''}
            </Text>
          </View>
        </View>
      </Touchable>
      <Touchable accessibilityLabel="Delete" onPress={onDelete} style={styles.deleteButton}>
        <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
      </Touchable>
    </Card>
  );
}

const useStyles = makeStyles((colors) => ({
  loader: { marginTop: spacing.xxl },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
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
  filtersScroll: { marginHorizontal: -spacing.lg, marginTop: -spacing.sm },
  filters: { gap: spacing.sm, paddingHorizontal: spacing.lg },
  list: { gap: spacing.sm, marginTop: -spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingVertical: spacing.md, paddingRight: spacing.xs },
  openArea: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  thumb: { width: 64, height: 64, borderRadius: radius.sm, backgroundColor: colors.border },
  rowText: { flex: 1, gap: 3 },
  title: { fontSize: font.body, fontWeight: '700', color: colors.text },
  answer: { fontSize: font.small, fontWeight: '700', color: colors.successText },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  badge: {
    fontSize: font.tiny,
    fontWeight: '700',
    color: colors.primary,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  meta: { fontSize: font.small, color: colors.textMuted },
  deleteButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
}));

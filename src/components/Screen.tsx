import type { ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { makeStyles } from '@/lib/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { font, spacing } from '@/constants/theme';
import { ThemeToggle } from '@/components/ThemeToggle';

type Props = {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  children: ReactNode;
};

/** Standard tab screen: safe-area aware, scrollable, with a large title header. */
export function Screen({ title, subtitle, right, children }: Props) {
  const styles = useStyles();
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
            <Text style={styles.title} accessibilityRole="header">
              {title}
            </Text>
          </View>
          <View style={styles.actions}>
            {right}
            <ThemeToggle />
          </View>
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = makeStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.xl },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  headerText: { flex: 1 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  subtitle: { fontSize: font.small, color: colors.textMuted, marginBottom: 2 },
  title: { fontSize: font.title, fontWeight: '800', color: colors.text },
}));

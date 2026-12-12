import type { ComponentProps, ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { makeStyles, useColors } from '@/lib/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { font, radius, spacing } from '@/constants/theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const styles = useStyles();
  return <View style={[styles.card, style]}>{children}</View>;
}

/** Pressable with visual feedback. Without onPress it does nothing when tapped. */
export function Touchable({
  children,
  style,
  onPress,
  accessibilityLabel,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  accessibilityLabel?: string;
}) {
  const styles = useStyles();
  return (
    <Pressable
      onPress={onPress ?? (() => {})}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [style, pressed && styles.pressed]}
    >
      {children}
    </Pressable>
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  const styles = useStyles();
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? (
        <Touchable accessibilityLabel={action} onPress={onAction} style={styles.sectionActionHit}>
          <Text style={styles.sectionAction}>{action}</Text>
        </Touchable>
      ) : null}
    </View>
  );
}

export function ProgressBar({ value, color, height = 8 }: { value: number; color?: string; height?: number }) {
  const colors = useColors();
  const styles = useStyles();
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }]} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: pct }}>
      <View style={{ width: `${pct}%`, height, borderRadius: height / 2, backgroundColor: color ?? colors.primary }} />
    </View>
  );
}

export function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  const styles = useStyles();
  return (
    <Touchable accessibilityLabel={label} onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Touchable>
  );
}

export function PrimaryButton({
  label,
  icon,
  onPress,
  loading,
  disabled,
}: {
  label: string;
  icon?: IconName;
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
}) {
  const styles = useStyles();
  const inactive = loading || disabled;
  return (
    <Touchable
      accessibilityLabel={label}
      onPress={inactive ? undefined : onPress}
      style={[styles.primaryButton, inactive && styles.primaryButtonInactive]}
    >
      {loading ? <ActivityIndicator color="#fff" /> : icon ? <Ionicons name={icon} size={18} color="#fff" /> : null}
      <Text style={styles.primaryButtonText}>{label}</Text>
    </Touchable>
  );
}

/** Outlined button for secondary actions. */
export function SecondaryButton({ label, icon, onPress }: { label: string; icon?: IconName; onPress?: () => void }) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <Touchable accessibilityLabel={label} onPress={onPress} style={styles.secondaryButton}>
      {icon ? <Ionicons name={icon} size={18} color={colors.primary} /> : null}
      <Text style={styles.secondaryButtonText}>{label}</Text>
    </Touchable>
  );
}

const useStyles = makeStyles((colors) => ({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  pressed: { opacity: 0.7, transform: [{ scale: 0.98 }] },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.md },
  sectionTitle: { fontSize: font.h2, fontWeight: '700', color: colors.text },
  sectionActionHit: { minHeight: 44, justifyContent: 'center', paddingLeft: spacing.md },
  sectionAction: { fontSize: font.small, fontWeight: '600', color: colors.primary },
  track: { backgroundColor: colors.border, overflow: 'hidden' },
  chip: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: font.small, fontWeight: '600', color: colors.text },
  chipTextActive: { color: '#fff' },
  primaryButton: {
    minHeight: 50,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  primaryButtonInactive: { opacity: 0.75 },
  primaryButtonText: { color: '#fff', fontSize: font.body, fontWeight: '700' },
  secondaryButton: {
    minHeight: 50,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  secondaryButtonText: { color: colors.primary, fontSize: font.body, fontWeight: '700' },
}));

/** Friendly placeholder shown when a list has nothing in it yet. */
export function EmptyState({
  icon,
  title,
  text,
  actionLabel,
  actionIcon = 'camera',
  onAction,
}: {
  icon: IconName;
  title: string;
  text: string;
  actionLabel?: string;
  actionIcon?: IconName;
  onAction?: () => void;
}) {
  const colors = useColors();
  const emptyStyles = useEmptyStyles();
  return (
    <Card style={emptyStyles.card}>
      <View style={emptyStyles.icon}>
        <Ionicons name={icon} size={28} color={colors.primary} />
      </View>
      <Text style={emptyStyles.title}>{title}</Text>
      <Text style={emptyStyles.text}>{text}</Text>
      {actionLabel && onAction ? (
        <View style={emptyStyles.action}>
          <PrimaryButton label={actionLabel} icon={actionIcon} onPress={onAction} />
        </View>
      ) : null}
    </Card>
  );
}

const useEmptyStyles = makeStyles((colors) => ({
  card: { alignItems: 'center', paddingVertical: spacing.xl, gap: spacing.sm },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  title: { fontSize: font.h3, fontWeight: '800', color: colors.text, textAlign: 'center' },
  text: { fontSize: font.body, color: colors.textMuted, textAlign: 'center', lineHeight: 21 },
  action: { alignSelf: 'stretch', marginTop: spacing.sm },
}));

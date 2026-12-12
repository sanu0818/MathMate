import { Text } from 'react-native';
import { Touchable } from '@/components/ui';
import { font, radius, spacing } from '@/constants/theme';
import { makeStyles, toggleTheme, useColors } from '@/lib/theme';

/** Top-bar button: shows "🌙 Dark" in light mode and "☀️ Light" in dark mode. */
export function ThemeToggle() {
  const colors = useColors();
  const styles = useStyles();
  return (
    <Touchable
      accessibilityLabel={colors.dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onPress={() => toggleTheme(colors.dark)}
      style={styles.button}
    >
      <Text style={styles.text}>{colors.dark ? '☀️ Light' : '🌙 Dark'}</Text>
    </Touchable>
  );
}

const useStyles = makeStyles((colors) => ({
  button: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: { fontSize: font.small, fontWeight: '700', color: colors.text },
}));

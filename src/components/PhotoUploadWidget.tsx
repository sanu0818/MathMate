import { useState } from 'react';
import { Image, Platform, Text, View } from 'react-native';
import { makeStyles, useColors } from '@/lib/theme';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Card, PrimaryButton, Touchable, type IconName } from '@/components/ui';
import { font, radius, spacing } from '@/constants/theme';
import { solveImage } from '@/lib/solveImage';
import { setLatestSolution } from '@/lib/solutionStore';
import { newId } from '@/lib/savedStore';

type Photo = { uri: string; width: number; height: number; source: 'camera' | 'library' };

const pickerOptions: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true, // lets the user crop to just the problem
  quality: 0.8,
};

/** Dashboard widget: take or upload a photo of a math problem and preview it. */
export function PhotoUploadWidget() {
  const colors = useColors();
  const styles = useStyles();
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [solving, setSolving] = useState(false);

  async function solve() {
    if (!photo) return;
    setError(null);
    setSolving(true);
    try {
      const solution = await solveImage(photo);
      setLatestSolution({ id: newId(), solution, photo: { uri: photo.uri, width: photo.width, height: photo.height } });
      router.push('/solution');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong while solving.');
    } finally {
      setSolving(false);
    }
  }

  async function takePhoto() {
    setError(null);
    if (Platform.OS !== 'web') {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        setError(
          permission.canAskAgain
            ? 'Camera access is needed to take a photo.'
            : 'Camera access is turned off. You can enable it in your phone’s Settings.'
        );
        return;
      }
    }
    await run(() => ImagePicker.launchCameraAsync(pickerOptions), 'camera');
  }

  async function uploadPhoto() {
    setError(null);
    // No permission prompt is needed to open the photo library picker.
    await run(() => ImagePicker.launchImageLibraryAsync(pickerOptions), 'library');
  }

  async function run(launch: () => Promise<ImagePicker.ImagePickerResult>, source: Photo['source']) {
    setBusy(true);
    try {
      const result = await launch();
      if (!result.canceled && result.assets?.length) {
        const { uri, width, height } = result.assets[0];
        setPhoto({ uri, width, height, source });
        setError(null);
      }
    } catch {
      setError(
        source === 'camera'
          ? 'Couldn’t open the camera. If you’re on a simulator, try uploading a photo instead.'
          : 'Couldn’t open your photos. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  }

  // Keep the photo's own shape, but stay within a sensible range for a phone screen
  const aspectRatio =
    photo && photo.width > 0 && photo.height > 0 ? Math.min(Math.max(photo.width / photo.height, 0.75), 1.8) : 4 / 3;

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Ionicons name="scan" size={20} color={colors.primary} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.title}>Photo a problem</Text>
          <Text style={styles.muted}>Snap your homework or upload a picture</Text>
        </View>
      </View>

      {photo ? (
        <>
          <View style={styles.previewWrap}>
            <Image
              source={{ uri: photo.uri }}
              style={[styles.preview, { aspectRatio }]}
              resizeMode="cover"
              accessibilityLabel="Preview of your math problem photo"
            />
            <Touchable
              accessibilityLabel="Remove photo"
              style={styles.removeButton}
              onPress={solving ? undefined : () => setPhoto(null)}
            >
              <Ionicons name="close" size={18} color="#fff" />
            </Touchable>
            <View style={styles.sourceTag}>
              <Ionicons name={photo.source === 'camera' ? 'camera' : 'image'} size={12} color="#fff" />
              <Text style={styles.sourceTagText}>{photo.source === 'camera' ? 'Taken photo' : 'Uploaded'}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <OptionButton
              icon={photo.source === 'camera' ? 'camera-reverse-outline' : 'images-outline'}
              label={photo.source === 'camera' ? 'Retake' : 'Choose another'}
              onPress={photo.source === 'camera' ? takePhoto : uploadPhoto}
              disabled={busy || solving}
            />
            <OptionButton icon="trash-outline" label="Remove" onPress={() => setPhoto(null)} disabled={solving} danger />
          </View>
          <PrimaryButton
            label={solving ? 'Solving…' : 'Solve this problem'}
            icon="sparkles"
            onPress={solve}
            loading={solving}
          />
          {solving ? (
            <Text style={styles.note}>Reading and solving your problem. This can take up to a minute.</Text>
          ) : null}
        </>
      ) : (
        <>
          <View style={styles.dropZone}>
            <Ionicons name="image-outline" size={36} color={colors.primary} />
            <Text style={styles.dropTitle}>No photo yet</Text>
            <Text style={styles.dropText}>Make sure the whole problem is in view and the writing is clear.</Text>
          </View>
          <View style={styles.row}>
            <OptionButton icon="camera" label="Take photo" onPress={takePhoto} disabled={busy} filled />
            <OptionButton icon="cloud-upload-outline" label="Upload" onPress={uploadPhoto} disabled={busy} />
          </View>
        </>
      )}

      {error ? (
        <View style={styles.error} accessibilityLiveRegion="polite">
          <Ionicons name="alert-circle" size={16} color={colors.danger} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </Card>
  );
}

function OptionButton({
  icon,
  label,
  onPress,
  disabled,
  filled,
  danger,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  filled?: boolean;
  danger?: boolean;
}) {
  const colors = useColors();
  const styles = useStyles();
  const fg = filled ? '#fff' : danger ? colors.danger : colors.primary;
  return (
    <Touchable
      accessibilityLabel={label}
      onPress={disabled ? undefined : onPress}
      style={[
        styles.option,
        filled && styles.optionFilled,
        danger && styles.optionDanger,
        disabled && styles.optionDisabled,
      ]}
    >
      <Ionicons name={icon} size={18} color={fg} />
      <Text style={[styles.optionText, { color: fg }]}>{label}</Text>
    </Touchable>
  );
}

const useStyles = makeStyles((colors) => ({
  flex: { flex: 1 },
  card: { gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: font.h3, fontWeight: '700', color: colors.text },
  muted: { fontSize: font.small, color: colors.textMuted },
  dropZone: {
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.primaryBorder,
    backgroundColor: colors.primaryTint,
  },
  dropTitle: { fontSize: font.body, fontWeight: '700', color: colors.text, marginTop: spacing.xs },
  dropText: { fontSize: font.small, color: colors.textMuted, textAlign: 'center', lineHeight: 18 },
  row: { flexDirection: 'row', gap: spacing.sm },
  option: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: colors.card,
  },
  optionFilled: { backgroundColor: colors.primary },
  optionDanger: { borderColor: colors.dangerSoft, backgroundColor: colors.dangerSoft },
  optionDisabled: { opacity: 0.5 },
  optionText: { fontSize: font.body, fontWeight: '700' },
  previewWrap: { borderRadius: radius.md, overflow: 'hidden', backgroundColor: colors.border },
  preview: { width: '100%' },
  removeButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(17,24,39,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sourceTag: {
    position: 'absolute',
    left: spacing.sm,
    bottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(17,24,39,0.6)',
  },
  sourceTagText: { color: '#fff', fontSize: font.tiny, fontWeight: '700' },
  note: { fontSize: font.small, color: colors.textMuted, textAlign: 'center', marginTop: -spacing.xs },
  error: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.dangerSoft,
  },
  errorText: { flex: 1, fontSize: font.small, color: colors.dangerText, lineHeight: 18 },
}));

import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useStallionUpdate, restart } from 'react-native-stallion';
import { theme } from '../theme';

type StallionUpdateModalProps = {
  autoShow?: boolean;
};

export function StallionUpdateModal({
  autoShow = true,
}: StallionUpdateModalProps) {
  const { isRestartRequired, newReleaseBundle } = useStallionUpdate();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!autoShow) return;
    if (newReleaseBundle || isRestartRequired) {
      setVisible(true);
    }
  }, [autoShow, newReleaseBundle, isRestartRequired]);

  const close = () => setVisible(false);
  const onRestart = () => restart();

  const releaseTitle =
    newReleaseBundle?.releaseNote?.split('\n')?.[0] ||
    'A new update is available';

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={close}
    >
      <Pressable style={styles.overlay} onPress={close}>
        <View />
      </Pressable>
      <View style={styles.centerWrap} pointerEvents="box-none">
        <View style={styles.sheet}>
          <Text style={styles.title}>
            {isRestartRequired ? 'Update ready' : 'Update available'}
          </Text>
          <Text style={styles.subtitle}>
            {isRestartRequired
              ? 'Restart to apply the latest version'
              : releaseTitle}
          </Text>

          {!!newReleaseBundle?.releaseNote && !isRestartRequired && (
            <View style={styles.noteBox}>
              <Text style={styles.noteText} numberOfLines={5}>
                {newReleaseBundle.releaseNote}
              </Text>
            </View>
          )}

          {isRestartRequired ? (
            <TouchableOpacity style={styles.primaryButton} onPress={onRestart}>
              <Text style={styles.primaryButtonText}>Restart App</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.secondaryButton} onPress={close}>
              <Text style={styles.secondaryButtonText}>Close</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.overlay,
  },
  centerWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  sheet: {
    width: '100%',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing['2xl'],
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.subtitle,
    marginTop: 6,
  },
  noteBox: {
    marginTop: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
  },
  noteText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body,
  },
  primaryButton: {
    marginTop: theme.spacing['2xl'],
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.lg,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: theme.typography.button,
    fontWeight: '700',
  },
  secondaryButton: {
    marginTop: theme.spacing['2xl'],
    backgroundColor: theme.colors.track,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.lg,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.button,
    fontWeight: '700',
  },
});

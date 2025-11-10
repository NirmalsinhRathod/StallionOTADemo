import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { theme } from '../theme';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);

  const onLogin = () => {
    if (!email || !password) {
      Alert.alert('Missing info', 'Please enter email and password');
      return;
    }
    Alert.alert('Login', 'This is a demo screen for the OTA updates.');
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Login</Text>
      <View style={styles.field}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="you@example.com"
          placeholderTextColor="#A0AEC0"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="••••••••"
          placeholderTextColor="#A0AEC0"
          secureTextEntry={secure}
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />
        <TouchableOpacity
          onPress={() => setSecure(s => !s)}
          style={styles.linkRight}
        >
          <Text style={styles.linkText}>{secure ? 'Show' : 'Hide'}</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={onLogin} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Sign in</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.signUpButton}>
        <Text style={styles.primaryButtonText}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing['2xl'],
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardTitle: {
    color: theme.colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: theme.spacing.lg,
  },
  field: {
    marginBottom: theme.spacing.lg,
  },
  label: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.label,
    marginBottom: 6,
  },
  input: {
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 12,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body,
  },
  linkRight: {
    position: 'absolute',
    right: theme.spacing.md,
    bottom: 12,
    padding: 4,
  },
  linkText: {
    color: theme.colors.primary,
    fontWeight: '700',
  },
  primaryButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.lg,
    alignItems: 'center',
    marginTop: theme.spacing.md,
  },
  signUpButton: {
    backgroundColor: 'black',
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.lg,
    alignItems: 'center',
    marginTop: theme.spacing.md,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: theme.typography.button,
    fontWeight: '700',
  },
});

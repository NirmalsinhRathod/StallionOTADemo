import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { withStallion } from 'react-native-stallion';
import { theme } from './src/theme';
import { LoginForm } from './src/components/LoginForm';
import { StallionUpdateModal } from './src/components/StallionUpdateModal';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.container}>
        <View style={styles.headerWrap}>
          <Text style={styles.title}>Stallion OTA Demo</Text>
          <Text style={styles.subtitle}>Simple Login + OTA Update Modal</Text>
        </View>

        <LoginForm />

        <StallionUpdateModal />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing['2xl'],
    paddingTop: theme.spacing['2xl'],
  },
  headerWrap: {
    marginBottom: theme.spacing['2xl'],
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    marginTop: 6,
  },
});

export default withStallion(App);

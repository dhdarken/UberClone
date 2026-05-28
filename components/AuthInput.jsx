import { StyleSheet, Text, TextInput, View } from 'react-native';

import Colors from '@/constants/Colors';

export default function AuthInput({ label, error, style, ...props }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error && styles.inputError, style]}
        placeholderTextColor={Colors.uberGray}
        autoCapitalize="none"
        {...props}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.uberBlack,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.uberLightGray,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.uberBlack,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  inputError: {
    borderColor: '#C13515',
  },
  error: {
    color: '#C13515',
    fontSize: 12,
    marginTop: 6,
  },
});

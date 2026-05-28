import { Link, router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import AuthInput from '@/components/AuthInput';
import Colors from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';

export default function RegisterScreen() {
  const { signUp, isConfigured } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!fullName.trim() || !email.trim() || password.length < 6) {
      setError('Nombre, email y contraseña (mín. 6 caracteres) son obligatorios');
      return;
    }

    setLoading(true);
    setError('');
    const { error: signUpError } = await signUp(email.trim(), password, fullName.trim());
    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    Alert.alert(
      'Cuenta creada',
      'Revisa tu email si la confirmación está activada en Supabase, o inicia sesión directamente.',
      [{ text: 'Ir a login', onPress: () => router.replace('/login') }]
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.logo}>Crear cuenta</Text>
        <Text style={styles.subtitle}>Únete a Uber Clon</Text>

        <AuthInput
          label="Nombre completo"
          value={fullName}
          onChangeText={setFullName}
          placeholder="Tu nombre"
          autoCapitalize="words"
        />
        <AuthInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="tu@email.com"
          keyboardType="email-address"
        />
        <AuthInput
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          placeholder="Mínimo 6 caracteres"
          secureTextEntry
        />

        {error ? <Text style={styles.formError}>{error}</Text> : null}

        <Pressable
          style={({ pressed }) => [styles.btn, pressed && styles.pressed, loading && styles.disabled]}
          onPress={handleRegister}
          disabled={loading || !isConfigured}>
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.btnText}>Registrarse</Text>
          )}
        </Pressable>

        <View style={styles.footer}>
          <Text style={styles.footerText}>¿Ya tienes cuenta? </Text>
          <Link href="/login" asChild>
            <Pressable>
              <Text style={styles.link}>Inicia sesión</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  logo: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.uberBlack,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.uberGray,
    marginBottom: 32,
  },
  formError: {
    color: '#C13515',
    fontSize: 14,
    marginBottom: 12,
  },
  btn: {
    backgroundColor: Colors.uberBlack,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  btnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.6,
  },
  pressed: {
    opacity: 0.85,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    color: Colors.uberGray,
    fontSize: 15,
  },
  link: {
    color: Colors.uberBlack,
    fontSize: 15,
    fontWeight: '600',
  },
});

import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Image, StyleSheet, Text, View, TextInput, TouchableOpacity, TouchableWithoutFeedback, Alert, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Logo from '../assets/logo.png';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [token, setToken] = useState(null);

  async function handleLogin() {
    try {
      const res = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: email,
          password: password,
          expiresInMins: 30,
        }),
        credentials: 'include',
      });
      const data = await res.json();
      if (data.accessToken) {
        setToken(data.accessToken);
        navigation.navigate('Home', {
          token: data.accessToken,
          user: data,
        });
      }
    } catch (error) {
      console.error('Erro ao fazer login:', error);
    }
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <StatusBar style="light" />

        <View style={styles.header}>
          <Image source={Logo} style={styles.logo} />
          <Text style={styles.textlogo}>
            <Text style={styles.textlogoWhite}>My</Text>
            <Text style={styles.textlogoBlue}>Currency</Text>
          </Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#818691"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Senha"
              placeholderTextColor="#818691"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                size={22}
                color="#818691"
                style={styles.eyeIcon}
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleLogin} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={{ marginTop: 20 }} onPress={() => Alert.alert('Esqueci a senha')}>
            <Text style={styles.textlink}>Esqueci a Senha</Text>
          </TouchableOpacity>

          <TouchableOpacity style={{ marginTop: 12 }} onPress={() => Alert.alert('Criar Conta')}>
            <Text style={styles.textlink}>Criar Conta</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1521',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 32,
    paddingHorizontal: 16,
  },
  header: {
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
  textlogo: {
    fontSize: 34,
    fontWeight: 'bold',
  },
  textlogoWhite: {
    color: '#CCCCCC',
    fontSize: 34,
    fontWeight: 'bold',
  },
  textlogoBlue: {
    color: '#4A8FD4',
    fontSize: 34,
    fontWeight: 'bold',
  },
  form: {
    width: '100%',
    gap: 16,
  },
  input: {
    width: '100%',
    backgroundColor: '#1E2431',
    borderRadius: 14,
    padding: 16,
    color: '#FFF',
    fontSize: 16,
  },
  passwordContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E2431',
    borderRadius: 14,
    paddingLeft: 16,
    paddingRight: 16,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 16,
    paddingLeft: 0,
    paddingRight: 0,
    color: '#FFF',
    fontSize: 16,
  },
  button: {
    width: '100%',
    backgroundColor: '#4A8FD4',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
  },
  eyeIcon: {
    paddingHorizontal: 16,
  },
  textlink: {
    color: '#4A8FD4',
    fontSize: 16,
    textAlign: 'center',
  },
});

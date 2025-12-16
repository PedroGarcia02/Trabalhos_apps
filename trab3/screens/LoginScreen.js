import { View, TextInput, Button, Text, Alert } from 'react-native';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { apiDefault } from '../services/webapi';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const res = await apiDefault.login({ email, password });
      await login(res.data.jwt);
    } catch (error) {
      Alert.alert(
        'Erro',
        error?.response?.data?.message || 'Falha ao fazer login'
      );
    }
  };

  return (
    <View className="p-4">
      <Text className="text-xl mb-4">Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Senha"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
      />

      <Button title="Entrar" onPress={handleLogin} />
      <Button
        title="Criar conta"
        onPress={() => navigation.navigate('Register')}
      />
    </View>
  );
}

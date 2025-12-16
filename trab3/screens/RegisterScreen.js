import { View, TextInput, Button, Text, Alert } from 'react-native';
import { useState } from 'react';
import { apiDefault } from '../services/webapi';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
  try {
    console.log('Dados enviados:', { name, email, password });
    const res = await apiDefault.register({ name, email, password });
    console.log('Resposta da API:', res.data);

    Alert.alert('Sucesso', 'Usuário cadastrado com sucesso!');
    navigation.navigate('Login');

  } catch (error) {
    console.log('Erro ao cadastrar:', error.response?.data || error);
    Alert.alert(
      'Erro',
      error?.response?.data?.message || 'Erro ao cadastrar usuário'
    );
  }
};


  return (
    <View className="p-4">
      <Text className="text-xl mb-4">Cadastro</Text>

      <TextInput placeholder="Nome" onChangeText={setName} />
      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput placeholder="Senha" secureTextEntry onChangeText={setPassword} />

      <Button title="Cadastrar" onPress={handleRegister} />
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}

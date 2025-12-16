import { View, Text, TextInput, Button } from 'react-native';
import { useState } from 'react';
import { useQuiz } from '../contexts/QuizContext';

export default function RegisterScreen({ navigation }) {
  const { setUser } = useQuiz();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleStart = () => {
    setUser({ name, email });
    navigation.navigate('Quiz');
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Cadastro</Text>

      <TextInput
        placeholder="Nome"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <Button title="Iniciar Quiz" onPress={handleStart} />
    </View>
  );
}

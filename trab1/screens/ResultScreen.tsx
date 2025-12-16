import { View, Text, Button } from 'react-native';
import { useQuiz } from '../contexts/QuizContext';

export default function ResultScreen({ navigation }) {
  const { user, score, reset } = useQuiz();

  return (
    <View style={{ padding: 20 }}>
      <Text>Quiz Finalizado 🎉</Text>

      <Text>Nome: {user?.name}</Text>
      <Text>Email: {user?.email}</Text>
      <Text>Nota: {score} / 5</Text>

      <Button
        title="Reiniciar"
        onPress={() => {
          reset();
          navigation.replace('Register');
        }}
      />
    </View>
  );
}

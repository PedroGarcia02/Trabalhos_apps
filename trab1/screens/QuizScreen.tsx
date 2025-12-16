import { View, Text, Button } from 'react-native';
import { useEffect, useState } from 'react';
import { questions } from '../constants/questions';
import { useQuiz } from '../contexts/QuizContext';

export default function QuizScreen({ navigation }) {
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);

  const { addPoint } = useQuiz();

  useEffect(() => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    setQuizQuestions(shuffled.slice(0, 5));
  }, []);

  if (quizQuestions.length === 0) {
    return <Text>Carregando...</Text>;
  }

  const currentQuestion = quizQuestions[index];

  const handleAnswer = (optionIndex: number) => {
    if (showFeedback) return;

    setSelectedOption(optionIndex);
    setShowFeedback(true);

    if (optionIndex === currentQuestion.correct) {
      addPoint();
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setShowFeedback(false);

    if (index + 1 < quizQuestions.length) {
      setIndex(index + 1);
    } else {
      navigation.navigate('Result');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        Pergunta {index + 1} / {quizQuestions.length}
      </Text>

      <Text style={{ fontSize: 16 }}>
        {currentQuestion.question}
      </Text>

      {currentQuestion.options.map((option, i) => {
        let color = 'black';

        if (showFeedback) {
          if (i === currentQuestion.correct) color = 'green';
          else if (i === selectedOption) color = 'red';
        }

        return (
          <Text
            key={i}
            onPress={() => handleAnswer(i)}
            style={{
              padding: 10,
              marginVertical: 5,
              borderWidth: 1,
              borderColor: color,
              color: color,
            }}
          >
            {option}
          </Text>
        );
      })}

      {showFeedback && (
        <View style={{ marginTop: 20 }}>
          <Button title="Próxima pergunta" onPress={handleNext} />
        </View>
      )}
    </View>
  );
}

import { NavigationContainer } from '@react-navigation/native';
import QuizStack from './navigation/QuizStack';
import { QuizProvider } from './contexts/QuizContext';

export default function App() {
  return (
    <QuizProvider>
      <NavigationContainer>
        <QuizStack />
      </NavigationContainer>
    </QuizProvider>
  );
}

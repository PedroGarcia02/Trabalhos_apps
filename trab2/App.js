import { NavigationContainer } from '@react-navigation/native';
import AppStack from './navigation/AppStack';
import { CartProvider } from './contexts/CartContext';

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <AppStack />
      </NavigationContainer>
    </CartProvider>
  );
}

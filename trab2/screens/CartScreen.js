import { View, Text, FlatList } from 'react-native';
import { useCart } from '../contexts/CartContext';
import CartItem from '../components/CartItem';

export default function CartScreen() {
  const { cart, removeFromCart, getTotal } = useCart();

  return (
    <View style={{ flex: 1, backgroundColor: '#081A2F', padding: 20 }}>
      <FlatList
        data={cart}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onRemove={() => removeFromCart(item.id)}
          />
        )}
      />

      <Text style={{ color: '#4ADE80', fontSize: 18 }}>
        Total: R$ {getTotal().toFixed(2)}
      </Text>
    </View>
  );
}

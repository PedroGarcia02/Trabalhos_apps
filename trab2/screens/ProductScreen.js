import { View, Text, Image, Button } from 'react-native';
import { useCart } from '../contexts/CartContext';

export default function ProductScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart } = useCart();

  return (
    <View style={{ flex: 1, backgroundColor: '#081A2F', padding: 20 }}>
      <Image source={product.image} style={{ height: 200 }} />
      <Text style={{ color: '#fff', fontSize: 22, marginTop: 10 }}>
        {product.name}
      </Text>
      <Text style={{ color: '#ccc', marginVertical: 10 }}>
        {product.description}
      </Text>
      <Text style={{ color: '#4ADE80', fontSize: 18 }}>
        R$ {product.price.toFixed(2)}
      </Text>

      <Button
        title="Adicionar ao carrinho"
        onPress={() => {
          addToCart(product);
          navigation.navigate('Cart');
        }}
      />
    </View>
  );
}

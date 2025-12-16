import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useCart } from '../contexts/CartContext';

const screenWidth = Dimensions.get('window').width;
const CARD_WIDTH = (screenWidth - 48) / 2;

export default function ProductCard({ product, onPress }) {
  const { addToCart } = useCart();

  return (
    <View
      style={{
        width: CARD_WIDTH,
        backgroundColor: '#0E2A47',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 12,
      }}
    >
      <TouchableOpacity onPress={onPress}>
        <Image
          source={product.image}
          style={{ width: '100%', height: 140 }}
          resizeMode="cover"
        />
      </TouchableOpacity>

      <View style={{ padding: 10 }}>
        <Text
          style={{ color: '#fff', fontWeight: 'bold' }}
          numberOfLines={2}
        >
          {product.name}
        </Text>

        <Text style={{ color: '#4ADE80', marginVertical: 6 }}>
          R$ {product.price.toFixed(2)}
        </Text>

        <TouchableOpacity
          onPress={() => addToCart(product)}
          style={{
            backgroundColor: '#22C55E',
            paddingVertical: 8,
            borderRadius: 8,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#000', fontWeight: 'bold' }}>
            Comprar
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

import { View, FlatList, TouchableOpacity, Text } from 'react-native';
import { products } from '../constants/products';
import ProductCard from '../components/ProductCard';
import { useCart } from '../contexts/CartContext';

export default function CatalogScreen({ navigation }) {
  const { cart } = useCart();

  return (
    <View style={{ flex: 1, backgroundColor: '#081A2F' }}>
      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 16,
          paddingBottom: 100,
        }}
        columnWrapperStyle={{
          justifyContent: 'space-between',
        }}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate('Product', { product: item })
            }
          />
        )}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate('Cart')}
        style={{
          position: 'absolute',
          bottom: 24,
          right: 24,
          backgroundColor: '#22C55E',
          width: 60,
          height: 60,
          borderRadius: 30,
          alignItems: 'center',
          justifyContent: 'center',
          elevation: 5,
        }}
      >
        <Text style={{ fontSize: 24 }}>🛒</Text>

        {cart.length > 0 && (
          <View
            style={{
              position: 'absolute',
              top: -4,
              right: -4,
              backgroundColor: '#EF4444',
              width: 20,
              height: 20,
              borderRadius: 10,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#fff', fontSize: 12 }}>
              {cart.length}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

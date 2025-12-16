import { View, Text, Button } from 'react-native';

export default function CartItem({ item, onRemove }) {
  return (
    <View style={{ marginBottom: 10 }}>
      <Text style={{ color: '#fff' }}>{item.name}</Text>
      <Text style={{ color: '#ccc' }}>
        {item.quantity} x R$ {item.price.toFixed(2)}
      </Text>
      <Button title="Remover" onPress={onRemove} />
    </View>
  );
}

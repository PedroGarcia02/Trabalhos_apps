import { View, Text, Button, Alert } from 'react-native';
import { apiDefault } from '../services/webapi';

export default function DeletePostScreen({ route, navigation }) {
  const { id } = route.params;

  const handleDelete = async () => {
    try {
      await apiDefault.deletePost(id);
      navigation.goBack(); // 👈 ao voltar, PostsScreen recarrega
    } catch {
      Alert.alert('Erro', 'Não foi possível excluir o post');
    }
  };

  const confirmDelete = () => {
    Alert.alert(
      'Excluir Post',
      'Tem certeza que deseja excluir?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: handleDelete },
      ]
    );
  };

  return (
    <View className="p-4">
      <Text>Confirmar exclusão do post?</Text>

      <Button title="Excluir" onPress={confirmDelete} />
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}

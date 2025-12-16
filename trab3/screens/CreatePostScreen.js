import { View, TextInput, Button, Alert, Image } from 'react-native';
import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { api } from '../services/api';

export default function CreatePostScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const handleCreate = async () => {
    try {
      if (!image) {
        Alert.alert('Erro', 'Selecione uma imagem');
        return;
      }

      const formData = new FormData();

      formData.append('title', title);
      formData.append('content', content);

      formData.append('file', {
        uri: image.uri,
        name: 'photo.jpg',
        type: 'image/jpeg',
      });

      await api.post('/posts', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      Alert.alert('Sucesso', 'Post criado com sucesso');
      navigation.goBack();

    } catch (error) {
      console.log(error.response?.data);
      Alert.alert('Erro', 'Falha ao criar post');
    }
  };

  return (
    <View style={{ padding: 16 }}>
      <TextInput placeholder="Título" onChangeText={setTitle} />
      <TextInput placeholder="Conteúdo" onChangeText={setContent} />

      <Button title="Selecionar imagem" onPress={pickImage} />

      {image && (
        <Image
          source={{ uri: image.uri }}
          style={{ height: 200, marginVertical: 10 }}
        />
      )}

      <Button title="Publicar" onPress={handleCreate} />
      <Button title="Cancelar" onPress={() => navigation.goBack()} />
    </View>
  );
}

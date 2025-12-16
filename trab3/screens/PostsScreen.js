import { FlatList, Button, View } from 'react-native';
import { useEffect, useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { apiDefault } from '../services/webapi';
import PostCard from '../components/PostCard';
import { useAuth } from '../contexts/AuthContext';

export default function PostsScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const { logout } = useAuth();

  const loadPosts = async () => {
    try {
      const res = await apiDefault.getPosts(1, 10);
      setPosts(res.data.posts); // 👈 atenção aqui
    } catch {
      logout();
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadPosts();
    }, [])
  );

  const handleDelete = (id) => {
    navigation.navigate('DeletePost', { id });
  };

  return (
    <View style={{ flex: 1 }}>
      <Button title="Criar Post" onPress={() => navigation.navigate('CreatePost')} />
      <Button title="Usuários" onPress={() => navigation.navigate('Users')} />
      <Button title="Logout" onPress={logout} />

      <FlatList
        data={posts}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <PostCard post={item} onDelete={handleDelete} />
        )}
      />
    </View>
  );
}

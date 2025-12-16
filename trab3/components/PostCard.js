import { View, Text, Image, Button } from 'react-native';
import { COLORS } from '../constants/colors';

export default function PostCard({ post, onDelete }) {
  return (
    <View style={{ marginBottom: 20 }}>
      <Text style={{ fontSize: 18 }}>{post.title}</Text>
      <Text>{post.content}</Text>

      {post.imageId && (
        <Image
          source={{ uri: post.imageId }}
          style={{ height: 200, marginVertical: 10 }}
          resizeMode="cover"
        />
      )}

      <Button
        title="Excluir"
        color={COLORS.DANGER}
        onPress={() => onDelete(post.id)}
      />
    </View>
  );
}

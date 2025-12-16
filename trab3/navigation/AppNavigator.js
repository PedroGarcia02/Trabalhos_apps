import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UsersScreen from '../screens/UsersScreen';
import PostsScreen from '../screens/PostsScreen';
import CreatePostScreen from '../screens/CreatePostScreen';
import DeletePostScreen from '../screens/DeletePostScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Posts"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Posts" component={PostsScreen} />
      <Stack.Screen name="Users" component={UsersScreen} />
      <Stack.Screen name="CreatePost" component={CreatePostScreen} />
      <Stack.Screen name="DeletePost" component={DeletePostScreen} />
    </Stack.Navigator>
  );
}


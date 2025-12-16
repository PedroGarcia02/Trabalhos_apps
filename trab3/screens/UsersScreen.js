import { FlatList, Text, Button, View } from 'react-native';
import { useEffect, useState } from 'react';
import { apiDefault } from '../services/webapi';
import { useAuth } from '../contexts/AuthContext';

export default function UsersScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const { token, logout } = useAuth();

  useEffect(() => {
    if (!token) return;

    apiDefault.getUsers(1, 10)
      .then(res => {
        setUsers(Array.isArray(res.data.users) ? res.data.users : []);
      })
      .catch(() => logout());
  }, [token]);

  return (
    <View style={{ flex: 1 }}>
      <Button title="Voltar" onPress={() => navigation.goBack()} />
      <Button title="Logout" onPress={logout} />

      <FlatList
        data={users}
        keyExtractor={(item, index) =>
          item?.id ? item.id.toString() : index.toString()
        }
        renderItem={({ item }) => (
          <Text>{item.name} - {item.email}</Text>
        )}
      />
    </View>
  );
}

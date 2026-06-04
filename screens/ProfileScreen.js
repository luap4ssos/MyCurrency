import { StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen({ route }) {
  const { user } = route.params ?? {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <View style={styles.item}>
        <Text style={styles.label}>Nome</Text>
        <Text style={styles.value}>{user ? `${user.firstName} ${user.lastName}` : 'Não disponível'}</Text>
      </View>
      <View style={styles.item}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user?.email ?? 'Não disponível'}</Text>
      </View>
      <View style={styles.item}>
        <Text style={styles.label}>Usuário</Text>
        <Text style={styles.value}>{user?.username ?? 'Não disponível'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1521',
    padding: 24,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  item: {
    marginBottom: 18,
  },
  label: {
    color: '#818691',
    fontSize: 14,
    marginBottom: 6,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});

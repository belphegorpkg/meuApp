import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useFavoritos } from '../../contexts/FavoritosContext';
import { Ionicons } from '@expo/vector-icons';

export default function Favoritos() {
  const { favoritos, toggleFavorito } = useFavoritos();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>❤️ 𝑀𝐸𝑈𝑆 𝐹𝐴𝑉𝑂𝑅𝐼𝑇𝑂𝑆</Text>

      {favoritos.length === 0 ? (
        <Text style={styles.vazio}>Você ainda não adicionou nenhum favorito!</Text>
      ) : (
        <FlatList
          data={favoritos}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={item.imagem} style={styles.imagem} />
              <View style={styles.info}>
                <Text style={styles.nome}>{item.nome}</Text>
                <Text style={styles.preco}>R$ {item.preco.toFixed(2)}</Text>
              </View>
              <TouchableOpacity onPress={() => toggleFavorito(item)}>
                <Ionicons name="heart" size={24} color="red" />
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  vazio: {
    textAlign: 'center',
    fontSize: 18,
    color: '#888',
    marginTop: 40,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#f2f2f2',
    borderRadius: 12,
    padding: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  imagem: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  nome: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 4,
  },
  preco: {
    fontSize: 16,
    color: '#555',
  },
});
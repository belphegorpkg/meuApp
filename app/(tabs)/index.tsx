import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Alert,
  ImageSourcePropType
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useCarrinho } from '../../contexts/CarrinhoContext';
import { useFavoritos } from '../../contexts/FavoritosContext';

type ProdutoLocal = {
  id: string;
  nome: string;
  preco: number;
  imagem: ImageSourcePropType;
};

const produtos: ProdutoLocal[] = [
  {
    id: '1',
    nome: 'Produto 1',
    preco: 99.9,
    imagem: require('../../assets/images/fotosApp/1.webp'),
  },
  {
    id: '2',
    nome: 'Produto 2',
    preco: 109.9,
    imagem: require('../../assets/images/fotosApp/2.webp'),
  },
  {
    id: '3',
    nome: 'Produto 3',
    preco: 109.9,
    imagem: require('../../assets/images/fotosApp/3.webp'),
  },
  {
    id: '4',
    nome: 'Produto 4',
    preco: 109.9,
    imagem: require('../../assets/images/fotosApp/4.webp'),
  },
  {
    id: '5',
    nome: 'Produto 5',
    preco: 109.9,
    imagem: require('../../assets/images/fotosApp/5.webp'),
  },
  {
    id: '6',
    nome: 'Produto 6',
    preco: 99.9,
    imagem: require('../../assets/images/fotosApp/6.webp'),
  },
  {
    id: '7',
    nome: 'Produto 7',
    preco: 119.9,
    imagem: require('../../assets/images/fotosApp/7.webp'),
  },
  {
    id: '8',
    nome: 'Produto 8',
    preco: 119.9,
    imagem: require('../../assets/images/fotosApp/8.webp'),
  },
  {
    id: '9',
    nome: 'Produto 9',
    preco: 179.9,
    imagem: require('../../assets/images/fotosApp/9.webp'),
  },
  {
    id: '10',
    nome: 'Produto 10',
    preco: 109.9,
    imagem: require('../../assets/images/fotosApp/10.webp'),
  },
  {
    id: '11',
    nome: 'Produto 11',
    preco: 169.9,
    imagem: require('../../assets/images/fotosApp/11.webp'),
  },
  {
    id: '12',
    nome: 'Produto 12',
    preco: 119.9,
    imagem: require('../../assets/images/fotosApp/12.webp'),
  },
  {
    id: '13',
    nome: 'Produto 13',
    preco: 119.9,
    imagem: require('../../assets/images/fotosApp/13.webp'),
  },
  {
    id: '14',
    nome: 'Produto 14',
    preco: 169.9,
    imagem: require('../../assets/images/fotosApp/14.webp'),
  },
  {
    id: '15',
    nome: 'Produto 15',
    preco: 109.9,
    imagem: require('../../assets/images/fotosApp/15.webp'),
  },
  {
    id: '16',
    nome: 'Produto 16',
    preco: 99.9,
    imagem: require('../../assets/images/fotosApp/16.webp'),
  },
  {
    id: '17',
    nome: 'Produto 17',
    preco: 119.9,
    imagem: require('../../assets/images/fotosApp/17.webp'),
  },
  {
    id: '18',
    nome: 'Produto 18',
    preco: 159.9,
    imagem: require('../../assets/images/fotosApp/18.webp'),
  },
  {
    id: '19',
    nome: 'Produto 19',
    preco: 119.9,
    imagem: require('../../assets/images/fotosApp/19.webp'),
  },
  {
    id: '20',
    nome: 'Produto 20',
    preco: 109.9,
    imagem: require('../../assets/images/fotosApp/20.webp'),
  },
  {
    id: '21',
    nome: 'Produto 21',
    preco: 169.9,
    imagem: require('../../assets/images/fotosApp/21.webp'),
  },
  {
    id: '22',
    nome: 'Produto 22',
    preco: 179.9,
    imagem: require('../../assets/images/fotosApp/22.webp'),
  },
  {
    id: '23',
    nome: 'Produto 23',
    preco: 119.9,
    imagem: require('../../assets/images/fotosApp/23.webp'),
  },
  {
    id: '24',
    nome: 'Produto 24',
    preco: 109.9,
    imagem: require('../../assets/images/fotosApp/24.webp'),
  },
  {
    id: '25',
    nome: 'Produto 25',
    preco: 159.9,
    imagem: require('../../assets/images/fotosApp/25.webp'),
  },
  {
    id: '26',
    nome: 'Produto 26',
    preco: 99.9,
    imagem: require('../../assets/images/fotosApp/26.webp'),
  },
  {
    id: '27',
    nome: 'Produto 27',
    preco: 199.9,
    imagem: require('../../assets/images/fotosApp/27.webp'),
  },
  {
    id: '28',
    nome: 'Produto 28',
    preco: 199.9,
    imagem: require('../../assets/images/fotosApp/28.webp'),
  },
  {
    id: '29',
    nome: 'Produto 29',
    preco: 199.9,
    imagem: require('../../assets/images/fotosApp/29.jpg'),
  },
  {
    id: '30',
    nome: 'Produto 30',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/30.webp'),
  },
  {
    id: '31',
    nome: 'Produto 31',
    preco: 129.9,
    imagem: require('../../assets/images/fotosApp/31.webp'),
  },
  {
    id: '32',
    nome: 'Produto 32',
    preco: 139.9,
    imagem: require('../../assets/images/fotosApp/32.webp'),
  },
  {
    id: '33',
    nome: 'Produto 33',
    preco: 159.9,
    imagem: require('../../assets/images/fotosApp/33.webp'),
  },
  {
    id: '34',
    nome: 'Produto 34',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/34.webp'),
  },
  {
    id: '35',
    nome: 'Produto 35',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/35.webp'),
  },
  {
    id: '36',
    nome: 'Produto 36',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/36.webp'),
  },
  {
    id: '37',
    nome: 'Produto 37',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/37.webp'),
  },
  {
    id: '38',
    nome: 'Produto 38',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/38.webp'),
  },
  {
    id: '39',
    nome: 'Produto 39',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/39.webp'),
  },
  {
    id: '40',
    nome: 'Produto 40',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/40.jpg'),
  },
  {
    id: '41',
    nome: 'Produto 41',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/41.jpg'),
  },
  {
    id: '42',
    nome: 'Produto 42',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/42.jpg'),
  },
  {
    id: '43',
    nome: 'Produto 43',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/43.webp'),
  },
  {
    id: '44',
    nome: 'Produto 44',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/44.webp'),
  },
  {
    id: '45',
    nome: 'Produto 45',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/45.webp'),
  },
  {
    id: '46',
    nome: 'Produto 46',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/46.webp'),
  },
  {
    id: '47',
    nome: 'Produto 47',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/47.webp'),
  },
  {
    id: '48',
    nome: 'Produto 48',
    preco: 149.9,
    imagem: require('../../assets/images/fotosApp/48.webp'),
  },
];

export default function Home() {
  const router = useRouter();
  const { carrinho, adicionar } = useCarrinho();
  const { toggleFavorito, isFavorito } = useFavoritos();

  const adicionarAoCarrinho = (produto: ProdutoLocal) => {
    adicionar({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      imagem: produto.imagem, // <- Corrigido aqui
    });
    Alert.alert('Adicionado!', `${produto.nome} foi adicionado ao carrinho.`);
  };

  const renderItem = ({ item }: { item: ProdutoLocal }) => (
    <View style={styles.card}>
      <Image source={item.imagem} style={styles.imagem} />
      <View style={styles.info}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.preco}>R${item.preco.toFixed(2)}</Text>
      </View>
      <View style={styles.icones}>
        <TouchableOpacity onPress={() => toggleFavorito(item)}>
          <Ionicons
            name={isFavorito(item.id) ? 'heart' : 'heart-outline'}
            size={24}
            color="red"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => adicionarAoCarrinho(item)}>
          <Ionicons name="cart" size={24} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🎱 𝑅𝒜𝑅𝐼𝒟𝒜𝒟𝐸</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={renderItem}
        columnWrapperStyle={styles.linha}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      <TouchableOpacity
        style={styles.botaoCarrinho}
        onPress={() => router.push('/carrinho')}
      >
        <Text style={styles.botaoCarrinhoTexto}>
          🛒 Ver Carrinho ({carrinho.length})
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const largura = Dimensions.get('window').width;
const tamanhoCard = (largura - 60) / 2;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  linha: { justifyContent: 'space-between' },
  card: {
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
    width: tamanhoCard,
    alignItems: 'center',
  },
  imagem: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 10,
  },
  info: { alignItems: 'center', marginBottom: 10 },
  nome: { fontSize: 16, fontWeight: '600' },
  preco: { fontSize: 14, color: '#555' },
  icones: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '60%',
  },
  botaoCarrinho: {
    backgroundColor: '#008080',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  botaoCarrinhoTexto: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
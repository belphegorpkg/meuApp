import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert, Image } from 'react-native';
import { useCarrinho } from '../../contexts/CarrinhoContext';
import { useRouter } from 'expo-router';

export default function Carrinho() {
  const { carrinho, remover, limpar } = useCarrinho();
  const router = useRouter();

  const calcularTotal = (): number => {
    return carrinho.reduce((total, produto) => total + produto.preco * produto.quantidade, 0);
  };

  const removerItem = (id: string) => {
    remover(id);
    Alert.alert('Removido!', 'Uma unidade do item foi removida do carrinho.');
  };

  const confirmarLimpeza = () => {
    Alert.alert(
      'Limpar Carrinho',
      'Tem certeza que deseja remover todos os itens?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sim', onPress: limpar },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🛒 𝑪𝑨𝑹𝑹𝑰𝑵𝑯𝑶</Text>

      {carrinho.length === 0 ? (
        <Text style={styles.textoVazio}>O carrinho está vazio!</Text>
      ) : (
        <FlatList
          data={carrinho}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.itemCarrinho}>
              <Image source={item.imagem} style={styles.imagemProduto} />
              <View style={{ flex: 1 }}>
                <Text style={styles.nomeProduto}>{item.nome}</Text>
                <Text style={styles.precoProduto}>R${item.preco.toFixed(2)}</Text>
                <Text style={styles.quantidade}>Quantidade: {item.quantidade}</Text>
              </View>
              <TouchableOpacity
                style={styles.botaoRemover}
                onPress={() => removerItem(item.id)}
              >
                <Text style={styles.botaoTexto}>-1</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      {carrinho.length > 0 && (
        <>
          <Text style={styles.total}>Total: R${calcularTotal().toFixed(2)}</Text>

          <TouchableOpacity
            style={styles.botaoFinalizar}
            onPress={() => router.push('/checkout')}
          >
            <Text style={styles.botaoTexto}>Finalizar Compra</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoLimpar}
            onPress={confirmarLimpeza}
          >
            <Text style={styles.botaoTexto}>Limpar Carrinho</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  titulo: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  textoVazio: { textAlign: 'center', fontSize: 18, color: '#888' },
  itemCarrinho: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    marginBottom: 15,
  },
  imagemProduto: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 10,
  },
  nomeProduto: { fontSize: 18, fontWeight: '500' },
  precoProduto: { fontSize: 16, color: '#555' },
  quantidade: { fontSize: 14, color: '#666', marginTop: 4 },
  botaoRemover: {
    backgroundColor: '#FF6347',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    marginLeft: 10,
  },
  botaoTexto: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  total: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginTop: 20 },
  botaoFinalizar: {
    backgroundColor: '#008080',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  botaoLimpar: {
    backgroundColor: '#FF4500',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
});
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
  StyleSheet,
} from 'react-native';
import { useCarrinho } from '../../contexts/CarrinhoContext';
import { useAuth } from '../../contexts/AuthContext';
import { useRouter } from 'expo-router';
import { ImageSourcePropType } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import QRCode from 'react-native-qrcode-svg';

type Produto = {
  id: string;
  nome: string;
  preco: number;
  imagem: ImageSourcePropType;
  quantidade: number;
};

export default function Checkout() {
  const { carrinho, limpar } = useCarrinho();
  const { usuario } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [metodoPagamento, setMetodoPagamento] = useState<'pix' | 'credito' | 'debito' | null>(null);
  const [numeroCartao, setNumeroCartao] = useState('');
  const [nomeCartao, setNomeCartao] = useState('');
  const [validade, setValidade] = useState('');
  const [cvv, setCvv] = useState('');

  const calcularTotal = (): number => {
    return carrinho.reduce((total, produto) => total + produto.preco * produto.quantidade, 0);
  };

  const finalizarCompra = () => {
    if ((metodoPagamento === 'credito' || metodoPagamento === 'debito') &&
        (!numeroCartao || !nomeCartao || !validade || !cvv)) {
      alert('Preencha todos os campos do cartão');
      return;
    }

    alert(`Compra finalizada com sucesso, ${usuario?.nome || 'usuário'}! 🎉`);
    limpar();
    router.push('/');
  };

  const formatarValidade = (valor: string) => {
    let texto = valor.replace(/\D/g, '').slice(0, 4);
    if (texto.length >= 3) {
      texto = texto.replace(/(\d{2})(\d{1,2})/, '$1/$2');
    }
    return texto;
  };

  if (carrinho.length === 0) {
    return (
      <View style={[styles.container, { paddingBottom: insets.bottom + 30 }]}>
        <Text style={styles.titulo}>Finalizar Compra</Text>
        <Text style={styles.textoVazio}>O carrinho está vazio!</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={carrinho}
      keyExtractor={(item, index) => `${item.id}-${index}`}
      renderItem={({ item }: { item: Produto }) => (
        <View style={styles.itemCheckout}>
          <Image source={item.imagem} style={styles.imagemProduto} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.nomeProduto}>
              {item.nome} x{item.quantidade}
            </Text>
            <Text style={styles.precoProduto}>
              R${(item.preco * item.quantidade).toFixed(2)}
            </Text>
          </View>
        </View>
      )}
      ListHeaderComponent={
        <View>
          <Text style={styles.titulo}>Finalizar Compra</Text>
        </View>
      }
      ListFooterComponent={
        <View style={{ paddingBottom: insets.bottom + 100 }}>
          <Text style={styles.total}>Total: R${calcularTotal().toFixed(2)}</Text>

          <Text style={styles.subtitulo}>Escolha a forma de pagamento:</Text>
          <View style={styles.botoesPagamento}>
            <TouchableOpacity
              style={[styles.botaoMetodo, metodoPagamento === 'pix' && styles.botaoSelecionado]}
              onPress={() => setMetodoPagamento('pix')}
            >
              <Text style={styles.textoBotao}>Pix</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.botaoMetodo, metodoPagamento === 'credito' && styles.botaoSelecionado]}
              onPress={() => setMetodoPagamento('credito')}
            >
              <Text style={styles.textoBotao}>Cartão de Crédito</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.botaoMetodo, metodoPagamento === 'debito' && styles.botaoSelecionado]}
              onPress={() => setMetodoPagamento('debito')}
            >
              <Text style={styles.textoBotao}>Cartão de Débito</Text>
            </TouchableOpacity>
          </View>

          {metodoPagamento === 'pix' && (
            <View style={styles.qrContainer}>
              <Text style={styles.label}>Escaneie o QR Code:</Text>
              <QRCode value="chave-pix-123456" size={180} />
            </View>
          )}

          {(metodoPagamento === 'credito' || metodoPagamento === 'debito') && (
            <View style={styles.formulario}>
              <TextInput
                style={styles.input}
                placeholder="Número do Cartão (ex: 1234 5678 9012 3456)"
                placeholderTextColor="#666"
                keyboardType="numeric"
                value={numeroCartao}
                onChangeText={setNumeroCartao}
              />
              <TextInput
                style={styles.input}
                placeholder="Nome no Cartão"
                placeholderTextColor="#666"
                value={nomeCartao}
                onChangeText={setNomeCartao}
              />
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  placeholder="Validade (MM/AA)"
                  placeholderTextColor="#666"
                  value={validade}
                  onChangeText={(val) => setValidade(formatarValidade(val))}
                  keyboardType="numeric"
                />
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  placeholder="CVV"
                  placeholderTextColor="#666"
                  value={cvv}
                  onChangeText={setCvv}
                  keyboardType="numeric"
                  secureTextEntry
                />
              </View>
            </View>
          )}

          {metodoPagamento && (
            <TouchableOpacity style={styles.botaoFinalizar} onPress={finalizarCompra}>
              <Text style={styles.botaoTexto}>Finalizar Compra</Text>
            </TouchableOpacity>
          )}
        </View>
      }
      contentContainerStyle={{ padding: 20 }}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  titulo: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  subtitulo: { fontSize: 18, fontWeight: '700', marginTop: 20 },
  textoVazio: { textAlign: 'center', fontSize: 18, color: '#888' },
  itemCheckout: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  imagemProduto: { width: 70, height: 70, borderRadius: 8, resizeMode: 'cover' },
  nomeProduto: { fontSize: 16, fontWeight: '600' },
  precoProduto: { fontSize: 14, fontWeight: '600', color: '#333' },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },
  botoesPagamento: {
    flexDirection: 'column',
    gap: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  botaoMetodo: {
    backgroundColor: '#e0e0e0',
    padding: 12,
    borderRadius: 8,
    width: '100%',
  },
  botaoSelecionado: { backgroundColor: '#008080' },
  textoBotao: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
  qrContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  formulario: { marginTop: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    fontWeight: '600',
  },
  botaoFinalizar: {
    backgroundColor: '#008080',
    padding: 16,
    borderRadius: 8,
    marginTop: 30,
  },
  botaoTexto: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  label: { marginBottom: 10, fontSize: 16, fontWeight: '600' },
})
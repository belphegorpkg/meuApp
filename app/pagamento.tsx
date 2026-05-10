import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import QRCode from 'react-native-qrcode-svg';

export default function Pagamento() {
  const router = useRouter();
  const [metodo, setMetodo] = useState<'pix' | 'credito' | 'debito' | null>(null);

  const [nome, setNome] = useState('');
  const [numero, setNumero] = useState('');
  const [validade, setValidade] = useState('');
  const [cvv, setCvv] = useState('');

  const confirmarPagamento = () => {
    if (metodo === 'credito' || metodo === 'debito') {
      if (!nome || !numero || !validade || !cvv) {
        alert('Preencha todos os dados do cartão.');
        return;
      }
      if (numero.length < 16 || cvv.length < 3 || !validade.includes('/')) {
        alert('Dados do cartão inválidos.');
        return;
      }
    }

    alert('Pagamento confirmado!');
    router.replace('/(tabs)');
  };

  const renderFormularioCartao = () => (
    <View style={styles.formulario}>
      <TextInput
        style={styles.input}
        placeholder="Nome no Cartão"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Número do Cartão"
        keyboardType="numeric"
        maxLength={16}
        value={numero}
        onChangeText={setNumero}
      />
      <View style={styles.linha}>
        <TextInput
          style={[styles.input, { flex: 1, marginRight: 8 }]}
          placeholder="Validade (MM/AA)"
          maxLength={5}
          value={validade}
          onChangeText={setValidade}
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="CVV"
          maxLength={3}
          secureTextEntry
          keyboardType="numeric"
          value={cvv}
          onChangeText={setCvv}
        />
      </View>
    </View>
  );

  const renderConteudo = () => {
    switch (metodo) {
      case 'pix':
        return (
          <View style={styles.conteudo}>
            <Text style={styles.texto}>Escaneie o QR Code abaixo para pagar via Pix:</Text>
            <QRCode value="chave-pix-ficticia@pagamento.com" size={200} />
          </View>
        );
      case 'credito':
      case 'debito':
        return (
          <View style={styles.conteudo}>
            <Text style={styles.texto}>Insira os dados do cartão:</Text>
            {renderFormularioCartao()}
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🧾 Tela de Pagamento</Text>

      <View style={styles.botoes}>
        <TouchableOpacity
          style={[styles.botao, metodo === 'pix' && styles.selecionado]}
          onPress={() => setMetodo('pix')}
        >
          <Text style={styles.textoBotao}>Pix</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.botao, metodo === 'credito' && styles.selecionado]}
          onPress={() => setMetodo('credito')}
        >
          <Text style={styles.textoBotao}>Cartão de Crédito</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.botao, metodo === 'debito' && styles.selecionado]}
          onPress={() => setMetodo('debito')}
        >
          <Text style={styles.textoBotao}>Cartão de Débito</Text>
        </TouchableOpacity>
      </View>

      {renderConteudo()}

      {metodo && (
        <TouchableOpacity style={styles.finalizar} onPress={confirmarPagamento}>
          <Text style={styles.finalizarTexto}>Confirmar Pagamento</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    flexWrap: 'wrap',
    gap: 10,
  },
  botao: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#eee',
    borderRadius: 10,
    marginBottom: 10,
  },
  selecionado: {
    backgroundColor: '#4caf50',
  },
  textoBotao: {
    fontSize: 16,
    color: '#000',
  },
  conteudo: {
    alignItems: 'center',
    marginBottom: 20,
  },
  texto: {
    fontSize: 16,
    marginBottom: 10,
    textAlign: 'center',
  },
  finalizar: {
    backgroundColor: '#000',
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  finalizarTexto: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  formulario: {
    width: '100%',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  linha: {
    flexDirection: 'row',
  },
});
import React from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function CadastroContatoScreen({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Cadastro de Contato</Text>

      <TextInput placeholder="Nome" style={{ borderWidth: 1, marginBottom: 10 }} />
      <TextInput placeholder="Email" style={{ borderWidth: 1, marginBottom: 10 }} />
      <TextInput placeholder="Telefone" style={{ borderWidth: 1, marginBottom: 10 }} />

      <Button title="Salvar" onPress={() => navigation.goBack()} />
    </View>
  );
}
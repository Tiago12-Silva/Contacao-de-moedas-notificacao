import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import auth from '../firebaseConfig/auth'; 

export default function CadastroUsuarioScreen({ navigation }) {

  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function cadastrar() {

    if (!email || !senha) {
      alert("Preencha email e senha!");
      return;
    }

    if (senha.length < 6) {
      alert("A senha deve ter pelo menos 6 caracteres");
      return;
    }

    createUserWithEmailAndPassword(auth, email, senha)
      .then((userCredential) => {
        console.log("Usuário criado:", userCredential.user.email);
        alert("Cadastro realizado com sucesso!");

        // 🔥 CORREÇÃO AQUI
        navigation.replace("Login");

      })
      .catch((error) => {
        console.log("ERRO COMPLETO:", error);
        alert(error.code + " - " + error.message);
      });
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Cadastro de Usuários</Text>

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="CPF"
        value={cpf}
        onChangeText={setCpf}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button title="Salvar" onPress={cadastrar} />
    </View>
  );
}
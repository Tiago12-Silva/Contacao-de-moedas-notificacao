import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import auth from '../firebaseConfig/auth';

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function fazerLogin() {
    signInWithEmailAndPassword(auth, email, senha)
      .then((userCredential) => {
        console.log("Logado:", userCredential.user.email);
        navigation.replace('Lista'); // 🔥 IMPORTANTE
      })
      .catch((error) => {
        alert(error.message);
      });
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>Login</Text>

      <TextInput
        placeholder="email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button title="Entrar" onPress={fazerLogin} />

      <Button
        title="Cadastre-se"
        onPress={() => navigation.navigate('CadastroUsuario')}
      />
    </View>
  );
}
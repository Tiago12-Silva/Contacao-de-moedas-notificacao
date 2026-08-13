import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import Constants from "expo-constants";

import LoginScreen from "./screens/LoginScreen";
import CadastroUsuarioScreen from "./screens/CadastroUsuarioScreen";
import ListaScreen from "./screens/ListaScreen";
import CadastroContatoScreen from "./screens/CadastroContatoScreen";
import EditarContatoScreen from "./screens/EditarContatoScreen";

const Stack = createNativeStackNavigator();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [token, setToken] = useState("");
  const [erro, setErro] = useState("");
  const [status, setStatus] = useState("Iniciando...");

  useEffect(() => {
    obterToken();
  }, []);

  async function obterToken() {
    try {
      setStatus("Verificando dispositivo...");

      if (!Device.isDevice) {
        setErro("Use um dispositivo físico.");
        return;
      }

      setStatus("Solicitando permissões...");

      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();

      let finalStatus = existingStatus;

      if (existingStatus !== "granted") {
        const { status } =
          await Notifications.requestPermissionsAsync();

        finalStatus = status;
      }

      if (finalStatus !== "granted") {
        setErro("Permissão de notificação negada.");
        return;
      }

      const projectId =
        Constants?.expoConfig?.extra?.eas?.projectId ||
        Constants?.easConfig?.projectId;

      if (!projectId) {
        setErro("ProjectId não encontrado. Verifique o app.json.");
        return;
      }

      setStatus("Token obtido com sucesso!");

      const pushToken = await Notifications.getExpoPushTokenAsync({
        projectId,
      });

      setToken(pushToken.data);

      console.log("==================================");
      console.log("EXPO PUSH TOKEN:");
      console.log(pushToken.data);
      console.log("==================================");
    } catch (e) {
      console.log(e);
      setErro(JSON.stringify(e, null, 2));
    }
  }

  return (
    <>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">

          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="CadastroUsuario"
            component={CadastroUsuarioScreen}
            options={{ title: "Cadastro" }}
          />

          <Stack.Screen
            name="Lista"
            component={ListaScreen}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="CadastroContato"
            component={CadastroContatoScreen}
            options={{ title: "Novo Contato" }}
          />

          <Stack.Screen
            name="EditarContato"
            component={EditarContatoScreen}
            options={{ title: "Editar Contato" }}
          />

        </Stack.Navigator>
      </NavigationContainer>

      {/* Exibe o token sobre o aplicativo */}
      <View style={styles.tokenBox}>
        <Text style={styles.status}>{status}</Text>

        {token ? (
          <Text selectable style={styles.token}>
            {token}
          </Text>
        ) : null}

        {erro ? (
          <Text style={styles.erro}>{erro}</Text>
        ) : null}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  tokenBox: {
    position: "absolute",
    bottom: 20,
    left: 10,
    right: 10,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    elevation: 5,
  },
  status: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  token: {
    fontSize: 10,
  },
  erro: {
    color: "red",
    marginTop: 5,
    fontSize: 10,
  },
});
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from 'react-native';

export default function ListaScreen() {
  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarCotacoes() {
    try {
      setLoading(true);
      const response = await fetch('https://economia.awesomeapi.com.br/json/all');
      const json = await response.json();

      setDados({
        usd: json.USD,
        eur: json.EUR,
        data: new Date().toLocaleString()
      });

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    buscarCotacoes();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  return (
    <View style={styles.container}>
      
      <Text style={styles.titulo}>Conversor de Moedas Pro</Text>

      <View style={styles.cardTop}>
        <Text style={styles.subtitulo}>Cotação Atual</Text>
        <Text style={styles.data}>Atualizado: {dados?.data}</Text>
      </View>

      {dados && (
        <>
          {/* USD */}
          <View style={styles.card}>
            <View style={styles.linha}>
              <Image 
                source={{ uri: "https://flagcdn.com/w80/us.png" }} 
                style={styles.bandeira}
              />
              <Text style={styles.moeda}>USD / BRL</Text>
            </View>

            <Text style={styles.valor}>
              R$ {parseFloat(dados.usd.bid).toFixed(2)}
            </Text>
          </View>

          {/* EUR */}
          <View style={styles.card}>
            <View style={styles.linha}>
              <Image 
                source={{ uri: "https://flagcdn.com/w80/eu.png" }} 
                style={styles.bandeira}
              />
              <Text style={styles.moeda}>EUR / BRL</Text>
            </View>

            <Text style={styles.valor}>
              R$ {parseFloat(dados.eur.bid).toFixed(2)}
            </Text>
          </View>
        </>
      )}

      <TouchableOpacity style={styles.botao} onPress={buscarCotacoes}>
        <Text style={styles.botaoTexto}>Atualizar Cotações</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#2E3A8C"
  },

  titulo: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20
  },

  cardTop: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15
  },

  subtitulo: {
    fontWeight: "bold",
    fontSize: 16
  },

  data: {
    fontSize: 12,
    color: "#666"
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  linha: {
    flexDirection: "row",
    alignItems: "center"
  },

  bandeira: {
    width: 32,
    height: 24,
    marginRight: 10,
    borderRadius: 4
  },

  moeda: {
    fontSize: 16,
    fontWeight: "bold"
  },

  valor: {
    fontSize: 18,
    fontWeight: "bold"
  },

  botao: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center"
  },

  botaoTexto: {
    color: "#fff",
    fontWeight: "bold"
  }
});
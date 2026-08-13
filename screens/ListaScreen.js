import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Image, ScrollView } from 'react-native';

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
        gbp: json.GBP,
        ars: json.ARS,
        cad: json.CAD,
        jpy: json.JPY,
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
    <ScrollView style={styles.container}>

      <Text style={styles.titulo}>Cotações de moedas</Text>

      <View style={styles.cardTop}>
        <Text style={styles.subtitulo}>Cotação Atual</Text>
        <Text style={styles.data}>Atualizado: {dados?.data}</Text>
      </View>

      {dados && (
        <>
          {[
            { nome: "USD / BRL", valor: dados.usd, flag: "https://flagcdn.com/w80/us.png" },
            { nome: "EUR / BRL", valor: dados.eur, flag: "https://flagcdn.com/w80/eu.png" },
            { nome: "GBP / BRL", valor: dados.gbp, flag: "https://flagcdn.com/w80/gb.png" },
            { nome: "ARS / BRL", valor: dados.ars, flag: "https://flagcdn.com/w80/ar.png" },
            { nome: "CAD / BRL", valor: dados.cad, flag: "https://flagcdn.com/w80/ca.png" },
            { nome: "JPY / BRL", valor: dados.jpy, flag: "https://flagcdn.com/w80/jp.png" }
          ].map((item, index) => {

            if (!item.valor) return null;

            const variacao = parseFloat(item.valor.pctChange);

            return (
              <View key={index} style={styles.card}>

                <View style={styles.linha}>
                  <Image source={{ uri: item.flag }} style={styles.bandeira} />
                  <Text style={styles.moeda}>{item.nome}</Text>
                </View>

                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.valor}>
                    R$ {parseFloat(item.valor.bid).toFixed(2)}
                  </Text>

                  <Text style={{ color: variacao >= 0 ? "green" : "red" }}>
                    {variacao >= 0 ? "▲" : "▼"} {variacao.toFixed(2)}%
                  </Text>
                </View>

              </View>
            );
          })}
        </>
      )}

      <TouchableOpacity style={styles.botao} onPress={buscarCotacoes}>
        <Text style={styles.botaoTexto}>Atualizar Cotações</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#2E3A8C",
    minHeight: "100vh"
  },

  titulo: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15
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
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5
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
    borderRadius: 30,
    marginTop: 20,
    alignItems: "center"
  },

  botaoTexto: {
    color: "#fff",
    fontWeight: "bold"
  }
});
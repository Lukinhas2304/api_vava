import { StyleSheet, Text, View, TouchableOpacity, TextInput, Image, FlatList, ScrollView } from 'react-native';
import Cabecalho from '../../componentes/cabecalho/index';
import Pesquisa from '../../componentes/pesquisa/index';
import Banner from '../../componentes/banner/index';
import CardMovies from '../../componentes/cardsFilmes/index';
import styles from './style';
import Filmes from '../../../data/movie';
import { useState } from 'react';
import { useEffect } from 'react';

export default function Home() {
  const [vava, setValorant] = useState([]);

   useEffect(() => {
    async function buscarPersonagens() {
      try {
        const response = await fetch('https://valorant-api.com/v1/agents');
        const data = await response.json();
        console.log(data.data)
        setValorant(data.data);
      } catch (error) {
        console.error("Erro busca:", error);
      }
    }
    buscarPersonagens();
  }, []);

  return (
    <ScrollView style={styles.scrollcont}>
      <View style={styles.container}>

        <Cabecalho />

        <Pesquisa />

        <Banner />

        <View style={{ width: "90%", height: "100%" }}>
          <Text style={styles.textBanner1}> AGENTES E FUNÇÕES </Text>
          <FlatList
            showsHorizontalScrollIndicator={false}
            horizontal={true}
            data={vava}
            keyExtactor={(item) => item.id}
            renderItem={({ item }) => (


              <CardMovies nome={item.displayName} imagem={item.fullPortrait} funcao={item.role.displayName} descricao={item.description
}/>

            )}
          />
        </View>

  
      </View>
    </ScrollView>
  )
}

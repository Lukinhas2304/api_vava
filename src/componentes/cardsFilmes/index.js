import React from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import styles from './styles';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
 
export default function CardMovies({ nome, imagem, funcao, descricao}) {
    const navigation = useNavigation();
 
    return (
<View>
    <LinearGradient
        colors={['#FA404E', '#25070dff']}
        style={styles.cardcss} // aplica tamanho do card
        >
    
      <TouchableOpacity
        style={styles.Filmes}
        onPress={() =>
          navigation.navigate('Detalhes', { nome, imagem, funcao, descricao })
        }
      >
        <Image style={styles.images} source={{ uri: `${imagem}` }} />
        <Text style={styles.titulo}>{nome}</Text>
        <Text style={styles.titulo}>{funcao}</Text>
      </TouchableOpacity>
     
    </LinearGradient>
 </View>
    );
}
 
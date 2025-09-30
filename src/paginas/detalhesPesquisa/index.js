import { useNavigation } from "@react-navigation/native";
import { useRoute } from "@react-navigation/native";
import {ScrollView, View, Text, Image} from "react-native";
import styles from "./style";

export default function DetalhesPesquisa(){
    const route = useRoute();
    const navigation = useNavigation();
    const { personagem } = route.params;
    return(
        <ScrollView>
        <View style = {styles.viewContainer}>
       
        <View style = {styles.viewCard}>
              <Image style = {styles.images} source = {{uri:(`${route.params.imagem}`)}}/>
              <Text style ={styles.titulo}> {personagem.nome}</Text>
            <Text style ={styles.textNota}> {personagem.funcao} </Text>
        
        </View>
            <View style = {styles.sinopseCont}>
                <Text style = {styles.sinopseT}>SINOPSE</Text>
                <Text style = {styles.sinopse}>{personagem.description}</Text>
            </View>
          
        </View>
        </ScrollView>
    )
}
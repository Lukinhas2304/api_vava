import { useNavigation } from "@react-navigation/native";
import { useRoute } from "@react-navigation/native";
import { ScrollView, View, Text, TouchableOpacity, Image } from "react-native";
import { LinearGradient } from 'expo-linear-gradient'; // compatível com web
import styles from "./style.js";

export default function Detalhes() {
    const route = useRoute();
    const navigation = useNavigation();

    return (
        <ScrollView>
            {/* Gradiente aplicado apenas no container */}
         <LinearGradient
    colors={['#FA404E', '#660000ff', '#000000']} // vermelho no topo, preto no final
    locations={[0, 0.7, 1]} // controla onde cada cor começa
    start={{ x: 0.5, y: 0 }} // topo central
    end={{ x: 0.5, y: 1 }}   // final central (embaixo)
    style={styles.viewContainer}
>

                {/* Card */}
                <View style={styles.viewCard}>
                    <Image style={styles.images} source={{ uri: route.params.imagem }} />
                    <Text style={styles.titulo}>{route.params.nome}</Text>
                    <Text style={styles.textNota}>{route.params.funcao}</Text>
                </View>

                {/* Sinopse */}
                <View style={styles.sinopseCont}>
                    <Text style={styles.sinopseT}>DESCRIÇÃO</Text>
                    <Text style={styles.sinopse}>{route.params.descricao}</Text>
                </View>

                {/* Botão */}
                <View style={styles.MainButton}>
                    <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
                        <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16, fontFamily: 'Arial' }}>
                            Página Inicial
                        </Text>
                    </TouchableOpacity>
                </View>

            </LinearGradient>
        </ScrollView>
    );
}

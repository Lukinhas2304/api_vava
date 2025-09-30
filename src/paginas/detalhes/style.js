import { StyleSheet } from "react-native";
import { Button } from "react-native-web";

const styles = StyleSheet.create({

    viewCard:{
        backgroundColor: '#000000',
        height: 500,
        width: 300,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center', 
        borderRadius: 20,  
        marginTop: 35,
        marginBottom: 20,
    },

    viewContainer: {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor:  '#ff3445ff'
    },
    images:{
        width: 250,
        height: 360,
        borderRadius: 8,
    },
    
    titulo:{
        fontSize: 24,
        color:'white',
        fontWeight: 600,
        marginTop: 15
    },
    textNota:{
        color: 'rgba(255, 0, 0, 1)',
        fontSize: 16,
        textAlign: 'center'
    },
    sinopseCont:{
        marginTop: 25,
        fontSize: 10,
        backgroundColor: '#000000',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center', 
        textAlign: 'center',
        height: 'auto',
        width: 350,
        borderRadius: 30,
        paddingBottom: 10,
        paddingLeft: 5,
        paddingRight: 5,
    },


    sinopseT:    {
        color: 'white',
        fontSize: 30,
        marginTop: 20,
        marginBottom: 5,
        fontWeight: 'bold'  
    },
    sinopse:    {
        color: 'white',
        marginTop: 30,
        marginBottom: 30,
        textAlign: 'center',    
        fontSize: 20
    },
    MainButton:    {
        backgroundColor: 'black',
        borderRadius:25,
        marginTop: 30,
        alignItems:'center',
      
    },
    button: {
        fontSize: 16,
        fontWeight: 'bold',
        padding: 13,
        fontFamily: "Arial"
    
    }
})

export default styles;


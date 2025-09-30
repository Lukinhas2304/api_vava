import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container :{
    display:'flex',
    flexDirection:'column',
    alignItems:'center'
   },
    scrollcont :{
      width:'auto',
      height:'auto',
      backgroundColor:'#0a0d14ff',
      marginBottom: -500  
    },
    containerView:{
        display:'flex',
        flexDirecrion:'column',
        alignItems:'center'
    },
    textBanner: {
      fontSize: 30,
      color: "white",
      fontWeight: 'bold',
      marginTop: -50,
      
    },
    textBanner1: {
      fontSize: 30,
      color: "white",
      fontWeight: 'bold',
      marginTop: 50,
      textAlign: "center"
    },
    textBanner2: {
      fontSize: 30,
      color: "white",
      fontWeight: 'bold',
      marginTop: -20
    }
  });

  export default styles;
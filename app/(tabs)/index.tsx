import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>

      <Text style={styles.content}>Expo 1st Screen.</Text>
      <Text>hi</Text>
    
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center", 
      //backgroundColor: "blue",
    },
    content: {
      fontSize: 52,



    }
    

})
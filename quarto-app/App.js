/*Atividade PAMII 07/04
Feito por Luis Gustavo E Matheus Rowe
*/ 
import { useEffect, useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    buscarDogs();
  }, []);

  function buscarDogs() {
    fetch("https://dog.ceo/api/breeds/image/random")
      .then((response) => response.json())
      .then((json) => setData(json));
  }

  return (
    <View style={styles.principal}>
      <Text style={styles.texto}>Troca Imagem de Cachorros🐶!{"\n"}App feito por: Luis Gustavo & Matheus Rowe 3°DS AMS</Text>

      <View style={styles.grid}>
        <View style={styles.box1}>
          <Image style={styles.img} source={{ uri: data.message }} />
          <TouchableOpacity style={styles.btn} onPress={buscarDogs}>
            <Text style={styles.btnTexto}>Trocar Imagem</Text>
          </TouchableOpacity>
           <Text style={{fontSize: 18, fontWeight: "bold", color:"#fff"}}>© 2026 App Troca Imagem. All rights reserved.</Text>  
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  principal: {
    flex: 1,
    backgroundColor: "#5e5e5e",
  },
  texto: {
    fontSize: 20,
    fontWeight: "bold",
    padding: 20,
    color: "#fff",
    textAlign: "center",
    backgroundColor: "#323030",
  },
  grid: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap", // permite quebrar linha
  },
  box1: {
    width: "100%", // 2 por linha
    height: "100%", // 2 linhas
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    backgroundColor: "#403838ff",
  },
  btn: {
    backgroundColor: "#ffffffff",
    padding: 10,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#000",
  },
  btnTexto: {
    fontWeight: "bold",
    color: "#000000ff",
  },
  img: {
    width: 450,
    height: 500,
    borderRadius: 15,
    marginBottom: 10,
    borderWidth: 5,
  },
});

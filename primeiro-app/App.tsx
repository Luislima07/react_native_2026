import { useState } from 'react';
import { StyleSheet, Text, View,Button } from 'react-native';

export default function App() {

  const [mensagem, setMensagem] = useState("Bem-vindo ao Projeto da aula 01");
  function mudarMensgem() {
    if (mensagem === "Bem-vindo ao Projeto da aula 01"){
      setMensagem("Parabéns! Você conseguiu clicar no botão!");
  } 
  else {
    setMensagem("Bem-vindo ao Projeto da aula 01")
  }
  }
  interface User{
      name: string;
      id: number;
    }
  const user1: User = {
      name: "Luis Gustavo",
      id: 0
    }
  const user2: User = {
      name: "Mathues Rowe",
      id: 0
    }
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Título</Text>
      </View>
      <Text style={styles.descripiton}>{mensagem}!</Text>
      <Button title="clique para mudar a mensgaem!" onPress={() => mudarMensgem()} />
      <Text style={styles.descripiton}>App feito por: {user1.name} & {user2.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#fff",
    textAlign: "center"
  },
  descripiton: {
    fontSize: 20,
    marginBottom: 20,
    color: "#fff",
  },
});

import { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  let [count, setCount] = useState(0);
  const [mensagem, setMensagem] = useState("");

  function handleAddCount(){
    count += 1 
    setCount(count)
    if (count >= 15 ) {
      setMensagem("Você clicou muitas vezes!")
    }if (count <= -15) {
      setMensagem("Você clicou muitas vezes!")
    }
  }
    function handleRemoveCount(){
    count -= 1 
      setCount(count)
         if (count <= -15) {
      setMensagem("Você clicou muitas vezes!")
    }
  }
  function handleResetar() {
    setCount(0);
    setMensagem("");
  }


  return (
    <View style={styles.container}>
      <Text style={{fontSize: 22, fontWeight: "bold", color: "#fff"}}>Contador React</Text>
    

        {count < 0 ? (

          <Text style={{ color: "#FF0000", fontSize: 22 }}>{count}</Text>
      ) : (
        <Text style={{color: "#00FF00", fontSize: 22}}>{count}</Text>

      )}
      <View style={styles.button}>
        <Button title='Somar +1' onPress={handleAddCount}/>
        <Button title='Somar -1' onPress={handleRemoveCount}/>
        <Button title='Resetar' onPress={handleResetar}/>
      </View>

      <Text style={{fontSize: 18, fontWeight: "bold", color:"#fff"}}>{mensagem}</Text>
      <Text style={{fontSize: 18, fontWeight: "bold", color:"#fff"}}>App feito por: Luis Gustavo E Matheus Rowe</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5
  },
  contador: {
        

  },
  button: {
    width: 100,
    borderRadius: 50,
    paddingBottom: 10,
    gap: 5
  }
});

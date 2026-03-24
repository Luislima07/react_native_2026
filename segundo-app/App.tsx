/* Aula 24/03 - PAM II 
App Contador
Feito por Luis Gustavo Lima & Matheus Rowe - 3°DS AMS
*/
import { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  let [count, setCount] = useState(0);
  const [mensagem, setMensagem] = useState("");

  function handleAddCount(){ //Função para adicionar +1 ao contador 
    while (count < 10) {//Enquanto o contador for menor que 10, cada clique soma -1 ao contador e para até o próximo clique
      count += 1 
      break;
    }
    setCount(count)
    if (count == 10 ) { //Caso o contador chegue ao 10, a mensagem "Você clicou muitas vezes!" aparece 
      setMensagem("Você clicou muitas vezes!")
    } if (count == 0) { //Quando o Contador é definido no zero pelo botão de adicionar +1, a mensagem "Você clicou muitas vezes!" desaparece
      setMensagem("")
    }
  }
    function handleRemoveCount(){ //Função de remover -1 ao contador 
      while (count > -10) { //Enquanto o contador for maior que -10, cada clique soma -1 ao contador e para até o próximo clique
        count -= 1 
        break;
    }
      setCount(count)
         if (count == -10) { //Caso o contador chegue ao -10, a mensagem "Você clicou muitas vezes!" aparece
           setMensagem("Você clicou muitas vezes!")
      }if (count == 0) { //Quando o Contador é definido no zero pelo botão de remover -1, a mensagem "Você clicou muitas vezes!" desaparece
      setMensagem("")
    }
    }
  function handleResetar() { //Função para resetar o contador para 0
    setCount(0);
    setMensagem("");
  }


  return (
    <View style={styles.container}>
      <Text style={{fontSize: 22, fontWeight: "bold", color: "#fff"}}>Contador React</Text> {/*Título e autores do app */} 
      <Text style={{fontSize: 18, fontWeight: "bold", color:"#fff"}}>App feito por: Luis Gustavo E Matheus Rowe</Text>
    

        {count < 0 ? ( /* Caso o contador esteja <0 a cor do texto fica vermlho, se não o texto continua ver*/

          <Text style={{ color: "#FF0000", fontSize: 22 }}>{count}</Text>
      ) : (
        <Text style={{color: "#00FF00", fontSize: 22}}>{count}</Text>

      )}
      <View style={styles.button}> {/*Botões de Somar +1 ao contador, Somar -1 ao Contador e botão de reset para 0 */}
        <Button title='Somar +1' onPress={handleAddCount}/> 
        <Button title='Somar -1' onPress={handleRemoveCount}/>
        <Button title='Resetar' onPress={handleResetar}/>
      </View>

      <Text style={{ fontSize: 18, fontWeight: "bold", color: "#fff" }}>{mensagem}</Text>
      <Text style={{fontSize: 18, fontWeight: "bold", color:"#fff"}}>© 2026 App Contador. All rights reserved.</Text>
    </View>
  );
}

const styles = StyleSheet.create({ //Estilos
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5
  },
  button: {
    width: 100,
    borderRadius: 50,
    paddingBottom: 10,
    gap: 5
  }
});

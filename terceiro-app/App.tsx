/*Atividade PAMII 07/04
Feito por Luis Gustavo E Matheus Rowe
*/ 


import React, { useEffect, useState } from 'react';
import {View, FlatList, StyleSheet, Text, StatusBar} from 'react-native';

interface Item {
  id: Int16Array,
  name: string
}

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    buscarUsuarios();
})

  function buscarUsuarios() {
    try {
       fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(json => setData(json)) 
    
    } catch (e) {
      console.log("Erro ao puxar os dados" + e);
  }
}



  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de usuários</Text>
      <Text>App feito por: Luis Gustavo & Matheus Rowe 3°DS AMS</Text>

      <FlatList
        data={data}
        keyExtractor={( Item ) => Item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.text}>Nome:  {item.name}</Text>
            <Text>Email: {item.email}</Text>
            <Text>Cidade: {item.address.city}</Text>
          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
    item: {
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderWidth: 2
  },  title: {
    fontSize: 32,
  }, text: {
       fontWeight: "bold",
  }
});

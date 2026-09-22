import { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [nome, setNome] = useState("Arthur");
  const [endereco, setEndereco] = useState(
    "Av. Barata Ribeiro, 410 - Vila Prudente de Moraes, Itu - SP, 13306-220",
  );
  const [latitude, setLatitude] = useState("-23.287439539301637");
  const [longitude, setLongitude] = useState("-47.29017310689844");
  const [usuarioEditando, setUsuarioEditando] = useState(null);

  const editarUsuario = (usuario) => {
    setUsuarioEditando(usuario.id);
    setNome(usuario.name);
    setEndereco(usuario.address.street);
    setLatitude(usuario.latitude);
    setLongitude(usuario.longitude);
  };

  const adicionarUsuario = () => {
    if (!nome.trim() || !endereco.trim()) {
      window.alert("Atenção!", "Por favor, preencha o nome e o endereço.");
      return;
    }

    const novoUsuario = {
      id: Date.now().toString(), // Garante uma chave única para a lista
      name: nome,
      address: {
        street: endereco,
        suite: "",
        city: "",
      },
      latitude: latitude,
      longitude: longitude,
    };
    setUsuarios([novoUsuario, ...usuarios]); // Adiciona o novo usuário no topo da lista
    setNome("");
    setEndereco("");
    setLatitude("");
    setLongitude("");
  };
  const deletarUsuario = async (id) => {
    const confirmar = window.confirm(
      "Deletar usuário?\n\nEssa ação não pode ser desfeita.",
    );

    if (!confirmar) {
      return;
    }

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
          method: "DELETE",
        },
      );

      if (response.ok) {
        // Remove o usuário da lista
        setUsuarios((usuariosAtuais) =>
          usuariosAtuais.filter(
            (usuario) => usuario.id.toString() !== id.toString(),
          ),
        );

        // Limpa o formulário caso esteja editando esse usuário
        if (usuarioEditando?.toString() === id.toString()) {
          setUsuarioEditando(null);
          setNome("");
          setEndereco("");
          setLatitude("");
          setLongitude("");
        }

        window.alert("Usuário excluído com sucesso!");
      } else {
        window.alert("Erro ao excluir o usuário.");
      }
    } catch (error) {
      console.error("Erro ao excluir usuário:", error);
      window.alert("Ocorreu um erro ao excluir o usuário.");
    }
  };

  const abrirMapa = async (latitude, longitude) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}` 
    
    // Verifica se o dispositivo suporta o link
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      window.alert(`Não foi possível abrir o link: ${url}`);
    }
  }

  const salvarEdicao = async () => {
    if (!nome.trim() || !endereco.trim()) {
      window.alert("Atenção!\n\nPor favor, preencha o nome e o endereço.");
      return;
    }

    try {
      // Atualiza imediatamente o usuário na lista
      setUsuarios((usuariosAtuais) =>
        usuariosAtuais.map((usuario) =>
          usuario.id.toString() === usuarioEditando.toString()
            ? {
                ...usuario,
                name: nome,
                address: {
                  ...usuario.address,
                  street: endereco,
                },
                latitude: latitude,
                longitude: longitude,
              }
            : usuario,
        ),
      );

      // Verifica se é um usuário original da API
      const idNumerico = Number(usuarioEditando);

      if (idNumerico >= 1 && idNumerico <= 10) {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${usuarioEditando}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name: nome,
              address: {
                street: endereco,
                suite: "",
                city: "",
                latitude: latitude,
                longitude: longitude
              },
            }),
          },
        );

        if (!response.ok) {
          throw new Error("Erro ao atualizar usuário na API.");
        }
      }

      // Limpa o formulário
      setNome("");
      setEndereco("");
      setUsuarioEditando(null);

      window.alert("Usuário atualizado com sucesso!");
    } catch (error) {
      console.error("Erro ao editar usuário:", error);
      window.alert("Ocorreu um erro ao editar o usuário.");
    }
  };

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsuarios(data);
        setCarregando(false);
      })
      .catch((error) => {
        console.error("Erro ao buscar dados:", error);
        setCarregando(false);
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Sistema de Cadastro</Text>
      <Text style={styles.titulo}>
        © 2026 Luis Gustavo Lima 3°DS AMS. Todos os direitos reservados. 18 de
        agosto de 2026.
      </Text>

      <View style={styles.form}>
        <Text style={styles.labelForm}>
          {usuarioEditando ? "Editar Usuário" : "Novo Usuário"}
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o Nome"
          placeholderTextColor="#999"
          value={nome}
          onChangeText={setNome}
        />
        <TextInput
          style={styles.input}
          placeholder="Digite o Endereço (Rua, Bairro, Cidade)"
          placeholderTextColor="#999"
          value={endereco}
          onChangeText={setEndereco}
        />
        <TextInput
          style={styles.input}
          placeholder="Digite a Latitude (Ex: -23.287439539301637)"
          placeholderTextColor="#999"
          value={latitude}
          onChangeText={setLatitude}
        />
        <TextInput
          style={styles.input}
          placeholder="Digite o Longitude (Ex: -47.29017310689844)"
          placeholderTextColor="#999"
          value={longitude}
          onChangeText={setLongitude}
        />
        <TouchableOpacity
          style={styles.botao}
          onPress={usuarioEditando ? salvarEdicao : adicionarUsuario}
          activeOpacity={0.8}
        >
          <Text style={styles.textoBotao}>
            {usuarioEditando ? "Salvar Alterações" : "Cadastrar Usuário"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.secaoLista}>
        <Text style={styles.tituloLista}>Usuários Registrados</Text>

        {carregando ? (
          <ActivityIndicator
            size="large"
            color="#0066cc"
            style={styles.loader}
          />
        ) : (
          <FlatList
            data={usuarios}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={styles.avatarContainer}>
                  <Text style={styles.avatarTexto}>{item.name.charAt(0)}</Text>
                </View>
                <View style={styles.infoContainer}>
                  <Text style={styles.nome}>{item.name}</Text>
                  <Text style={styles.endereco} numberOfLines={2}>
                    {item.address.street}
                    {item.address.suite ? `, ${item.address.suite}` : ""}
                    {item.address.city ? ` - ${item.address.city}` : ""}
                  </Text>
                  <Text style={styles.endereco}>{item.latitude}</Text>
                  <Text style={styles.endereco}>{item.longitude}</Text>
                </View>
                <View style={styles.acoes}>
                  <TouchableOpacity
                    onPress={() => editarUsuario(item)}
                    style={styles.botaoAcao}
                  >
                    <Ionicons name="create-outline" color="#0066cc" size={26} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => abrirMapa(item.latitude, item.longitude)}
                    style={styles.botaoAcao}
                  >
                    <Ionicons name="map" color="#00CC7E" size={26} />
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => deletarUsuario(item.id.toString())}
                    style={styles.botaoAcao}
                  >
                    <Ionicons name="trash-outline" color="red" size={26} />
                  </TouchableOpacity>
                </View>
              </View>
            )}
            style={styles.lista}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f9", // Fundo claro moderno e limpo
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1a1f2c",
    textAlign: "center",
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  form: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    // Sombras suaves para iOS e Android
    elevation: 4,
    shadowColor: "#1a1f2c",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  labelForm: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0066cc",
    textTransform: "uppercase",
    marginBottom: 14,
    letterSpacing: 1,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 10,
    paddingHorizontal: 16,
    marginBottom: 12,
    backgroundColor: "#f8fafc",
    fontSize: 15,
    color: "#334155",
  },
  botao: {
    backgroundColor: "#0066cc", // Azul profissional com boa legibilidade
    height: 48,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6,
  },
  textoBotao: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
  secaoLista: {
    flex: 1,
  },
  tituloLista: {
    fontSize: 16,
    fontWeight: "700",
    color: "#475569",
    marginBottom: 12,
  },
  lista: {
    flex: 1,
  },
  loader: {
    marginTop: 40,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#1a1f2c",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  avatarContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#e0f2fe",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  avatarTexto: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0369a1",
  },
  infoContainer: {
    flex: 1,
  },
  nome: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1e293b",
  },
  endereco: {
    fontSize: 13,
    color: "#64748b",
    marginTop: 2,
    lineHeight: 18,
  },
  acoes: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginLeft: 10,
  },

  botaoAcao: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f1f5f9",
  },
});

import { View, Text, StyleSheet, ActivityIndicator, ScrollView, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { getPokemonById, deletePokemon } from "../services/pokemonService";
import AppBar from "../components/AppBar";
import { Pokemon } from "../interfaces/Pokemon";
import { RootStackParamList } from "../types/navigation";

type DetailsScreenProps = NativeStackScreenProps<RootStackParamList, "Details">;

export default function DetailsScreen({ route, navigation }: DetailsScreenProps) {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPokemon();
  }, [route.params?.pokemonId]);

  const loadPokemon = async () => {
    try {
      setLoading(true);
      const data = await getPokemonById(route.params?.pokemonId || 1);
      setPokemon(data);
    } catch (error) {
      console.error("Erro ao carregar pokémon:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deletePokemon(pokemon?.id || 0);
      navigation.goBack();
    } catch (error) {
      console.error("Erro ao deletar pokémon:", error);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <AppBar title="Detalhes" />
        <ActivityIndicator size="large" color="#e63946" />
      </View>
    );
  }

  if (!pokemon) {
    return (
      <View style={styles.container}>
        <AppBar title="Detalhes" />
        <Text style={styles.error}>Pokémon não encontrado</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppBar title={pokemon.name} />
      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>Nome:</Text>
          <Text style={styles.value}>{pokemon.name}</Text>

          <Text style={styles.label}>Tipo:</Text>
          <Text style={styles.value}>{pokemon.type}</Text>

          <Text style={styles.label}>Nível:</Text>
          <Text style={styles.value}>{pokemon.level}</Text>
        </View>

        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={() => navigation.navigate("Edit", { pokemonId: pokemon.id || 0 })}
        >
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={handleDelete}>
          <Text style={styles.buttonText}>Deletar</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1faee",
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#a8dadc",
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#457b9d",
    marginTop: 8,
  },
  value: {
    fontSize: 16,
    color: "#1d3557",
    marginTop: 4,
  },
  button: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  editButton: {
    backgroundColor: "#457b9d",
  },
  deleteButton: {
    backgroundColor: "#e63946",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  error: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "#e63946",
  },
});


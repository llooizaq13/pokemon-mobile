import { View, Text, StyleSheet, FlatList, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { getPokemons } from "../services/pokemonService";
import PokemonCard from "../components/PokemonCard";
import AppBar from "../components/AppBar";
import { Pokemon } from "../interfaces/Pokemon";
import { RootStackParamList } from "../types/navigation";

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPokemons();
  }, []);

  const loadPokemons = async () => {
    try {
      setLoading(true);
      const data = await getPokemons();
      setPokemons(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Erro ao carregar pokémons:", error);
      setPokemons([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePress = (pokemon: Pokemon) => {
    navigation.navigate("Details", { pokemonId: pokemon.id || 0 });
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <AppBar title="Pokémon" />
        <ActivityIndicator size="large" color="#e63946" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppBar title="Pokémon" />
      <FlatList
        data={pokemons}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <PokemonCard item={item} onPress={() => handlePress(item)} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum pokémon encontrado</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1faee",
  },
  empty: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "#1d3557",
  },
});


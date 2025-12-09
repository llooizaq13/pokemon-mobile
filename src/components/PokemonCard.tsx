import { Text, StyleSheet, TouchableOpacity } from "react-native";
import { Pokemon } from "../interfaces/Pokemon";

interface PokemonCardProps {
  item: Pokemon;
  onPress: () => void;
}

export default function PokemonCard({ item, onPress }: PokemonCardProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.type}>{item.type}</Text>
      <Text style={styles.level}>Nível: {item.level}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 10,
    marginHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#a8dadc",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1d3557",
  },
  type: {
    fontSize: 14,
    color: "#457b9d",
    marginTop: 4,
  },
  level: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
});

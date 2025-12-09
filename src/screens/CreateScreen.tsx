import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { useState } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { createPokemon } from "../services/pokemonService";
import AppBar from "../components/AppBar";
import { Pokemon } from "../interfaces/Pokemon";
import { RootStackParamList } from "../types/navigation";

type CreateScreenProps = NativeStackScreenProps<RootStackParamList, "Create">;

export default function CreateScreen({ navigation }: CreateScreenProps) {
  const [form, setForm] = useState<Omit<Pokemon, "id">>({
    name: "",
    type: "",
    level: 1,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof typeof form, value: string | number) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.type) {
      alert("Preencha todos os campos");
      return;
    }

    try {
      setLoading(true);
      await createPokemon(form as Pokemon);
      navigation.navigate("Home");
    } catch (error) {
      console.error("Erro ao criar pokémon:", error);
      alert("Erro ao criar pokémon");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <AppBar title="Criar Pokémon" />
      <ScrollView style={styles.content}>
        <Text style={styles.label}>Nome:</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o nome"
          value={form.name}
          onChangeText={(value) => handleChange("name", value)}
        />

        <Text style={styles.label}>Tipo:</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o tipo"
          value={form.type}
          onChangeText={(value) => handleChange("type", value)}
        />

        <Text style={styles.label}>Nível:</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o nível"
          keyboardType="numeric"
          value={String(form.level)}
          onChangeText={(value) => handleChange("level", parseInt(value) || 1)}
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? "Criando..." : "Criar"}</Text>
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
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#457b9d",
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#a8dadc",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
    color: "#1d3557",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#e63946",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});


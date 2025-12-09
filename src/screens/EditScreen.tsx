import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { useState, useEffect } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { getPokemonById, updatePokemon } from "../services/pokemonService";
import AppBar from "../components/AppBar";
import { Pokemon } from "../interfaces/Pokemon";
import { RootStackParamList } from "../types/navigation";

type EditScreenProps = NativeStackScreenProps<RootStackParamList, "Edit">;

export default function EditScreen({ route, navigation }: EditScreenProps) {
  const [form, setForm] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadPokemon();
  }, [route.params?.pokemonId]);

  const loadPokemon = async () => {
    try {
      setLoading(true);
      const data = await getPokemonById(route.params?.pokemonId || 1);
      setForm(data);
    } catch (error) {
      console.error("Erro ao carregar pokémon:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof Pokemon, value: string | number) => {
    if (form) {
      setForm({ ...form, [field]: value });
    }
  };

  const handleSubmit = async () => {
    if (!form || !form.name || !form.type) {
      alert("Preencha todos os campos");
      return;
    }

    try {
      setSaving(true);
      await updatePokemon(form.id || 0, form);
      navigation.goBack();
    } catch (error) {
      console.error("Erro ao atualizar pokémon:", error);
      alert("Erro ao atualizar pokémon");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <AppBar title="Editar" />
        <ActivityIndicator size="large" color="#e63946" />
      </View>
    );
  }

  if (!form) {
    return (
      <View style={styles.container}>
        <AppBar title="Editar" />
        <Text style={styles.error}>Pokémon não encontrado</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppBar title="Editar Pokémon" />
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
          style={[styles.button, saving && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={saving}
        >
          <Text style={styles.buttonText}>{saving ? "Salvando..." : "Salvar"}</Text>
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
  error: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "#e63946",
  },
});


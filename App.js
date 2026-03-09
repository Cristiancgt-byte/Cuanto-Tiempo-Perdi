import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform
} from "react-native";

export default function App() {
  const [actividad, setActividad] = useState("");
  const [minutos, setMinutos] = useState("");
  const [lista, setLista] = useState([]);

  const agregarActividad = () => {
    if (!actividad || !minutos) return;

    const nueva = {
      id: Date.now().toString(),
      actividad,
      minutos: parseInt(minutos)
    };

    setLista([...lista, nueva]);
    setActividad("");
    setMinutos("");
  };

  const eliminar = (id) => {
    setLista(lista.filter((item) => item.id !== id));
  };

  const reiniciar = () => {
    setLista([]);
  };

  const total = lista.reduce((acc, item) => acc + item.minutos, 0);
  const horas = (total / 60).toFixed(1);

  const porcentajeDia = Math.min((total / 1440) * 100, 100);
  const progreso = porcentajeDia / 100;

  const obtenerMensaje = () => {
    if (total === 0) return "Hoy vas limpio... sospechoso 🤨";
    if (total < 60) return "Perdiste poco tiempo 😎";
    if (total < 180) return "Un rato perdido... normal 😅";
    if (total < 300) return "Ok... ya empieza a preocupar 👀";
    if (total < 420) return "Bro… levántate 😭";
    return "Procrastinador profesional 🏆";
  };

  const obtenerEmoji = () => {
    if (total < 60) return "😎";
    if (total < 180) return "🙂";
    if (total < 300) return "😬";
    if (total < 420) return "😭";
    return "💀";
  };

  const nivel = () => {
    if (total < 60) return "Nivel: Productivo";
    if (total < 180) return "Nivel: Distracción ligera";
    if (total < 300) return "Nivel: Procrastinador";
    if (total < 420) return "Nivel: Experto";
    return "Nivel: Maestro del tiempo perdido";
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Text style={styles.titulo}>⏱️ ¿Cuánto perdí hoy?</Text>

        <Text style={styles.emoji}>{obtenerEmoji()}</Text>

        <View style={styles.card}>
          <TextInput
            placeholder="Actividad (scroll, siesta...)"
            placeholderTextColor="#94a3b8"
            value={actividad}
            onChangeText={setActividad}
            style={styles.input}
          />

          <TextInput
            placeholder="Minutos"
            placeholderTextColor="#94a3b8"
            value={minutos}
            onChangeText={setMinutos}
            keyboardType="numeric"
            style={styles.input}
          />

          <TouchableOpacity style={styles.boton} onPress={agregarActividad}>
            <Text style={styles.botonTexto}>Agregar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.resultado}>
          <Text style={styles.total}>
            {total} min ({horas}h)
          </Text>

          <Text style={styles.mensaje}>{obtenerMensaje()}</Text>

          <Text style={styles.nivel}>{nivel()}</Text>

          <View style={styles.barraFondo}>
            <View style={[styles.barra, { width: `${porcentajeDia}%` }]} />
          </View>

          <Text style={styles.porcentaje}>
            {porcentajeDia.toFixed(1)}% del día perdido
          </Text>
        </View>

        <FlatList
          data={lista}
          keyExtractor={(item) => item.id}
          style={{ marginTop: 15 }}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <View>
                <Text style={styles.itemTexto}>{item.actividad}</Text>
                <Text style={styles.itemMin}>{item.minutos} min</Text>
              </View>

              <TouchableOpacity
                style={styles.borrar}
                onPress={() => eliminar(item.id)}
              >
                <Text style={{ color: "white" }}>X</Text>
              </TouchableOpacity>
            </View>
          )}
        />

        {lista.length > 0 && (
          <TouchableOpacity style={styles.reset} onPress={reiniciar}>
            <Text style={styles.resetText}>Reiniciar día</Text>
          </TouchableOpacity>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20
  },

  titulo: {
    fontSize: 28,
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },

  emoji: {
    fontSize: 50,
    textAlign: "center",
    marginVertical: 10
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 15,
    marginTop: 10
  },

  input: {
    backgroundColor: "#334155",
    color: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10
  },

  boton: {
    backgroundColor: "#6366f1",
    padding: 14,
    borderRadius: 12,
    alignItems: "center"
  },

  botonTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16
  },

  resultado: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 15,
    marginTop: 15,
    alignItems: "center"
  },

  total: {
    fontSize: 22,
    color: "white",
    fontWeight: "bold"
  },

  mensaje: {
    color: "#94a3b8",
    marginTop: 4
  },

  nivel: {
    color: "#38bdf8",
    marginTop: 4,
    fontWeight: "bold"
  },

  barraFondo: {
    width: "100%",
    height: 10,
    backgroundColor: "#334155",
    borderRadius: 10,
    marginTop: 10
  },

  barra: {
    height: 10,
    backgroundColor: "#22c55e",
    borderRadius: 10
  },

  porcentaje: {
    marginTop: 6,
    color: "#94a3b8"
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1e293b",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10
  },

  itemTexto: {
    color: "white",
    fontSize: 16
  },

  itemMin: {
    color: "#38bdf8"
  },

  borrar: {
    backgroundColor: "#ef4444",
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },

  reset: {
    backgroundColor: "#f59e0b",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10
  },

  resetText: {
    color: "white",
    fontWeight: "bold"
  }
});

import { router } from 'expo-router';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PacienteScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>‹  Voltar</Text>
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.eyebrow}>DIABETESMED · PACIENTE</Text>
        <Text style={styles.title}>Área do paciente</Text>
        <Text style={styles.description}>
          Consulte como medicamentos podem influenciar
          determinados exames relacionados à glicemia.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Consultar exames</Text>
          <Text style={styles.description}>
            Em breve você poderá selecionar o exame
            realizado e informar os medicamentos utilizados.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FA',
    padding: 24,
  },
  back: {
    color: '#076D7B',
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    marginTop: 48,
  },
  eyebrow: {
    color: '#076D7B',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    color: '#263238',
    marginTop: 12,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#66747A',
    marginTop: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 22,
    marginTop: 30,
    borderWidth: 1,
    borderColor: '#E7ECEE',
  },
  cardTitle: {
    color: '#263238',
    fontSize: 18,
    fontWeight: '700',
  },
});

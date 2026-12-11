
import { router } from 'expo-router';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SaudeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>‹  Voltar</Text>
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.eyebrow}>DIABETESMED · ÁREA DA SAÚDE</Text>
        <Text style={styles.title}>Como deseja acessar?</Text>
        <Text style={styles.description}>
          Escolha seu perfil para visualizar conteúdos
          adequados à sua experiência.
        </Text>

        <Pressable style={styles.card}>
          <Text style={styles.cardTitle}>Estudante da saúde</Text>
          <Text style={styles.description}>
            Mecanismos de interferência, explicações
            científicas e referências bibliográficas.
          </Text>
          <Text style={styles.cardArrow}>Acessar →</Text>
        </Pressable>

        <Pressable style={styles.card}>
          <Text style={styles.cardTitle}>
            Profissional da saúde
          </Text>
          <Text style={styles.description}>
            Informações técnicas, evidências disponíveis
            e detalhes sobre métodos laboratoriais.
          </Text>
          <Text style={styles.cardArrow}>Acessar →</Text>
        </Pressable>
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
    fontSize: 26,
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
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E7ECEE',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#263238',
  },
  cardArrow: {
    marginTop: 18,
    color: '#076D7B',
    fontWeight: '700',
  },
});

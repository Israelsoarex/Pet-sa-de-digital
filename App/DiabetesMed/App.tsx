
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

type Profile = 'patient' | 'health';

export default function App() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const selectProfile = (value: Profile) => {
    setProfile(value);
    setConfirmed(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.logo}>DiabetesMed</Text>
        <Text style={styles.subtitle}>
          Medicamentos e exames de glicemia
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>
          Como você deseja utilizar o aplicativo?
        </Text>

        <Text style={styles.description}>
          Escolha seu perfil para receber informações adequadas
          ao seu nível de conhecimento.
        </Text>

        <Pressable
          onPress={() => selectProfile('patient')}
          style={[
            styles.card,
            styles.patientCard,
            profile === 'patient' && styles.selectedCard,
          ]}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.patientTitle}>Paciente</Text>
            <Text style={styles.check}>
              {profile === 'patient' ? '✓' : '○'}
            </Text>
          </View>

          <Text style={styles.patientDescription}>
            Quero entender como os medicamentos podem influenciar
            meus exames de glicemia.
          </Text>

          <View style={styles.patientTag}>
            <Text style={styles.patientTagText}>
              Linguagem acessível
            </Text>
          </View>
        </Pressable>

        <Pressable
          onPress={() => selectProfile('health')}
          style={[
            styles.card,
            styles.healthCard,
            profile === 'health' && styles.selectedCard,
          ]}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.healthTitle}>
              Estudante ou profissional da saúde
            </Text>
            <Text style={styles.check}>
              {profile === 'health' ? '✓' : '○'}
            </Text>
          </View>

          <Text style={styles.healthDescription}>
            Quero consultar informações técnicas, mecanismos
            de interferência e referências científicas.
          </Text>

          <View style={styles.healthTag}>
            <Text style={styles.healthTagText}>
              Conteúdo aprofundado
            </Text>
          </View>
        </Pressable>

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            A escolha personaliza o conteúdo apresentado.
            Ela não substitui uma avaliação profissional nem
            verifica formação ou habilitação.
          </Text>
        </View>

        <Pressable
          disabled={!profile}
          onPress={() => setConfirmed(true)}
          style={[
            styles.button,
            !profile && styles.disabledButton,
          ]}
        >
          <Text style={styles.buttonText}>Continuar</Text>
        </Pressable>

        {confirmed && (
          <View style={styles.confirmation}>
            <Text style={styles.confirmationText}>
              Perfil selecionado:{' '}
              {profile === 'patient'
                ? 'Paciente'
                : 'Estudante ou profissional da saúde'}
            </Text>
            <Text style={styles.confirmationHint}>
              Próxima etapa: tela inicial do DiabetesMed.
            </Text>
            <Pressable onPress={() => setConfirmed(false)}>
              <Text style={styles.changeText}>
                Alterar perfil
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#076D7B',
  },
  header: {
    backgroundColor: '#076D7B',
    paddingHorizontal: 22,
    paddingVertical: 22,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#E5F3F4',
    fontSize: 14,
    marginTop: 4,
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  title: {
    color: '#263C43',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    color: '#535B68',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 25,
  },
  card: {
    padding: 19,
    borderRadius: 16,
    borderWidth: 1.5,
    marginBottom: 16,
  },
  patientCard: {
    backgroundColor: '#FFEFE7',
    borderColor: '#EAC8B7',
  },
  healthCard: {
    backgroundColor: '#F6EBFA',
    borderColor: '#D8C5E5',
  },
  selectedCard: {
    borderColor: '#076D7B',
    borderWidth: 2.5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  patientTitle: {
    color: '#A14A1A',
    fontSize: 19,
    fontWeight: 'bold',
    flex: 1,
  },
  healthTitle: {
    color: '#704A8E',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  check: {
    color: '#076D7B',
    fontSize: 25,
    fontWeight: 'bold',
  },
  patientDescription: {
    color: '#75452F',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 12,
  },
  healthDescription: {
    color: '#59446C',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 12,
  },
  patientTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#F9DCCE',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 15,
  },
  patientTagText: {
    color: '#A14A1A',
    fontWeight: '600',
    fontSize: 12,
  },
  healthTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#EADCF2',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 15,
  },
  healthTagText: {
    color: '#704A8E',
    fontWeight: '600',
    fontSize: 12,
  },
  notice: {
    backgroundColor: '#FFF8DE',
    borderColor: '#D7C070',
    borderWidth: 1,
    padding: 13,
    borderRadius: 12,
    marginTop: 5,
    marginBottom: 22,
  },
  noticeText: {
    color: '#756333',
    fontSize: 12,
    lineHeight: 19,
  },
  button: {
    backgroundColor: '#076D7B',
    padding: 17,
    borderRadius: 30,
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.45,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  confirmation: {
    backgroundColor: '#E5EEFF',
    padding: 15,
    borderRadius: 12,
    marginTop: 18,
  },
  confirmationText: {
    color: '#2051AE',
    fontWeight: 'bold',
    fontSize: 14,
  },
  confirmationHint: {
    color: '#2051AE',
    marginTop: 6,
    fontSize: 13,
  },
  changeText: {
    color: '#2051AE',
    fontWeight: 'bold',
    marginTop: 12,
  },
});

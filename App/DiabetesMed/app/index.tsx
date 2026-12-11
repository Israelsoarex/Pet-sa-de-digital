
import { router } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const COLORS = {
  main: '#076D7B',
  white: '#FFFFFF',
  text: '#263238',
  secondary: '#66747A',
  border: '#E7ECEE',
  light: '#EAF2F3',
};

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.background}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
           <Image
  source={require('../assets/images/logo-diabetesmed.png')}
  style={styles.logoImage}
  resizeMode="contain"
/>
          </View>

          <View style={styles.content}>
            <Text style={styles.welcome}>
              Bem-vindo !
            </Text>

            <Pressable
              style={({ pressed }) => [
                styles.card,
                pressed && styles.cardPressed,
              ]}
              onPress={() => router.push('/paciente')}
              accessibilityRole="button"
              accessibilityLabel="Acessar como paciente"
            >
              <View style={styles.cardIcon}>
                <Text style={styles.iconText}>01</Text>
              </View>

              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>Sou paciente</Text>
                <Text style={styles.cardDescription}>
                  Consulte informações sobre exames e possíveis
                  interferências de medicamentos.
                </Text>
              </View>

              <Text style={styles.arrow}>›</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.card,
                pressed && styles.cardPressed,
              ]}
              onPress={() => router.push('/saude')}
              accessibilityRole="button"
              accessibilityLabel="Acessar como estudante ou profissional da saúde"
            >
              <View style={styles.cardIcon}>
                <Text style={styles.iconText}>02</Text>
              </View>

              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>
                  Área da saúde
                </Text>
                <Text style={styles.cardDescription}>
                  Acesse informações científicas, mecanismos
                  e conteúdos técnicos.
                </Text>
              </View>

              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </View>

          <View style={styles.footer}>
           

           <View style={styles.logoInstitucionais}>
  <Image
    source={require('../assets/images/logo-sus.png')}
    style={styles.logoInstitucional}
    resizeMode="contain"
  />
  <Image
    source={require('../assets/images/logo-fms.png')}
    style={styles.logoInstitucional}
    resizeMode="contain"
  />
  <Image
    source={require('../assets/images/logo-ufpi.png')}
    style={styles.logoInstitucional}
    resizeMode="contain"
  />
  <Image
    source={require('../assets/images/logo-pet-saude.png')}
    style={styles.logoInstitucional}
    resizeMode="contain"
  />
</View>
             <Text style={styles.footerTitle}>
              Projeto desenvolvido com apoio institucional
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.main,
  },
  background: {
    flex: 1,
    backgroundColor: COLORS.main,
  },
  scroll: {
  flexGrow: 1,
  paddingHorizontal: 24,
  paddingTop: 24,
  paddingBottom: 20,
},
 header: {
  alignItems: 'center',
  marginTop: 60,
  marginBottom: 28,
},
  logoMark: {
    width: 66,
    height: 66,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
  },
  logoLetter: {
    fontSize: 36,
    fontWeight: '700',
    color: COLORS.main,
  },
  logoName: {
    color: COLORS.white,
    fontSize: 29,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  logoImage: {
  width: 100,
  height: 100,
  marginBottom: 6,
},
  tagline: {
    color: '#DCEAEC',
    fontSize: 13,
    marginTop: 8,
  },
content: {
  width: '100%',
  maxWidth: 480,
  alignSelf: 'center',
},
  welcome: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 17,
    marginTop: 20,
    alignSelf: 'center',
  },
  instruction: {
    color: '#E1EFF0',
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 22,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    minHeight: 126,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 14,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  cardIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: COLORS.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.main,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 7,
  },
  cardDescription: {
    color: COLORS.secondary,
    fontSize: 13,
    lineHeight: 19,
  },
  arrow: {
    fontSize: 30,
    color: COLORS.main,
    fontWeight: '300',
  },
  disclaimer: {
    textAlign: 'center',
    color: '#E1EFF0',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 13,
    paddingHorizontal: 8,
  },
footer: {
  alignItems: 'center',
  marginTop: 40,
},
  footerTitle: {
    fontSize: 11,
    color: '#E1EFF0',
    marginBottom: 5,
    marginTop: 10,
    textAlign: 'center',
  },
  logoPlaceholders: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 9,
  },
  logoPlaceholder: {
    backgroundColor: '#FFFFFF',
    borderRadius: 7,
    minWidth: 63,
    minHeight: 36,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#535B68',
    fontSize: 10,
    fontWeight: '700',
  },
  logoInstitucionais: {
  width: '100%',
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 14,
  flexWrap: 'wrap',
},

logoInstitucional: {
  width: 55,
  height: 38,
},
});

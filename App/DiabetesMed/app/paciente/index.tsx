
import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';

const COLORS = {
  main: '#076D7B',
  background: '#F5F8F9',
  white: '#FFFFFF',
  text: '#263238',
  secondary: '#66747A',
  border: '#E2E9EB',
  light: '#EAF2F3',
  orange: '#FFF0E5',
  orangeText: '#A14A1A',
  purple: '#F4ECFA',
  purpleText: '#704A8E',
  blue: '#E5EEFF',
  blueText: '#2051AE',
  gray: '#EFEFF7',
  grayText: '#535B68',
};

type Medicamento = {
  id: string;
  nome: string;
  classe?: string;
};

type Exame = {
  id: string;
  nome: string;
  sigla?: string | null;
  metodo?: string;
};

type Interferencia = {
  id: string;
  medicamentoId: string;
  exameId: string;
  efeito: string;
  detalheEfeito?: string | null;
  naturezaInterferencia?: string;
  referencias?: string[];
};

function efeitoInfo(efeito: string) {
  switch (efeito) {
    case 'aumento':
      return {
        titulo: 'Aumento indicado na fonte',
        simbolo: '↑',
        background: COLORS.orange,
        color: COLORS.orangeText,
      };

    case 'diminuicao':
      return {
        titulo: 'Diminuição indicada na fonte',
        simbolo: '↓',
        background: COLORS.blue,
        color: COLORS.blueText,
      };

    case 'sem_interferencia':
      return {
        titulo: 'Sem interferência indicada',
        simbolo: '=',
        background: COLORS.gray,
        color: COLORS.grayText,
      };

    default:
      return {
        titulo: 'Efeito não esclarecido',
        simbolo: '?',
        background: COLORS.purple,
        color: COLORS.purpleText,
      };
  }
}

export default function PacienteScreen() {
  const [medicamentos, setMedicamentos] = useState<Medicamento[]>([]);
  const [exames, setExames] = useState<Exame[]>([]);
  const [interferencias, setInterferencias] = useState<Interferencia[]>([]);

  const [exameSelecionado, setExameSelecionado] = useState('');
  const [medicamentosSelecionados, setMedicamentosSelecionados] =
    useState<string[]>([]);

  const [busca, setBusca] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarDados() {
      try {
        setErro('');

        const [medSnap, exameSnap, interferenciaSnap] = await Promise.all([
          getDocs(collection(db, 'medicamentos')),
          getDocs(collection(db, 'exames')),
          getDocs(collection(db, 'interferencias')),
        ]);

        const listaMedicamentos = medSnap.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        })) as Medicamento[];

        const listaExames = exameSnap.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        })) as Exame[];

        const listaInterferencias = interferenciaSnap.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        })) as Interferencia[];

        listaMedicamentos.sort((a, b) =>
          a.nome.localeCompare(b.nome, 'pt-BR')
        );

        listaExames.sort((a, b) =>
          a.nome.localeCompare(b.nome, 'pt-BR')
        );

        setMedicamentos(listaMedicamentos);
        setExames(listaExames);
        setInterferencias(listaInterferencias);
      } catch (error) {
        console.error('Erro ao carregar Firestore:', error);
        setErro(
          'Não foi possível carregar os dados. Verifique sua conexão e as regras do Firebase.'
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, []);

  const medicamentosFiltrados = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase('pt-BR');

    if (!termo) return medicamentos;

    return medicamentos.filter((med) =>
      `${med.nome} ${med.classe ?? ''}`
        .toLocaleLowerCase('pt-BR')
        .includes(termo)
    );
  }, [medicamentos, busca]);

  function alternarMedicamento(id: string) {
    setMedicamentosSelecionados((atual) =>
      atual.includes(id)
        ? atual.filter((item) => item !== id)
        : [...atual, id]
    );
  }

  const resultadosIndividuais = useMemo(() => {
    if (!exameSelecionado) return [];

    return medicamentosSelecionados.map((medicamentoId) => {
      const medicamento = medicamentos.find(
        (item) => item.id === medicamentoId
      );

      const interferencia = interferencias.find(
        (item) =>
          item.medicamentoId === medicamentoId &&
          item.exameId === exameSelecionado
      );

      return {
        medicamentoId,
        medicamento,
        interferencia,
      };
    });
  }, [
    exameSelecionado,
    medicamentosSelecionados,
    medicamentos,
    interferencias,
  ]);

  const exameAtual = exames.find((item) => item.id === exameSelecionado);

  if (carregando) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.main} />
        <Text style={styles.loadingText}>
          Carregando informações do DiabetesMed...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹ Voltar</Text>
        </Pressable>

        <View style={styles.header}>
          <Text style={styles.headerTitle}>Consulta de exames</Text>
          <Text style={styles.headerDescription}>
            Informe o exame que pretende realizar e os medicamentos utilizados
            para consultar as informações disponíveis.
          </Text>
        </View>

        {erro ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{erro}</Text>
          </View>
        ) : null}

        <View style={styles.section}>
          <Text style={styles.step}>ETAPA 01</Text>
          <Text style={styles.sectionTitle}>Qual exame você fará?</Text>
          <Text style={styles.helper}>
            Selecione um exame para consultar as possíveis interferências.
          </Text>

          {exames.map((exame) => {
            const selecionado = exameSelecionado === exame.id;

            return (
              <Pressable
                key={exame.id}
                onPress={() => setExameSelecionado(exame.id)}
                style={[
                  styles.examCard,
                  selecionado && styles.examCardSelected,
                ]}
              >
                <View style={styles.examText}>
                  <Text style={styles.examName}>{exame.nome}</Text>
                  {exame.metodo ? (
                    <Text style={styles.examMethod}>{exame.metodo}</Text>
                  ) : null}
                </View>

                <View
                  style={[
                    styles.radio,
                    selecionado && styles.radioSelected,
                  ]}
                >
                  {selecionado ? <View style={styles.radioDot} /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={styles.step}>ETAPA 02</Text>
          <Text style={styles.sectionTitle}>
            Quais medicamentos você utilizou?
          </Text>
          <Text style={styles.helper}>
            Você pode selecionar mais de um. Cada medicamento será analisado
            individualmente em relação ao exame escolhido.
          </Text>

          <TextInput
            style={styles.search}
            placeholder="Buscar medicamento..."
            placeholderTextColor="#89969A"
            value={busca}
            onChangeText={setBusca}
            autoCapitalize="none"
          />

          <Text style={styles.counter}>
            {medicamentosSelecionados.length} medicamento(s) selecionado(s)
          </Text>

          {medicamentosFiltrados.map((med) => {
            const selecionado = medicamentosSelecionados.includes(med.id);

            return (
              <Pressable
                key={med.id}
                onPress={() => alternarMedicamento(med.id)}
                style={[
                  styles.medCard,
                  selecionado && styles.medCardSelected,
                ]}
              >
                <View style={styles.medText}>
                  <Text style={styles.medName}>{med.nome}</Text>
                  {med.classe ? (
                    <Text style={styles.medClass}>{med.classe}</Text>
                  ) : null}
                </View>

                <View
                  style={[
                    styles.checkbox,
                    selecionado && styles.checkboxSelected,
                  ]}
                >
                  {selecionado ? (
                    <Text style={styles.checkmark}>✓</Text>
                  ) : null}
                </View>
              </Pressable>
            );
          })}

          {medicamentosFiltrados.length === 0 ? (
            <Text style={styles.emptyText}>
              Nenhum medicamento encontrado.
            </Text>
          ) : null}
        </View>

        <Pressable
          disabled={
            !exameSelecionado || medicamentosSelecionados.length === 0
          }
          onPress={() => {
            // Os resultados individuais são exibidos logo abaixo.
          }}
          style={[
            styles.resultButton,
            (!exameSelecionado || medicamentosSelecionados.length === 0) &&
              styles.disabledButton,
          ]}
        >
          <Text style={styles.resultButtonText}>
            Consultar informações individuais
          </Text>
        </Pressable>

        {resultadosIndividuais.length > 0 ? (
          <View style={styles.resultsSection}>
            <Text style={styles.step}>RESULTADOS DA CONSULTA</Text>
            <Text style={styles.sectionTitle}>
              Relação de cada medicamento
            </Text>

            <View style={styles.examSummary}>
              <Text style={styles.summaryLabel}>Exame selecionado</Text>
              <Text style={styles.summaryValue}>
                {exameAtual?.nome}
              </Text>
            </View>

            {resultadosIndividuais.map((resultado) => {
              const relacao = resultado.interferencia;
              const info = relacao
                ? efeitoInfo(relacao.efeito)
                : null;

              return (
                <View
                  key={resultado.medicamentoId}
                  style={styles.resultCard}
                >
                  <Text style={styles.resultMedName}>
                    {resultado.medicamento?.nome ?? resultado.medicamentoId}
                  </Text>

                  {resultado.medicamento?.classe ? (
                    <Text style={styles.medClass}>
                      {resultado.medicamento.classe}
                    </Text>
                  ) : null}

                  {relacao && info ? (
                    <>
                      <View
                        style={[
                          styles.effectBox,
                          { backgroundColor: info.background },
                        ]}
                      >
                        <Text
                          style={[
                            styles.effectSymbol,
                            { color: info.color },
                          ]}
                        >
                          {info.simbolo}
                        </Text>
                        <Text
                          style={[
                            styles.effectTitle,
                            { color: info.color },
                          ]}
                        >
                          {info.titulo}
                        </Text>
                      </View>

                      {relacao.detalheEfeito ? (
                        <View style={styles.detailBox}>
                          <Text style={styles.detailTitle}>
                            Observação da fonte
                          </Text>
                          <Text style={styles.detailText}>
                            {relacao.detalheEfeito}
                          </Text>
                        </View>
                      ) : null}

                      {relacao.naturezaInterferencia === 'analitica' ? (
                        <Text style={styles.classification}>
                          Natureza: interferência analítica
                        </Text>
                      ) : (
                        <Text style={styles.classification}>
                          Natureza: não especificada no material consultado
                        </Text>
                      )}

                      {relacao.referencias &&
                      relacao.referencias.length > 0 ? (
                        <View style={styles.references}>
                          <Text style={styles.detailTitle}>
                            Referências
                          </Text>
                          {relacao.referencias.map((ref, index) => (
                            <Text
                              key={`${resultado.medicamentoId}-${index}`}
                              style={styles.referenceText}
                            >
                              • {ref}
                            </Text>
                          ))}
                        </View>
                      ) : null}
                    </>
                  ) : (
                    <View style={styles.noDataBox}>
                      <Text style={styles.noDataTitle}>
                        Informação não encontrada
                      </Text>
                      <Text style={styles.noDataText}>
                        Não há uma relação cadastrada entre este medicamento
                        e o exame selecionado no material consultado. Isso
                        não significa que não exista interferência.
                      </Text>
                    </View>
                  )}
                </View>
              );
            })}

            <View style={styles.disclaimer}>
              <Text style={styles.disclaimerTitle}>
                Importante
              </Text>
              <Text style={styles.disclaimerText}>
                Estas informações apresentam relações descritas nas fontes
                científicas cadastradas. Não representam uma previsão do
                resultado individual do exame, não substituem a avaliação
                profissional e não orientam a suspensão ou alteração de
                medicamentos.
              </Text>
            </View>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    gap: 12,
  },
  loadingText: {
    color: COLORS.secondary,
    fontSize: 14,
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  back: {
    color: COLORS.main,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 20,
  },
  header: {
    marginBottom: 28,
  },
  headerTitle: {
    fontSize: 27,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  headerDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.secondary,
  },
  section: {
    marginBottom: 30,
  },
  step: {
    color: COLORS.main,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 7,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 7,
  },
  helper: {
    color: COLORS.secondary,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 15,
  },
  examCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  examCardSelected: {
    borderColor: COLORS.main,
    borderWidth: 2,
    backgroundColor: COLORS.light,
  },
  examText: {
    flex: 1,
  },
  examName: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },
  examMethod: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 4,
  },
  radio: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#AAB7BB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: COLORS.main,
  },
  radioDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.main,
  },
  search: {
    backgroundColor: COLORS.white,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 12,
  },
  counter: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.main,
    marginBottom: 10,
  },
  medCard: {
    backgroundColor: COLORS.white,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  medCardSelected: {
    borderColor: COLORS.main,
    backgroundColor: COLORS.light,
  },
  medText: {
    flex: 1,
  },
  medName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  medClass: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 4,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#AAB7BB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: COLORS.main,
    borderColor: COLORS.main,
  },
  checkmark: {
    color: COLORS.white,
    fontWeight: '800',
  },
  emptyText: {
    color: COLORS.secondary,
    textAlign: 'center',
    padding: 20,
  },
  resultButton: {
    backgroundColor: COLORS.main,
    borderRadius: 12,
    padding: 17,
    alignItems: 'center',
    marginBottom: 28,
  },
  disabledButton: {
    opacity: 0.4,
  },
  resultButtonText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },
  resultsSection: {
    marginTop: 5,
  },
  examSummary: {
    backgroundColor: COLORS.light,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  summaryLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    marginBottom: 4,
  },
  summaryValue: {
    color: COLORS.main,
    fontWeight: '700',
    fontSize: 15,
  },
  resultCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 13,
  },
  resultMedName: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  effectBox: {
    borderRadius: 9,
    padding: 12,
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  effectSymbol: {
    fontSize: 22,
    fontWeight: '800',
  },
  effectTitle: {
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
  },
  detailBox: {
    marginTop: 14,
  },
  detailTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 5,
  },
  detailText: {
    color: COLORS.secondary,
    fontSize: 13,
    lineHeight: 19,
  },
  classification: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 13,
  },
  references: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 14,
    paddingTop: 12,
  },
  referenceText: {
    color: COLORS.secondary,
    fontSize: 11,
    lineHeight: 18,
  },
  noDataBox: {
    backgroundColor: COLORS.gray,
    borderRadius: 9,
    padding: 13,
    marginTop: 14,
  },
  noDataTitle: {
    color: COLORS.grayText,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 5,
  },
  noDataText: {
    color: COLORS.grayText,
    fontSize: 12,
    lineHeight: 18,
  },
  disclaimer: {
    backgroundColor: '#FFF8DE',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D7C070',
    padding: 15,
    marginTop: 8,
  },
  disclaimerTitle: {
    color: '#756333',
    fontWeight: '700',
    fontSize: 13,
    marginBottom: 6,
  },
  disclaimerText: {
    color: '#756333',
    fontSize: 12,
    lineHeight: 18,
  },
  errorBox: {
    backgroundColor: '#FCE8E8',
    borderRadius: 10,
    padding: 13,
    marginBottom: 18,
  },
  errorText: {
    color: '#A12626',
    fontSize: 13,
  },
});

import { useState } from "react";
import {
  Image,
  Pressable,
  TextInput,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type SituacaoIndicador = "adequado" | "atencao";

type UnidadeIndicador = "%" | "p.p." | "estudantes";

interface IndicadorEDA {
  id: number;
  titulo: string;
  valor: number;
  meta: number;
  unidade: UnidadeIndicador;
  situacao: SituacaoIndicador;
}

// Dados inteiramente fictícios, agregados e sem identificação pessoal.
const INDICADORES: IndicadorEDA[] = [
  {
    id: 1,
    titulo: "Frequência média",
    valor: 88,
    meta: 90,
    unidade: "%",
    situacao: "atencao",
  },
  {
    id: 2,
    titulo: "Atividades entregues",
    valor: 94,
    meta: 90,
    unidade: "%",
    situacao: "adequado",
  },
  {
    id: 3,
    titulo: "Estudantes em acompanhamento",
    valor: 7,
    meta: 5,
    unidade: "estudantes",
    situacao: "atencao",
  },
];

function formatarValor(valor: number, unidade: UnidadeIndicador): string {
  return unidade === "estudantes" ? `${valor} ${unidade}` : `${valor}${unidade}`;
}

type CartaoIndicadorProps = {
  indicador: IndicadorEDA;
};

function CartaoIndicador({ indicador }: CartaoIndicadorProps) {
  const emAtencao = indicador.situacao === "atencao";

  return (
    <View style={[styles.cartao, emAtencao && styles.cartaoAtencao]}>
      <View style={styles.linhaTitulo}>
        <Text style={styles.tituloCartao}>{indicador.titulo}</Text>
        <Text style={[styles.situacao, emAtencao && styles.situacaoAtencao]}>
          {emAtencao ? "ATENÇÃO" : "ADEQUADO"}
        </Text>
      </View>
      <Text style={styles.valor}>
        {formatarValor(indicador.valor, indicador.unidade)}
      </Text>
      <Text style={styles.meta}>
        Meta didática: {formatarValor(indicador.meta, indicador.unidade)}
      </Text>
    </View>
  );
}

export default function Index() {
  const [somenteAtencao, setSomenteAtencao] = useState<boolean>(false);

  const [busca, setBusca] = useState("");
  const indicadoresVisiveis = INDICADORES.filter(indicador =>
    indicador.titulo.toLowerCase().includes(busca.trim().toLowerCase()) &&
    (!somenteAtencao || indicador.situacao === "atencao")
  );
  const indicadoresPercentuais = indicadoresVisiveis.filter(indicador =>
    indicador.unidade === "%" && Number.isFinite(indicador.valor) && indicador.valor >= 0 && indicador.valor <= 100
  );

  function alternarFiltro(): void {
    setSomenteAtencao((valorAnterior) => !valorAnterior);
  }

  return (
    <SafeAreaView style={styles.tela}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Image source={require("../assets/icon.png")} style={styles.imagem} accessible={false} />
        <Text style={styles.marca}>IFMA · PROTÓTIPO DIDÁTICO</Text>
        <Text style={styles.titulo}>Painel EDA</Text>
        <Text style={styles.introducao}>
          Indicadores simulados de permanência estudantil.
        </Text>

        <Text style={styles.introducao}>Buscar indicador pelo título</Text>
        <TextInput accessibilityLabel="Buscar indicador" value={busca} onChangeText={setBusca}
          placeholder="Digite um título" placeholderTextColor="#64748B" style={styles.busca} />
        <View style={styles.controles}>
          <Pressable
            onPress={alternarFiltro}
            accessibilityRole="button"
            accessibilityLabel="Filtrar indicadores em atenção"
            accessibilityState={{ selected: somenteAtencao }}
            style={({ pressed }) => [styles.botao, somenteAtencao && styles.botaoAtivo, pressed && { opacity: 0.75 }]}
          >
            <Text style={[styles.textoBotao, somenteAtencao && styles.textoBotaoAtivo]}>
              {somenteAtencao ? "Mostrar todos" : "Somente atenção"}
            </Text>
          </Pressable>
          <Text style={styles.contagem}>
            {indicadoresVisiveis.length} exibidos
          </Text>
        </View>

        <Pressable accessibilityRole="button" onPress={() => { setBusca(""); setSomenteAtencao(false); }} style={[styles.filtro, { marginTop: 8 }]}>
          <Text style={styles.filtroTexto}>Limpar filtros</Text>
        </Pressable>
        <Text accessibilityLiveRegion="polite" style={styles.introducao}>
          {indicadoresVisiveis.length} indicadores · {indicadoresVisiveis.filter(item => item.situacao === "atencao").length} em atenção
        </Text>
        {indicadoresVisiveis.length === 0 && <Text style={styles.semResultado}>Nenhum indicador corresponde aos filtros.</Text>}
        <View style={styles.lista}>
          {indicadoresVisiveis.map((indicador) => (
            <CartaoIndicador key={indicador.id} indicador={indicador} />
          ))}
        </View>

        {indicadoresPercentuais.length > 0 && (
          <View style={styles.lista}>
            <Text style={styles.introducao}>Indicadores percentuais (escala de 0 a 100%)</Text>
            {indicadoresPercentuais.map(item => (
              <View key={item.id} style={{ marginTop: 12 }}>
                <Text style={styles.meta}>{item.titulo}: {item.valor}%</Text>
                <View style={{ height: 12, borderRadius: 6, backgroundColor: "#CBD5E1", overflow: "hidden" }}>
                  <View style={{ width: `${item.valor}%`, height: 12, backgroundColor: "#166534" }} />
                </View>
              </View>
            ))}
          </View>
        )}
        <Text style={styles.aviso}>
          Dados fictícios e agregados: não representam uma turma ou estudantes reais.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  imagem: { width: 64, height: 64, borderRadius: 12, marginBottom: 12 },
  busca: { borderColor: "#64748B", borderWidth: 1, borderRadius: 8, padding: 12, minHeight: 48, color: "#0F172A", backgroundColor: "#FFFFFF", marginTop: 8 },
  filtros: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12 },
  filtro: { padding: 12, minHeight: 48, justifyContent: "center", borderWidth: 1, borderColor: "#166534", borderRadius: 8, backgroundColor: "#FFFFFF" },
  filtroAtivo: { backgroundColor: "#166534" },
  filtroTexto: { color: "#166534", fontWeight: "700" },
  filtroTextoAtivo: { color: "#FFFFFF" },
  semResultado: { color: "#334155", marginVertical: 16, fontSize: 15 },

  tela: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  conteudo: {
    padding: 20,
    paddingBottom: 36,
  },
  marca: {
    color: "#B91C1C",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  titulo: {
    color: "#166534",
    fontSize: 30,
    fontWeight: "800",
    marginTop: 6,
  },
  introducao: {
    color: "#334155",
    fontSize: 16,
    lineHeight: 23,
    marginTop: 8,
  },
  controles: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  botao: {
    backgroundColor: "#FFFFFF",
    borderColor: "#166534",
    borderRadius: 999,
    borderWidth: 2,
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 48,
    justifyContent: "center",
  },
  botaoAtivo: {
    backgroundColor: "#166534",
  },
  textoBotao: {
    color: "#166534",
    fontSize: 14,
    fontWeight: "700",
  },
  textoBotaoAtivo: {
    color: "#FFFFFF",
  },
  contagem: {
    color: "#64748B",
    fontSize: 14,
  },
  lista: {
    marginTop: 16,
  },
  cartao: {
    backgroundColor: "#FFFFFF",
    borderColor: "#BBF7D0",
    borderLeftWidth: 6,
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
  },
  cartaoAtencao: {
    borderColor: "#B91C1C",
  },
  linhaTitulo: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  tituloCartao: {
    color: "#0F172A",
    flex: 1,
    fontSize: 17,
    fontWeight: "700",
    paddingRight: 8,
  },
  situacao: {
    color: "#166534",
    fontSize: 11,
    fontWeight: "800",
  },
  situacaoAtencao: {
    color: "#B91C1C",
  },
  valor: {
    color: "#166534",
    fontSize: 30,
    fontWeight: "800",
    marginTop: 12,
  },
  meta: {
    color: "#64748B",
    fontSize: 14,
    marginTop: 4,
  },
  aviso: {
    color: "#64748B",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 12,
    textAlign: "center",
  },
});


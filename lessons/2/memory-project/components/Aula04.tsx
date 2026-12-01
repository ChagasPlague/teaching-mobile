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

type CategoriaMemoria = "Relato" | "Lugar" | "Celebração";

interface Memoria {
  id: number;
  titulo: string;
  comunidade: string;
  categoria: CategoriaMemoria;
  resumo: string;
  ano?: number;
}

// Dados inteiramente fictícios para uso didático.
const MEMORIAS: Memoria[] = [
  {
    id: 1,
    titulo: "História do caminho antigo",
    comunidade: "Comunidade Fictícia A",
    categoria: "Relato",
    resumo: "Um relato simulado sobre caminhos usados entre casas e roçados.",
    ano: 1987,
  },
  {
    id: 2,
    titulo: "Praça das conversas",
    comunidade: "Comunidade Fictícia B",
    categoria: "Lugar",
    resumo: "Uma descrição simulada de um espaço de encontro comunitário.",
    ano: 2004,
  },
  {
    id: 3,
    titulo: "Celebração da colheita",
    comunidade: "Comunidade Fictícia C",
    categoria: "Celebração",
    resumo: "Um registro simulado sobre partilha, música e memória coletiva.",
    ano: 2012,
  },
  {
    id: 4,
    titulo: "Fonte do encontro",
    comunidade: "Comunidade Fictícia D",
    categoria: "Lugar",
    resumo: "Um lugar fictício de encontro e troca de histórias entre gerações.",
    ano: 2016,
  },
];

type CartaoMemoriaProps = {
  memoria: Memoria;
  selecionada: boolean;
  aoSelecionar: (id: number) => void;
};

function criarLegenda(memoria: Memoria): string {
  const ano = memoria.ano === undefined ? "" : ` · ${memoria.ano}`;
  return `${memoria.categoria} · ${memoria.comunidade}${ano}`;
}

function CartaoMemoria({
  memoria,
  selecionada,
  aoSelecionar,
}: CartaoMemoriaProps) {
  return (
    <Pressable
      onPress={() => aoSelecionar(memoria.id)}
      accessibilityRole="button"
      accessibilityLabel={memoria.titulo}
      accessibilityState={{ selected: selecionada }}
      style={({ pressed }) => [styles.cartao, selecionada && styles.cartaoSelecionado, pressed && { opacity: 0.75 }]}
    >
      <Text style={styles.tituloCartao}>{memoria.titulo}</Text>
      <Text style={styles.legenda}>{criarLegenda(memoria)}</Text>
      <Text style={styles.acao}>
        {selecionada ? "Toque para fechar" : "Toque para conhecer"}
      </Text>
    </Pressable>
  );
}

export default function Index() {
  const [idSelecionada, setIdSelecionada] = useState<number | null>(null);

  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState<CategoriaMemoria | "Todas">("Todas");
  const categorias = ["Todas", "Relato", "Lugar", "Celebração"] as const;
  const memoriasVisiveis = MEMORIAS.filter(memoria =>
    memoria.titulo.toLowerCase().includes(busca.trim().toLowerCase()) &&
    (categoria === "Todas" || memoria.categoria === categoria)
  );

  const memoriaSelecionada = memoriasVisiveis.find(
    (memoria) => memoria.id === idSelecionada,
  );

  function alternarSelecao(id: number): void {
    setIdSelecionada((idAtual) => (idAtual === id ? null : id));
  }

  return (
    <SafeAreaView style={styles.tela}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Image source={require("../assets/icon.png")} style={styles.imagem} accessible={false} />
        <Text style={styles.marca}>IFMA · PROTÓTIPO DIDÁTICO</Text>
        <Text style={styles.titulo}>Memórias Quilombolas</Text>
        <Text style={styles.introducao}>
          Selecione um registro fictício para visualizar seus detalhes.
        </Text>

        <Text style={styles.introducao}>Buscar pelo título</Text>
        <TextInput accessibilityLabel="Buscar memória" value={busca} onChangeText={setBusca}
          placeholder="Digite um título" placeholderTextColor="#64748B" style={styles.busca} />
        <View style={styles.filtros}>
          {categorias.map(item => (
            <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: categoria === item }}
              onPress={() => setCategoria(item)}
              style={({ pressed }) => [styles.filtro, categoria === item && styles.filtroAtivo, pressed && { opacity: 0.75 }]}>
              <Text style={[styles.filtroTexto, categoria === item && styles.filtroTextoAtivo]}>{item}</Text>
            </Pressable>
          ))}
          <Pressable accessibilityRole="button" onPress={() => { setBusca(""); setCategoria("Todas"); }} style={styles.filtro}>
            <Text style={styles.filtroTexto}>Limpar filtros</Text>
          </Pressable>
        </View>
        <Text accessibilityLiveRegion="polite" style={styles.introducao}>{memoriasVisiveis.length} memórias · {new Set(memoriasVisiveis.map(item => item.categoria)).size} categorias</Text>
        {memoriasVisiveis.length === 0 && <Text style={styles.semResultado}>Nenhuma memória corresponde aos filtros.</Text>}
        <View style={styles.lista}>
          {memoriasVisiveis.map((memoria) => (
            <CartaoMemoria
              key={memoria.id}
              memoria={memoria}
              selecionada={memoria.id === idSelecionada}
              aoSelecionar={alternarSelecao}
            />
          ))}
        </View>

        {memoriaSelecionada ? (
          <View style={styles.detalhes}>
            <Text style={styles.rotuloDetalhes}>MEMÓRIA SELECIONADA</Text>
            <Text style={styles.tituloDetalhes}>
              {memoriaSelecionada.titulo}
            </Text>
            <Text style={styles.textoDetalhes}>
              {memoriaSelecionada.resumo}
            </Text>
            {memoriaSelecionada.ano !== undefined ? (
              <Text style={styles.textoDetalhes}>
                Ano: {memoriaSelecionada.ano}
              </Text>
            ) : null}
          </View>
        ) : (
          <Text style={styles.vazio}>Nenhuma memória selecionada.</Text>
        )}

        <Text style={styles.aviso}>
          Dados fictícios: não representam comunidades ou acontecimentos reais.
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
  lista: {
    marginTop: 20,
  },
  cartao: {
    backgroundColor: "#FFFFFF",
    borderColor: "#CBD5E1",
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 12,
    minHeight: 48,
    padding: 16,
  },
  cartaoSelecionado: {
    backgroundColor: "#F0FDF4",
    borderColor: "#2F9E41",
  },
  tituloCartao: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "700",
  },
  legenda: {
    color: "#475569",
    fontSize: 14,
    marginTop: 5,
  },
  acao: {
    color: "#166534",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 10,
  },
  detalhes: {
    backgroundColor: "#166534",
    borderRadius: 12,
    marginTop: 8,
    padding: 18,
  },
  rotuloDetalhes: {
    color: "#DCFCE7",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.7,
  },
  tituloDetalhes: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 5,
  },
  textoDetalhes: {
    color: "#F0FDF4",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  vazio: {
    color: "#64748B",
    fontSize: 15,
    marginTop: 10,
    textAlign: "center",
  },
  aviso: {
    color: "#64748B",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 20,
    textAlign: "center",
  },
});


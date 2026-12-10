import type { Curso, Modulo } from '../../data/modelo'
import { PA_M1 } from './modulo1'

const planejado = (numero: number, titulo: string, descricao: string, projeto: string, plano: Modulo['plano']): Modulo => ({
  id: `m${numero}`,
  numero,
  titulo,
  descricao,
  disponivel: false,
  licoes: [],
  plano,
  projeto,
})

export const CURSO_PIXEL_ART: Curso = {
  slug: 'pixel-art',
  numero: 3,
  titulo: 'Pixel Art',
  subtitulo: 'Do primeiro pixel ao kit de jogo animado.',
  cor: '#2f5e57',
  nivel: 'iniciante → intermediário',
  projetoFinal:
    'Um kit de jogo coeso: personagem com animações de andar e pular, um tileset de cenário, itens e uma paleta própria, montados numa cena e publicados no portfólio.',
  metodologia: [
    {
      nome: 'Prática deliberada em ciclos curtos',
      porque:
        'Pixel art é ofício: melhora com repetição focada e feedback (Ericsson). Cada lição tem exercícios no editor com correção automática, e cada módulo termina num desafio livre.',
    },
    {
      nome: 'Copiar para estudar, depois criar',
      porque:
        'Copiar mestres é tradição de ateliê e um recurso recomendado pela comunidade (Lospec, saint11, Slynyrd). Aqui você copia primeiro e cria sem apoio no fim do módulo (o apoio vai saindo, como no 4C/ID).',
    },
    {
      nome: 'Exemplos resolvidos em etapas',
      porque: 'Ver um sprite nascer em 4 etapas (silhueta, contorno, cores, luz) ensina o processo, não só o resultado.',
    },
    {
      nome: 'Palpite antes da lição',
      porque: 'Comparar duas versões e escolher antes da explicação treina o olho crítico e prepara a atenção (efeito do pré-teste).',
    },
    {
      nome: 'Recuperação ativa + repetição espaçada',
      porque: 'Regras como "valor antes da cor" e "sem cotovelos" viram cartões que o FSRS agenda e mistura com os outros cursos.',
    },
    {
      nome: 'Autocrítica por rubrica',
      porque: 'Os desafios terminam com checklist e reflexão escrita. A rubrica explícita ensina o que observar antes de ter um professor ao lado.',
    },
  ],
  modulos: [
    PA_M1,
    planejado(2, 'Linha, curva e silhueta', 'Linhas limpas, curvas graduais, anti-aliasing e silhuetas legíveis.', 'Três ícones de item 16×16 numa mesma linguagem.', [
      { titulo: 'Inclinações perfeitas: 1:1, 2:1, 3:1', bloom: 'aplicar' },
      { titulo: 'Curvas com segmentos graduais', bloom: 'aplicar' },
      { titulo: 'Anti-aliasing manual (e quando não usar)', bloom: 'analisar' },
      { titulo: 'Silhueta primeiro', bloom: 'avaliar' },
      { titulo: 'Contorno: escuro, colorido ou nenhum', bloom: 'analisar' },
      { titulo: 'Desafio: trio de ícones', bloom: 'criar' },
    ]),
    planejado(3, 'Luz, volume e cor', 'Fonte de luz, rampas com deslocamento de matiz, paletas limitadas.', 'Natureza-morta 32×32 com paleta própria de 8 cores.', [
      { titulo: 'Uma fonte de luz, três formas básicas', bloom: 'aplicar' },
      { titulo: 'Rampas com deslocamento de matiz', bloom: 'aplicar' },
      { titulo: 'Paletas limitadas (Lospec)', bloom: 'analisar' },
      { titulo: 'Materiais: metal, madeira, vidro', bloom: 'aplicar' },
      { titulo: 'Desafio: natureza-morta', bloom: 'criar' },
    ]),
    planejado(4, 'Textura e cenários', 'Texturas sem ruído, tiles que se repetem, autotile e profundidade.', 'Tileset de floresta que se encaixa sem emendas.', [
      { titulo: 'Textura com clusters, não com ruído', bloom: 'aplicar' },
      { titulo: 'Tiles que se repetem sem emenda', bloom: 'aplicar' },
      { titulo: 'Bordas e cantos: o tileset de 47 / 16 peças', bloom: 'analisar' },
      { titulo: 'Camadas de profundidade e paralaxe', bloom: 'aplicar' },
      { titulo: 'Desafio: tileset de floresta', bloom: 'criar' },
    ]),
    planejado(5, 'Personagens', 'Proporção, legibilidade em 16–32 px, pose e expressão.', 'Personagem 32×32 com 3 variações de cor.', [
      { titulo: 'Proporções para sprites pequenos', bloom: 'entender' },
      { titulo: 'Pose e linha de ação', bloom: 'aplicar' },
      { titulo: 'Rostos e expressões em poucos pixels', bloom: 'aplicar' },
      { titulo: 'Troca de paleta (palette swap)', bloom: 'aplicar' },
      { titulo: 'Desafio: herói do kit', bloom: 'criar' },
    ]),
    planejado(6, 'Animação', 'Quadros-chave, timing, ciclos de andar e pular, efeitos.', 'Kit de jogo completo e animado.', [
      { titulo: 'Os 12 princípios em pixel art', bloom: 'entender' },
      { titulo: 'Idle de 4 quadros', bloom: 'aplicar' },
      { titulo: 'Ciclo de caminhada', bloom: 'aplicar' },
      { titulo: 'Pulo, impacto e smear frames', bloom: 'aplicar' },
      { titulo: 'Efeitos: poeira, brilho, explosão', bloom: 'criar' },
      { titulo: 'Projeto final: kit de jogo', bloom: 'criar' },
    ]),
  ],
  fontes: [
    { tipo: 'comunidade', titulo: 'Pixel School', autor: 'Lospec', url: 'https://lospec.com/pixel-school' },
    { tipo: 'comunidade', titulo: 'Palette List', autor: 'Lospec', url: 'https://lospec.com/palette-list' },
    { tipo: 'comunidade', titulo: 'Pixel art tutorials', autor: 'Pedro Medeiros (saint11)', url: 'https://saint11.org/pixel_articles' },
    { tipo: 'comunidade', titulo: 'Pixelblog', autor: 'Raymond Schlitter (Slynyrd)', url: 'https://www.slynyrd.com/pixelblog-catalogue' },
    { tipo: 'documentação', titulo: 'Aseprite (código-fonte e documentação)', autor: 'Igara Studio', url: 'https://github.com/aseprite/aseprite/' },
    { tipo: 'documentação', titulo: 'Pixelorama', autor: 'Orama Interactive', url: 'https://github.com/Orama-Interactive/Pixelorama' },
    { tipo: 'artigo', titulo: 'Color palettes: hue shifting', autor: 'GameDev.net', url: 'https://gamedev.net/tutorials/visual-arts/color-palettes-r4964' },
    { tipo: 'comunidade', titulo: 'Pixel Art Fundamentals', autor: 'GameDev.tv', url: 'https://gamedev.tv/courses/pixel-art-fundamentals' },
    { tipo: 'livro', titulo: 'Pixel Logic: A Guide to Pixel Art', autor: 'Michael Azzi', url: 'https://michafrar.gumroad.com/l/pixel-logic' },
    { tipo: 'livro', titulo: 'Pixel Art for Game Developers', autor: 'Daniel Silber (CRC Press)' },
    { tipo: 'livro', titulo: 'Make Your Own Pixel Art', autor: 'Jennifer Dawe & Matthew Humphries (No Starch, 2019)' },
    { tipo: 'livro', titulo: 'The Animator’s Survival Kit', autor: 'Richard Williams' },
    { tipo: 'pesquisa', titulo: 'The Role of Deliberate Practice in the Acquisition of Expert Performance', autor: 'Ericsson, Krampe & Tesch-Römer (1993)' },
    { tipo: 'pesquisa', titulo: 'Ten Steps to Complex Learning', autor: 'van Merriënboer & Kirschner' },
    { tipo: 'pesquisa', titulo: 'Improving Students’ Learning With Effective Learning Techniques', autor: 'Dunlosky et al. (2013)' },
  ],
}

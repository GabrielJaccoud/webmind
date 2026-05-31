/**
 * WebMind i18n Translations
 * Supports: Portuguese (PT-BR) and English (EN)
 */

export type Language = "pt-BR" | "en";

export const translations = {
  "pt-BR": {
    // Navigation
    nav: {
      back: "Voltar",
      history: "Histórico",
      newAnalysis: "Nova Análise",
      agents: "Agentes",
      sharedReport: "Relatório Compartilhado",
      tryWebMind: "Experimente WebMind",
    },

    // Home Page
    home: {
      tagline: "MECANISMO DE INTELIGÊNCIA VISUAL",
      headline: "Decodifique o DNA visual de qualquer site.",
      description:
        "Um enxame de seis agentes especializados de IA lê qualquer URL — linguagem de design, stack de tecnologia, sistema de movimento, padrões UX, tom emocional — e compõe uma Design Bible completa em menos de um minuto.",
      inputPlaceholder: "https://apple.com",
      analyzeButton: "Analisar",
      inspirations: "INSPIRAÇÕES:",
    },

    // Agents Page
    agents: {
      title: "Os Seis Agentes",
      subtitle: "Cada um especializado em uma dimensão da inteligência visual",
      visualAuditor: {
        name: "Visual Auditor",
        description: "Lê a paleta, tipografia, mood e tom emocional do site",
      },
      techDetective: {
        name: "Tech Detective",
        description: "Detecta frameworks, bibliotecas e infraestrutura real",
      },
      motionAnalyst: {
        name: "Motion Analyst",
        description: "Analisa parallax, glassmorphism, animações e easing",
      },
      patternRecognizer: {
        name: "Pattern Recognizer",
        description: "Mapeia padrões UX, layout grid e navegação",
      },
      bibleComposer: {
        name: "Bible Composer",
        description: "Sintetiza todos os agentes em uma Design Bible narrativa",
      },
      modeGenerator: {
        name: "Mode Generator",
        description: "Gera AI Mode (prompts) e Dev Human Mode (tutorial)",
      },
    },

    // Analysis Page
    analysis: {
      designBible: "Design Bible",
      aiMode: "AI Mode",
      devHumanMode: "Dev Human Mode",
      colors: "Cores",
      typography: "Tipografia",
      motionSystem: "Sistema de Movimento",
      uxPatterns: "Padrões UX",
      emotionalTone: "Tom Emocional",
      share: "Compartilhar",
      copied: "Copiado!",
      copyCode: "Copiar Código",
      codeCopied: "Código Copiado!",
      primaryFont: "Fonte Primária",
      secondaryFont: "Fonte Secundária",
      lineHeight: "Altura da Linha",
      letterSpacing: "Espaçamento de Letras",
      overallRhythm: "Ritmo Geral",
      primaryEasing: "Easing Primário",
      effects: "Efeitos",
      navigationStyle: "Estilo de Navegação",
      layoutGrid: "Grid de Layout",
      keyPatterns: "Padrões-Chave",
      bibleComposerNarrative: "Narrativa do Bible Composer",
      pitch: "Pitch",
    },

    // History Page
    history: {
      title: "Histórico de Análises",
      noAnalyses: "Nenhuma análise ainda",
      completed: "Concluído",
      failed: "Falhou",
      processing: "Processando",
      pending: "Pendente",
      createdAt: "Criado em",
      viewAnalysis: "Ver Análise",
    },

    // Share Page
    share: {
      title: "Relatório Compartilhado",
      viewOriginal: "Ver Site Original",
    },

    // Loading / Status
    loading: {
      analyzing: "Analisando...",
      visualAuditorRunning: "Visual Auditor analisando design...",
      techDetectiveRunning: "Tech Detective detectando tecnologias...",
      motionAnalystRunning: "Motion Analyst analisando animações...",
      patternRecognizerRunning: "Pattern Recognizer mapeando padrões...",
      bibleComposerRunning: "Bible Composer sintetizando resultados...",
      modeGeneratorRunning: "Mode Generator gerando outputs...",
    },

    // Errors
    errors: {
      invalidUrl: "URL inválida. Por favor, insira uma URL válida.",
      analysisNotFound: "Análise não encontrada",
      failedToLoad: "Falha ao carregar análise",
      tryAgain: "Tentar Novamente",
    },

    // Auth
    auth: {
      login: "Entrar",
      logout: "Sair",
      loginRequired: "Autenticação necessária",
    },
  },

  en: {
    // Navigation
    nav: {
      back: "Back",
      history: "History",
      newAnalysis: "New Analysis",
      agents: "Agents",
      sharedReport: "Shared Report",
      tryWebMind: "Try WebMind",
    },

    // Home Page
    home: {
      tagline: "VISUAL INTELLIGENCE ENGINE",
      headline: "Decode any website's visual DNA.",
      description:
        "A swarm of six specialized AI agents reads any URL — design language, tech stack, motion system, UX patterns, emotional tone — and composes a complete Design Bible in under a minute.",
      inputPlaceholder: "https://apple.com",
      analyzeButton: "Analyze",
      inspirations: "INSPIRATIONS:",
    },

    // Agents Page
    agents: {
      title: "The Six Agents",
      subtitle: "Each specialized in one dimension of visual intelligence",
      visualAuditor: {
        name: "Visual Auditor",
        description: "Reads the palette, typography, mood and emotional tone",
      },
      techDetective: {
        name: "Tech Detective",
        description: "Detects real frameworks, libraries and infrastructure",
      },
      motionAnalyst: {
        name: "Motion Analyst",
        description: "Analyzes parallax, glassmorphism, animations and easing",
      },
      patternRecognizer: {
        name: "Pattern Recognizer",
        description: "Maps UX patterns, layout grid and navigation",
      },
      bibleComposer: {
        name: "Bible Composer",
        description: "Synthesizes all agents into a narrative Design Bible",
      },
      modeGenerator: {
        name: "Mode Generator",
        description: "Generates AI Mode (prompts) and Dev Human Mode (tutorial)",
      },
    },

    // Analysis Page
    analysis: {
      designBible: "Design Bible",
      aiMode: "AI Mode",
      devHumanMode: "Dev Human Mode",
      colors: "Colors",
      typography: "Typography",
      motionSystem: "Motion System",
      uxPatterns: "UX Patterns",
      emotionalTone: "Emotional Tone",
      share: "Share",
      copied: "Copied!",
      copyCode: "Copy Code",
      codeCopied: "Code Copied!",
      primaryFont: "Primary Font",
      secondaryFont: "Secondary Font",
      lineHeight: "Line Height",
      letterSpacing: "Letter Spacing",
      overallRhythm: "Overall Rhythm",
      primaryEasing: "Primary Easing",
      effects: "Effects",
      navigationStyle: "Navigation Style",
      layoutGrid: "Layout Grid",
      keyPatterns: "Key Patterns",
      bibleComposerNarrative: "Bible Composer Narrative",
      pitch: "Pitch",
    },

    // History Page
    history: {
      title: "Analysis History",
      noAnalyses: "No analyses yet",
      completed: "Completed",
      failed: "Failed",
      processing: "Processing",
      pending: "Pending",
      createdAt: "Created at",
      viewAnalysis: "View Analysis",
    },

    // Share Page
    share: {
      title: "Shared Report",
      viewOriginal: "View Original Site",
    },

    // Loading / Status
    loading: {
      analyzing: "Analyzing...",
      visualAuditorRunning: "Visual Auditor analyzing design...",
      techDetectiveRunning: "Tech Detective detecting technologies...",
      motionAnalystRunning: "Motion Analyst analyzing animations...",
      patternRecognizerRunning: "Pattern Recognizer mapping patterns...",
      bibleComposerRunning: "Bible Composer synthesizing results...",
      modeGeneratorRunning: "Mode Generator generating outputs...",
    },

    // Errors
    errors: {
      invalidUrl: "Invalid URL. Please enter a valid URL.",
      analysisNotFound: "Analysis not found",
      failedToLoad: "Failed to load analysis",
      tryAgain: "Try Again",
    },

    // Auth
    auth: {
      login: "Login",
      logout: "Logout",
      loginRequired: "Authentication required",
    },
  },
};

export function getTranslation(lang: Language, path: string): string {
  const keys = path.split(".");
  let value: any = translations[lang];

  for (const key of keys) {
    if (value && typeof value === "object" && key in value) {
      value = value[key];
    } else {
      return path; // Fallback to key if translation not found
    }
  }

  return typeof value === "string" ? value : path;
}

// Database of 100 Keywords structured by category (V2 Proposed)
const keywordsDatabase = [
    // 1. Fundo de Funil: Contratação Direta (25)
    { id: 1, text: "contratar palestrante motivacional", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 2, text: "palestrante corporativo valor", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 3, text: "quanto custa um palestrante para empresa", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 4, text: "contratar palestrante de liderança", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 5, text: "palestrante empresarial preço", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 6, text: "contratar palestrante para convenção", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 7, text: "palestrante para eventos corporativos", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 8, text: "palestrante para empresas valor", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 9, text: "agendar palestrante motivacional", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 10, text: "contratar palestrante de vendas", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 11, text: "palestrante para convenção de vendas", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 12, text: "palestrantes empresariais renomados", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 13, text: "orçamento palestrante motivacional", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 14, text: "contratar palestrante feminina", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 15, text: "palestrante para workshop empresarial", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 16, text: "contratar mentora para empresas", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 17, text: "palestrante corporativo sul", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 18, text: "palestrante motivacional sudeste", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 19, text: "palestrante para treinamento de equipes", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 20, text: "contratar palestrante de oratória", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 21, text: "palestrante para evento corporativo sp", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 22, text: "palestrante para convenção empresarial", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 23, text: "contratar palestrante de comunicação", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 24, text: "palestrante corporativo alta performance", category: "fundo", adGroup: "01. Contratacao Direta" },
    { id: 25, text: "empresa de palestrantes motivacionais", category: "fundo", adGroup: "01. Contratacao Direta" },

    // 2. Nicho Específico: Treinamentos e Liderança (25)
    { id: 26, text: "palestrante para liderança", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 27, text: "palestrante para equipe de vendas", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 28, text: "treinamento de liderança e comunicação", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 29, text: "palestrante de liderança assertiva", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 30, text: "palestrante para desenvolvimento de líderes", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 31, text: "treinamento motivacional para vendedores", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 32, text: "palestrante sobre liderança feminina", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 33, text: "palestrante inteligência emocional liderança", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 34, text: "palestrante para motivação de equipes", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 35, text: "palestra de liderança para gestores", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 36, text: "palestrante para engajamento de colaboradores", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 37, text: "palestra motivacional para equipe de vendas", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 38, text: "treinamento de liderança corporativa", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 39, text: "palestrante para desenvolvimento de equipes", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 40, text: "palestra de vendas e motivação", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 41, text: "palestrante focado em metas", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 42, text: "palestrante liderança transformadora", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 43, text: "treinamento in company liderança", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 44, text: "palestrante inteligência emocional empresas", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 45, text: "palestra de liderança e trabalho em equipe", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 46, text: "palestrante corporativo inteligência emocional", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 47, text: "palestrante produtividade e foco", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 48, text: "palestrante de liderança e cultura", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 49, text: "palestra de metas para vendedores", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },
    { id: 50, text: "palestrante comportamento organizacional", category: "lideranca", adGroup: "02. Treinamentos e Lideranca" },

    // 3. Nicho Específico: Comunicação e Oratória (25)
    { id: 51, text: "palestrante sobre comunicação", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 52, text: "palestrante de comunicação", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 53, text: "palestrante de comunicação assertiva", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 54, text: "palestrante de comunicação empresarial", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 55, text: "contratar palestrante de comunicação para empresas", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 56, text: "palestrante sobre comunicação interna", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 57, text: "treinamento de comunicação assertiva", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 58, text: "palestra de comunicação para líderes", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 59, text: "palestrante oratória corporativa", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 60, text: "palestra ruídos de comunicação empresa", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 61, text: "treinamento de comunicação corporativa", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 62, text: "palestrante comunicação e feedback", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 63, text: "palestrante oratória para executivos", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 64, text: "palestra comunicação interpessoal empresas", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 65, text: "treinamento comunicação não violenta empresas", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 66, text: "palestrante de oratória e liderança", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 67, text: "palestra como falar em público empresas", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 68, text: "palestrante comunicação e vendas", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 69, text: "palestrante comunicação estratégica", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 70, text: "treinamento de expressão verbal corporativa", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 71, text: "palestra de comunicação de alto impacto", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 72, text: "palestrante comunicação e liderança", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 73, text: "especialista em comunicação empresarial palestra", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 74, text: "palestrante comunicação e relacionamento", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },
    { id: 75, text: "palestra técnicas de apresentação empresas", category: "comunicacao", adGroup: "03. Comunicacao e Oratoria" },

    // 4. Eventos de Calendário: SIPAT, Cooperativas e Datas Especiais (25)
    { id: 76, text: "palestrante para SIPAT", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 77, text: "palestra motivacional para SIPAT", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 78, text: "palestrante SIPAT comunicação e segurança", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 79, text: "palestrante para cooperativas agrícolas", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 80, text: "palestrante para cooperativas", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 81, text: "palestra motivacional para cooperativas", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 82, text: "palestrante cooperativismo e liderança", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 83, text: "palestrante para agroevento", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 84, text: "palestrante para o dia das mulheres", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 85, text: "palestrante feminina para evento corporativo", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 86, text: "palestra motivacional dia do trabalhador", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 87, text: "palestrante para convenção de fim de ano", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 88, text: "palestrante sipat inteligência emocional", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 89, text: "palestra para SIPAT comportamento", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 90, text: "palestrante SIPAT sul", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 91, text: "palestrante SIPAT sp", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 92, text: "palestrante SIPAT minas gerais", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 93, text: "palestra para liderança cooperativa", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 94, text: "palestrante semana da SIPAT", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 95, text: "palestra de comunicação para SIPAT", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 96, text: "palestrante para cooperativas de crédito", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 97, text: "palestrante motivacional agro", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 98, text: "palestra encerramento de ano empresa", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 99, text: "palestrante SIPAT motivacional", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" },
    { id: 100, text: "palestra SIPAT bem estar e saúde mental", category: "eventos", adGroup: "04. Sazonalidades e SIPAT" }
];

// Historical Keywords (extracted from CSV report 3)
const historicalKeywords = [
    { term: "contratar palestrante motivacional", match: "Frase", clicks: 2, impr: 61, ctr: "3,28%", cpc: 7.25, cost: 14.50, conversions: 1.0, diagnosis: "Alta Performance (Core)", actionClass: "keep", actionDesc: "Manter em frase na V2" },
    { term: "sirlei benetti", match: "Exata", clicks: 14, impr: 79, ctr: "17,72%", cpc: 2.01, cost: 28.07, conversions: 1.0, diagnosis: "Alta Performance (Core)", actionClass: "keep", actionDesc: "Manter em exata (Marca)" },
    { term: "sirlei benetti", match: "Frase", clicks: 11, impr: 88, ctr: "12,50%", cpc: 1.66, cost: 18.27, conversions: 1.0, diagnosis: "Alta Performance (Core)", actionClass: "keep", actionDesc: "Manter em exata na V2" },
    { term: "contratar palestrante", match: "Frase", clicks: 25, impr: 471, ctr: "5,31%", cpc: 5.64, cost: 141.00, conversions: 0.0, diagnosis: "Desperdício de Verba", actionClass: "pause", actionDesc: "Pausar / Negativar urgente" },
    { term: "palestrante para SIPAT", match: "Frase", clicks: 5, impr: 66, ctr: "7,58%", cpc: 10.35, cost: 51.75, conversions: 0.0, diagnosis: "Ativo - Alto Custo", actionClass: "optimize", actionDesc: "Monitorar de perto na V2" },
    { term: "palestrante para SIPAT", match: "Exata", clicks: 1, impr: 14, ctr: "7,14%", cpc: 13.44, cost: 13.44, conversions: 0.0, diagnosis: "Removido - Custo/Clique", actionClass: "pause", actionDesc: "Substituído por Frase" },
    { term: "palestrante de comunicação", match: "Frase", clicks: 4, impr: 193, ctr: "2,07%", cpc: 3.94, cost: 15.75, conversions: 0.0, diagnosis: "Removido - CTR Baixo", actionClass: "pause", actionDesc: "Otimizado na V2" },
    { term: "palestrante para liderança", match: "Exata", clicks: 2, impr: 10, ctr: "20,00%", cpc: 7.24, cost: 14.47, conversions: 0.0, diagnosis: "Removido - CPC Alto", actionClass: "pause", actionDesc: "Otimizado para Frase" },
    { term: "palestrante para evento corporativo", match: "Exata", clicks: 1, impr: 6, ctr: "16,67%", cpc: 6.50, cost: 6.50, conversions: 0.0, diagnosis: "Removido - CPC Alto", actionClass: "pause", actionDesc: "Otimizar correspondência" },
    { term: "sirlei benetti palestrante", match: "Frase", clicks: 5, impr: 14, ctr: "35,71%", cpc: 0.79, cost: 3.94, conversions: 0.0, diagnosis: "Removido - Marca", actionClass: "pause", actionDesc: "Otimizado para Exata" },
    { term: "palestrante para empresas", match: "Frase", clicks: 2, impr: 152, ctr: "1,32%", cpc: 3.14, cost: 6.27, conversions: 0.0, diagnosis: "Ativo - Manter", actionClass: "keep", actionDesc: "Manter sob controle" },
    { term: "palestrante para liderança", match: "Frase", clicks: 2, impr: 297, ctr: "0,67%", cpc: 1.39, cost: 2.78, conversions: 0.0, diagnosis: "Ativo - Manter", actionClass: "keep", actionDesc: "Grupo Liderança" },
    { term: "palestrante para cooperativas", match: "Exata", clicks: 0, impr: 0, ctr: "--", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Sem Volume", actionClass: "optimize", actionDesc: "Manter em exata" },
    { term: "palestrante para convenção", match: "Exata", clicks: 0, impr: 3, ctr: "0,00%", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Removido - Pouca busca", actionClass: "pause", actionDesc: "Substituído por Frase" },
    { term: "palestrante sobre comunicação", match: "Frase", clicks: 0, impr: 181, ctr: "0,00%", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Removido - Sem CTR", actionClass: "pause", actionDesc: "Melhorar anúncios" },
    { term: "palestrante para convenção", match: "Frase", clicks: 0, impr: 3, ctr: "0,00%", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Sem Volume", actionClass: "optimize", actionDesc: "Manter em frase" },
    { term: "palestrante para evento corporativo", match: "Frase", clicks: 0, impr: 3, ctr: "0,00%", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Sem Volume", actionClass: "optimize", actionDesc: "Otimizar correspondência" },
    { term: "palestrante para empresas", match: "Exata", clicks: 0, impr: 2, ctr: "0,00%", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Removido - Pouca busca", actionClass: "pause", actionDesc: "Substituído por Frase" },
    { term: "palestrante feminina para evento", match: "Exata", clicks: 0, impr: 0, ctr: "--", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Sem Volume", actionClass: "optimize", actionDesc: "Otimizar para Frase" },
    { term: "contratar palestrante de comunicação para empresas", match: "Exata", clicks: 0, impr: 0, ctr: "--", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Sem Volume", actionClass: "optimize", actionDesc: "Otimizar para Frase" },
    { term: "palestrante sobre comunicação", match: "Exata", clicks: 0, impr: 2, ctr: "0,00%", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Baixa busca", actionClass: "optimize", actionDesc: "Otimizar para Frase" },
    { term: "palestras sirlei benetti", match: "Exata", clicks: 0, impr: 0, ctr: "--", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Sem Volume", actionClass: "optimize", actionDesc: "Otimizar em Frase" },
    { term: "palestrante de comunicação", match: "Exata", clicks: 0, impr: 2, ctr: "0,00%", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Baixa busca", actionClass: "optimize", actionDesc: "Otimizar para Frase" },
    { term: "palestrante para cooperativas agrícolas", match: "Exata", clicks: 0, impr: 0, ctr: "--", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Sem Volume", actionClass: "optimize", actionDesc: "Otimizar correspondência" },
    { term: "palestrante para evento corporativo no Brasil", match: "Exata", clicks: 0, impr: 0, ctr: "--", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Sem Volume", actionClass: "optimize", actionDesc: "Otimizar localização" },
    { term: "palestrante para treinamento empresarial", match: "Exata", clicks: 0, impr: 0, ctr: "--", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Sem Volume", actionClass: "optimize", actionDesc: "Otimizar para Frase" },
    { term: "palestrante para equipe de vendas", match: "Frase", clicks: 0, impr: 0, ctr: "--", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Sem Volume", actionClass: "optimize", actionDesc: "Otimizar correspondência" },
    { term: "sirlei benetti palestrante", match: "Exata", clicks: 0, impr: 0, ctr: "--", cpc: 0.0, cost: 0.0, conversions: 0.0, diagnosis: "Ativo - Sem Volume", actionClass: "optimize", actionDesc: "Manter sob monitoramento" }
];;

// Negative Keywords list
const negativeKeywords = [
    "vagas", "emprego", "trabalhe conosco", "pdf", "gratuito", "curso gratis", 
    "faculdade", "livro", "slide", "curriculo", "gratis", "download", 
    "baixar", "apostila", "tcc", "monografia", "slideshare", "vaga",
    "estágio", "concurso", "como fazer palestra", "criar palestra"
];

// Selection State
let selectedIds = new Set();
let currentCategory = "all";
let currentSearch = "";
let currentMatchType = "phrase"; // "phrase" | "exact" | "broad"

// DOM Elements
const keywordsContainer = document.getElementById("keywordsContainer");
const negativesContainer = document.getElementById("negativesContainer");
const selectedCountBadge = document.getElementById("selectedCount");
const selectAllCheckbox = document.getElementById("selectAll");
const kwSearch = document.getElementById("kwSearch");
const tabButtons = document.querySelectorAll(".tab-btn");
const matchTypeRadios = document.querySelectorAll('input[name="matchType"]');
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toastMsg");

// Buttons Action
const btnCopySelected = document.getElementById("btnCopySelected");
const btnExportCsv = document.getElementById("btnExportCsv");
const btnCopyNegatives = document.getElementById("btnCopyNegatives");

// Simulator DOM Elements
const simBudgetInput = document.getElementById("simBudget");
const simCpcSlider = document.getElementById("simCpc");
const simConversionSlider = document.getElementById("simConversion");
const sliderCpcVal = document.getElementById("sliderCpcVal");
const sliderConvVal = document.getElementById("sliderConvVal");

const resDailyClicks = document.getElementById("resDailyClicks");
const resCpl = document.getElementById("resCpl");
const resMonthlyClicks = document.getElementById("resMonthlyClicks");
const resMonthlyLeads = document.getElementById("resMonthlyLeads");

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
    // Theme Toggle Handler
    setupThemeToggle();
    
    // Render historical keywords comparison table
    renderComparisonTable();

    // Populate Negative tags
    renderNegatives();
    
    // Render Proposed Keywords
    renderKeywords();
    
    // Set up navigation active listeners
    setupNavigation();
    
    // Setup Event Listeners for Filters
    kwSearch.addEventListener("input", (e) => {
        currentSearch = e.target.value.toLowerCase();
        renderKeywords();
    });
    
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentCategory = btn.getAttribute("data-category");
            renderKeywords();
        });
    });
    
    matchTypeRadios.forEach(radio => {
        radio.addEventListener("change", (e) => {
            currentMatchType = e.target.value;
            renderKeywords();
        });
    });
    
    // Selection operations
    selectAllCheckbox.addEventListener("change", (e) => {
        const filteredKws = getFilteredKeywords();
        if (e.target.checked) {
            filteredKws.forEach(kw => selectedIds.add(kw.id));
        } else {
            filteredKws.forEach(kw => selectedIds.delete(kw.id));
        }
        updateSelectionUI();
        renderKeywords();
    });
    
    // Actions
    btnCopySelected.addEventListener("click", copySelectedKeywords);
    btnExportCsv.addEventListener("click", exportCsvGoogleAds);
    btnCopyNegatives.addEventListener("click", copyNegatives);
    
    // Simulator event listeners
    simBudgetInput.addEventListener("input", calculateSimulator);
    simCpcSlider.addEventListener("input", (e) => {
        sliderCpcVal.textContent = formatCurrency(parseFloat(e.target.value));
        calculateSimulator();
    });
    simConversionSlider.addEventListener("input", (e) => {
        sliderConvVal.textContent = e.target.value + "%";
        calculateSimulator();
    });
    
    // Initial run
    calculateSimulator();
});

// Setup Dark/Light Theme Switching
function setupThemeToggle() {
    const themeToggleBtn = document.getElementById("themeToggle");
    if (!themeToggleBtn) return;
    
    // Load theme preference from localStorage
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }
    
    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        const currentTheme = document.body.classList.contains("light-theme") ? "light" : "dark";
        localStorage.setItem("theme", currentTheme);
    });
}

// Render historical keyword comparison table
function renderComparisonTable() {
    const tableBody = document.querySelector("#comparisonTable tbody");
    if (!tableBody) return;
    tableBody.innerHTML = "";
    
    historicalKeywords.forEach(kw => {
        const row = document.createElement("tr");
        
        row.innerHTML = `
            <td><strong>${kw.term}</strong></td>
            <td><code>${kw.match}</code></td>
            <td class="text-center">${kw.clicks}</td>
            <td class="text-center">${kw.impr}</td>
            <td class="text-center">${kw.ctr}</td>
            <td class="text-center">${kw.cpc > 0 ? formatCurrency(kw.cpc) : 'R$ 0,00'}</td>
            <td class="text-center">${kw.cost > 0 ? formatCurrency(kw.cost) : 'R$ 0,00'}</td>
            <td class="text-center">${kw.conversions.toFixed(0)}</td>
            <td>
                <span class="action-tag ${kw.actionClass}">${kw.diagnosis}</span>
                <span style="display:block; font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">${kw.actionDesc}</span>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Format keyword based on match type selection
function formatKeyword(text, type = currentMatchType) {
    if (type === "phrase") {
        return `"${text}"`;
    } else if (type === "exact") {
        return `[${text}]`;
    }
    return text; // Broad Match
}

// Get keywords filtered by search query and category
function getFilteredKeywords() {
    return keywordsDatabase.filter(kw => {
        const matchesCategory = currentCategory === "all" || kw.category === currentCategory;
        const matchesSearch = kw.text.toLowerCase().includes(currentSearch);
        return matchesCategory && matchesSearch;
    });
}

// Render Keywords list in UI
function renderKeywords() {
    keywordsContainer.innerHTML = "";
    const filteredKws = getFilteredKeywords();
    
    if (filteredKws.length === 0) {
        keywordsContainer.innerHTML = `<div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-muted);">
            <i class="fa-solid fa-face-frown" style="font-size: 2rem; margin-bottom: 0.5rem; display: block;"></i>
            Nenhuma palavra-chave encontrada.
        </div>`;
        return;
    }
    
    filteredKws.forEach(kw => {
        const isSelected = selectedIds.has(kw.id);
        const kwItem = document.createElement("div");
        kwItem.className = `keyword-item ${isSelected ? "selected" : ""}`;
        
        const formattedText = formatKeyword(kw.text);
        
        kwItem.innerHTML = `
            <label class="keyword-item-label">
                <input type="checkbox" class="kw-checkbox" data-id="${kw.id}" ${isSelected ? "checked" : ""}>
                <span class="checkmark"></span>
                <span class="keyword-text" title="${formattedText}">${formattedText}</span>
            </label>
            <div class="keyword-actions">
                <button class="btn-icon-copy" title="Copiar este termo" onclick="copyIndividualKeyword('${formattedText}')">
                    <i class="fa-solid fa-copy"></i>
                </button>
            </div>
        `;
        
        // Handle checkbox change in keyword item
        const checkbox = kwItem.querySelector(".kw-checkbox");
        checkbox.addEventListener("change", (e) => {
            if (e.target.checked) {
                selectedIds.add(kw.id);
                kwItem.classList.add("selected");
            } else {
                selectedIds.delete(kw.id);
                kwItem.classList.remove("selected");
            }
            updateSelectionUI();
        });
        
        keywordsContainer.appendChild(kwItem);
    });
    
    // Sync Select All checkbox state
    const allFilteredSelected = filteredKws.length > 0 && filteredKws.every(kw => selectedIds.has(kw.id));
    selectAllCheckbox.checked = allFilteredSelected;
}

// Render negatives tags
function renderNegatives() {
    negativesContainer.innerHTML = "";
    negativeKeywords.forEach(term => {
        const tag = document.createElement("span");
        tag.className = "tag-neg";
        tag.innerHTML = `<i class="fa-solid fa-minus"></i> ${term}`;
        negativesContainer.appendChild(tag);
    });
}

// Update count of selected items
function updateSelectionUI() {
    selectedCountBadge.textContent = `${selectedIds.size} de ${keywordsDatabase.length} selecionadas`;
}

// Show toast notification
function showToast(message, type = "success") {
    toastMsg.textContent = message;
    if (type === "error") {
        toast.style.borderColor = "var(--color-danger)";
        toast.querySelector("i").className = "fa-solid fa-circle-xmark text-danger";
    } else {
        toast.style.borderColor = "var(--color-accent)";
        toast.querySelector("i").className = "fa-solid fa-circle-check text-highlight";
    }
    toast.classList.add("show");
    
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// Copy individual keyword to clipboard
function copyIndividualKeyword(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast("Termo copiado!");
    });
}

// Copy all selected keywords as list
function copySelectedKeywords() {
    if (selectedIds.size === 0) {
        showToast("Nenhuma palavra-chave selecionada!", "error");
        return;
    }
    
    const selectedTexts = keywordsDatabase
        .filter(kw => selectedIds.has(kw.id))
        .map(kw => formatKeyword(kw.text))
        .join("\n");
        
    navigator.clipboard.writeText(selectedTexts).then(() => {
        showToast(`${selectedIds.size} palavras-chave copiadas!`);
    });
}

// Copy negative keywords list
function copyNegatives() {
    const listText = negativeKeywords.join("\n");
    navigator.clipboard.writeText(listText).then(() => {
        showToast("Lista de negativas copiada!");
    });
}

// Export CSV for Google Ads Import (format Campaign, Ad Group, Keyword, Match Type)
function exportCsvGoogleAds() {
    if (selectedIds.size === 0) {
        if (confirm("Nenhuma palavra-chave selecionada. Deseja exportar TODOS os 100 termos?")) {
            keywordsDatabase.forEach(kw => selectedIds.add(kw.id));
            updateSelectionUI();
            renderKeywords();
        } else {
            return;
        }
    }
    
    const selectedKeywords = keywordsDatabase.filter(kw => selectedIds.has(kw.id));
    let csvContent = "data:text/csv;charset=utf-8,Campaign,Ad Group,Keyword,Match Type\n";
    
    selectedKeywords.forEach(kw => {
        const campaignName = "Sirlei Benetti - Pesquisa V2";
        const adGroupName = kw.adGroup;
        
        let matchTypeStr = "Phrase";
        if (currentMatchType === "exact") matchTypeStr = "Exact";
        if (currentMatchType === "broad") matchTypeStr = "Broad";
        
        const cleanText = kw.text.replace(/"/g, '""');
        
        csvContent += `"${campaignName}","${adGroupName}","${cleanText}","${matchTypeStr}"\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `google_ads_sirlei_benetti_v2_${currentMatchType}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showToast(`${selectedKeywords.length} termos exportados para CSV!`);
}

// Sidebar Navigation Smooth scroll and tab toggling
function setupNavigation() {
    const links = document.querySelectorAll(".sidebar-menu a");
    links.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("href").substring(1);
            
            // Update active menu link
            document.querySelectorAll(".sidebar-menu li").forEach(li => li.classList.remove("active"));
            link.parentElement.classList.add("active");
            
            // Toggle visible section
            document.querySelectorAll(".content-section").forEach(sec => sec.classList.remove("active"));
            document.getElementById(targetId).classList.add("active");
            
            // Sync URL hash
            history.pushState(null, null, `#${targetId}`);
        });
    });
    
    // Check initial hash
    if (window.location.hash) {
        const targetId = window.location.hash.substring(1);
        const link = document.querySelector(`.sidebar-menu a[href="#${targetId}"]`);
        if (link) {
            link.click();
        }
    }
}

// Scroll helper to sections
window.scrollToSection = function(sectionId) {
    const link = document.querySelector(`.sidebar-menu a[href="#${sectionId}"]`);
    if (link) {
        link.click();
    }
};

// Formatting utilities
function formatCurrency(val) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
}

// Simulator Math Logic
function calculateSimulator() {
    const budget = parseFloat(simBudgetInput.value) || 0;
    const cpc = parseFloat(simCpcSlider.value) || 1.0;
    const convRate = parseFloat(simConversionSlider.value) || 1;
    
    // Daily
    const dailyClicks = cpc > 0 ? (budget / cpc) : 0;
    
    // Monthly (calculated as 30 days)
    const monthlyBudget = budget * 30;
    const monthlyClicks = dailyClicks * 30;
    const monthlyLeads = monthlyClicks * (convRate / 100);
    
    // CPL (Cost Per Lead)
    const cpl = monthlyLeads > 0 ? (monthlyBudget / monthlyLeads) : 0;
    
    // Update DOM
    resDailyClicks.textContent = dailyClicks.toFixed(1);
    resCpl.textContent = formatCurrency(cpl);
    resMonthlyClicks.textContent = Math.round(monthlyClicks);
    resMonthlyLeads.textContent = Math.round(monthlyLeads);
    
    // Update dynamic explanation text
    const clicksNeededForLead = convRate > 0 ? Math.ceil(100 / convRate) : 0;
    const descText = document.querySelector(".card-results .card-footer span");
    if (descText) {
        descText.innerHTML = `Com CPC de <strong>${formatCurrency(cpc)}</strong> e Taxa de Conversão de <strong>${convRate}%</strong>, você precisa de aproximadamente <strong>${clicksNeededForLead} cliques</strong> para gerar 1 lead. Isso significa que com R$ 16,00/dia (<strong>${dailyClicks.toFixed(1)} cliques/dia</strong>), você levará aproximadamente <strong>${(clicksNeededForLead / dailyClicks).toFixed(1)} dias</strong> para gerar cada lead.`;
    }
}

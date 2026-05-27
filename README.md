# Estratégia de Rede de Pesquisa Google Ads - Sirlei Benetti (V2)

Este repositório contém o **Dashboard Estratégico Interativo** para a reativação e otimização das campanhas de rede de pesquisa no Google Ads da mentora e palestrante **Sirlei Benetti**.

A aplicação foi planejada especificamente para gerenciar um orçamento de **R$ 16,00/dia** focando na máxima eficiência nas regiões **Sul e Sudeste**, visando a conversão de leads por formulário.

## 🚀 Funcionalidades Principais

1. **Painel Geral (Dashboard):** Visão executiva destacando a palavra-chave de alta performance (`contratar palestrante motivacional` com 50% de taxa de conversão histórica), marca própria e o ralo de dinheiro a ser evitado.
2. **Análise Comparativa (Antigas vs Novas):** Tabela dinâmica mapeando os 19 termos históricos do relatório de pesquisa da campanha anterior com métricas reais de Cliques, Impressões, CTR, CPC Médio, Custo e Conversões, além de um diagnóstico e ação estratégica para a campanha nova.
3. **Biblioteca de 100 Termos Propostos:** Dividida em 4 categorias de intenção de busca. Permite:
   - Alternar a correspondência em tempo real (*"Frase"*, *[Exata]*, *Ampla*).
   - Busca em tempo real e seleção múltipla.
   - Cópia em lote de termos formatados para a área de transferência.
   - **Exportação para CSV** estruturado para importação imediata no **Google Ads Editor** ou Interface Web do Google Ads.
4. **Gerenciador de Negativas:** Lista pronta com mais de 20 termos negativos cruciais (vagas, grátis, pdf, etc.) para evitar cliques indesejados.
5. **Simulador de Orçamento & CPC:** Interface para projetar cliques diários, Custo por Lead (CPL) e estimativas mensais variando a taxa de conversão e o CPC médio.
6. **Recomendações da Mentora:** Diretrizes de lances, geolocalização cirúrgica, anúncios responsivos e landing page.

---

## 🎨 Design e Responsividade

- **Tema Claro e Tema Escuro:** Sistema de alternância persistente (`localStorage`) com alto contraste adaptado para leitura confortável.
- **Totalmente Responsivo:** Layout fluido baseado em Flexbox e CSS Grid otimizado para visualização perfeita em:
  - 🖥️ **Desktops e Laptops** (Menu lateral fixo e painéis organizados em colunas)
  - 📁 **Tablets** (Menu lateral convertido em menu superior e tabelas adaptáveis com scroll horizontal)
  - 📱 **Smartphones** (Elementos empilhados verticalmente e sliders adaptados para telas pequenas)

---

## 💻 Como Visualizar Localmente

Basta clonar o repositório ou fazer download dos arquivos e abrir o `index.html` em qualquer navegador moderno.

Se preferir rodar com um servidor local estático:
```bash
# Via npx (requer Node.js)
npx serve .

# Via Python
python -m http.server 8080
```

---

## ☁️ Como Fazer o Deploy na Vercel

O projeto foi configurado com o arquivo `vercel.json` contendo cabeçalhos de segurança básicos para hospedagem estática.

1. Crie um repositório no GitHub e faça o push desta pasta `v2`.
2. Acesse o painel da [Vercel](https://vercel.com/).
3. Clique em **"Add New Project"** e conecte sua conta do GitHub.
4. Importe o repositório deste projeto.
5. Clique em **Deploy**. A hospedagem estática gratuita estará pronta em menos de 1 minuto!

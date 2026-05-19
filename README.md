# Almeida Advogados — Landing Page

Landing page institucional desenvolvida com **Vite + React**, em português brasileiro, para o projeto **Almeida Advogados**.

O projeto utiliza uma estética **dark premium**, com direção visual cinematográfica e controlada: fundo profundo, tipografia leve, espaçamento amplo, hero full-bleed, botões pill com interação animada, loading sofisticado, cursor interativo e CTA principal via WhatsApp.

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Pré-requisitos](#pré-requisitos)
- [Como baixar o projeto](#como-baixar-o-projeto)
- [Instalação das dependências](#instalação-das-dependências)
- [Como rodar o projeto localmente](#como-rodar-o-projeto-localmente)
- [Scripts disponíveis](#scripts-disponíveis)
- [Estrutura geral da landing page](#estrutura-geral-da-landing-page)
- [Identidade visual](#identidade-visual)
- [WhatsApp](#whatsapp)
- [Conteúdo institucional](#conteúdo-institucional)
- [Áreas de atuação mockadas](#áreas-de-atuação-mockadas)
- [Blog](#blog)
- [Testes recomendados](#testes-recomendados)
- [Acessibilidade](#acessibilidade)
- [Próximas alterações planejadas](#próximas-alterações-planejadas)
- [Observações importantes](#observações-importantes)

---

## Sobre o projeto

A **Landing Page Almeida Advogados** é uma página institucional para um escritório de advocacia com foco em uma apresentação visual sofisticada, clara e profissional.

A proposta visual segue uma linha **premium, escura e cinematográfica**, com animações controladas, navegação fluida e comunicação institucional sóbria.

O projeto foi estruturado para apresentar:

- Informações institucionais do escritório
- Áreas de atuação
- Conteúdos simulados de blog
- Chamada para contato via WhatsApp
- Experiência visual refinada em desktop e mobile

---

## Tecnologias utilizadas

Este projeto foi desenvolvido utilizando:

- [Vite](https://vitejs.dev/)
- [React](https://react.dev/)
- JavaScript
- CSS
- HTML

---

## Pré-requisitos

Antes de rodar o projeto localmente, é necessário ter instalado na máquina:

- **Node.js**  
  Recomendado: versão 18 ou superior

- **npm**  
  Normalmente instalado automaticamente junto com o Node.js

Para verificar se o Node.js e o npm estão instalados corretamente, execute no terminal:


node -v
npm -v

## Como baixar o projeto

Clone o repositório para sua máquina local:

```bash
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
```

Depois, acesse a pasta do projeto:

```bash
cd NOME-DO-REPOSITORIO
```

Substitua `SEU-USUARIO` e `NOME-DO-REPOSITORIO` pelos dados reais do repositório no GitHub.

---

## Instalação das dependências

Dentro da pasta do projeto, instale todas as dependências necessárias com:

```bash
npm install
```

Esse comando irá baixar e configurar todos os pacotes necessários para executar o projeto localmente.

---

## Como rodar o projeto localmente

Para iniciar o servidor de desenvolvimento na porta `4000`, execute:

```bash
npm run dev -- --host 0.0.0.0 --port 4000
```

Depois que o servidor iniciar, acesse no navegador:

```txt
http://localhost:4000
```

Caso a porta `4000` já esteja sendo utilizada por outro processo, será necessário liberar a porta ou executar o projeto em outra porta.

---

## Scripts disponíveis

### Iniciar ambiente de desenvolvimento

```bash
npm run dev
```

Esse comando inicia o projeto em modo de desenvolvimento.

Caso queira garantir o uso da porta `4000`, utilize:

```bash
npm run dev -- --host 0.0.0.0 --port 4000
```

### Gerar build de produção

```bash
npm run build
```

Esse comando gera uma versão otimizada do projeto para produção.

### Visualizar build de produção localmente

```bash
npm run preview
```

Esse comando permite visualizar localmente a versão gerada pelo build de produção.

---

## Estrutura geral da landing page

O projeto contém uma landing page institucional composta pelas seguintes seções principais:

- **Home**
- **Sobre**
- **Especialidade**
- **Blog**
- **Contato via WhatsApp**
- **Rodapé**

Também há páginas internas mockadas para artigos do blog, conectadas a perfis fictícios do time.

---

## Identidade visual

A direção visual do projeto segue uma estética **dark premium**, baseada em uma proposta institucional elegante e cinematográfica.

Principais características visuais:

- Fundo escuro e profundo
- Tipografia leve e elegante
- Espaçamento amplo
- Hero full-bleed
- Botões em formato pill
- CTA azul `#5266eb`
- Animações controladas
- Loading inicial com monograma
- Cursor interativo em dispositivos compatíveis
- Imagens com overlay escuro
- Tratamento visual uniforme em fotos externas
- Movimento forte, porém sóbrio

A proposta aprovada para o projeto é chamada de **“cinemático controlado”**, buscando transmitir sofisticação sem exageros visuais.

---

## WhatsApp

Os CTAs principais da landing page apontam para o WhatsApp:

```txt
https://wa.me/5514996295522
```

O link pode ser utilizado com uma mensagem pré-preenchida para facilitar o primeiro contato do usuário com o escritório.

Exemplo de estrutura:

```txt
https://wa.me/5514996295522?text=Olá,%20gostaria%20de%20falar%20com%20o%20Almeida%20Advogados.
```

---

## Conteúdo institucional

As informações institucionais presentes no projeto são **mockadas**, ou seja, foram criadas apenas para fins de demonstração visual e estrutural.

Antes de publicar o projeto em produção, recomenda-se substituir todos os dados fictícios por informações reais, incluindo:

- Nome oficial do escritório
- Advogados responsáveis
- Números de OAB
- Fotos autorizadas
- Qualificações profissionais reais
- Áreas reais de atuação
- Textos institucionais revisados
- Informações de contato oficiais

O conteúdo jurídico deve manter caráter **informativo**, sem promessa de resultado, sem linguagem comercial agressiva e sem captação indevida de clientela.

---

## Áreas de atuação mockadas

O projeto utiliza áreas jurídicas institucionais como referência para composição da landing page:

- Direito empresarial e societário
- Contratos empresariais
- Direito tributário
- Direito trabalhista empresarial
- LGPD e direito digital
- Planejamento patrimonial

Essas áreas são utilizadas apenas como conteúdo demonstrativo e devem ser revisadas antes de qualquer publicação oficial.

---

## Blog

A seção de blog contém cards com artigos mockados e páginas internas simuladas.

O objetivo é demonstrar como o escritório poderia apresentar conteúdos técnicos, institucionais e informativos, mantendo uma linguagem sóbria e adequada ao contexto jurídico.

Antes da publicação real, recomenda-se revisar todos os textos e substituir os conteúdos fictícios por artigos validados pelo escritório.

---

## Testes recomendados

Após rodar o projeto localmente, recomenda-se validar os seguintes pontos:

- Funcionamento em `http://localhost:4000`
- Responsividade em desktop, tablet e mobile
- Header fixo/translúcido
- Menu compacto em dispositivos móveis
- Scroll suave entre seções
- Hero principal
- Seções institucionais
- Cards e páginas internas do blog
- Rodapé
- Links de WhatsApp
- Animação inicial de loading
- Cursor interativo em dispositivos com ponteiro fino
- Hover dos botões com preenchimento circular
- Navegação por teclado
- Estados de foco visível
- Console do navegador sem erros
- Comportamento adequado em telas menores
- Performance visual das imagens externas

---

## Acessibilidade

O projeto deve considerar boas práticas de acessibilidade, incluindo:

- Contraste adequado entre texto e fundo
- Navegação funcional por teclado
- Estados de foco visíveis
- Animações respeitando `prefers-reduced-motion`
- Cursor customizado desativado em dispositivos touch/mobile
- CTAs claros e compreensíveis
- Estrutura semântica adequada no HTML
- Menus acessíveis em dispositivos móveis
- Experiência funcional mesmo sem interações de mouse

---

## Próximas alterações planejadas

Alguns pontos já foram identificados para melhoria em uma próxima rodada de desenvolvimento.

### 1. Ajuste de posicionamento no scroll da navegação

Ao clicar nos links do menu fixo no header, o scroll automático não está posicionando a seção exatamente na altura esperada.

Será necessário ajustar o cálculo de deslocamento considerando a altura do header fixo/translúcido, garantindo que cada seção fique corretamente alinhada no viewport após o clique.

Esse ajuste deve melhorar a experiência de navegação entre as seções:

- Home
- Sobre
- Especialidade
- Blog
- Contato

### 2. Ajuste visual no texto de loading

O texto exibido durante o loading inicial apresenta problemas de proporção na versão web.

Foi identificado que a letra **“G”** está sendo parcialmente cortada e que o tamanho geral do texto está grande demais em relação à composição visual da tela.

A próxima alteração deve revisar:

- Tamanho da fonte no loading
- Altura da linha
- Espaçamento interno
- Responsividade do texto
- Área segura para evitar cortes em letras descendentes
- Proporção do loading em telas desktop
- Adaptação visual em telas menores

### 3. Tratamento de erros e páginas de fallback

Implementar páginas específicas para tratamento de erros e rotas inválidas, garantindo uma experiência mais profissional e consistente quando o usuário acessar uma URL inexistente ou quando ocorrer algum problema inesperado na aplicação.

As páginas planejadas incluem:

- **404 — Página não encontrada**  
  Exibida quando o usuário tenta acessar uma rota inexistente.

- **400 — Requisição inválida**  
  Exibida quando houver algum problema relacionado à solicitação feita pelo usuário.

- **500 — Erro interno**  
  Exibida quando ocorrer uma falha inesperada no sistema ou no carregamento da aplicação.

Essas páginas devem seguir a mesma identidade visual da landing page, mantendo a estética dark premium, tipografia leve, botões pill e CTA de retorno para a página inicial ou contato via WhatsApp.

Também será necessário revisar o roteamento da aplicação para garantir que rotas inválidas sejam direcionadas corretamente para a página **404**, sem quebrar a experiência de navegação.

---

## Observações importantes

Este projeto ainda está em desenvolvimento.

A base visual e estrutural foi planejada para uma apresentação institucional premium, com foco em sofisticação, clareza e boa experiência de navegação.

Antes de qualquer publicação oficial, os conteúdos jurídicos devem ser revisados para garantir conformidade com as normas da OAB, especialmente em relação à publicidade profissional e à comunicação institucional da advocacia.

As informações de advogados, artigos, imagens e qualificações utilizadas no projeto são fictícias e devem ser substituídas por dados reais antes da publicação.

---

## Status do projeto

Projeto em desenvolvimento.

A estrutura inicial, o direcionamento visual e os principais pontos de melhoria já foram definidos. As próximas etapas envolvem refinamento de navegação, ajustes visuais no loading e implementação de páginas de erro.

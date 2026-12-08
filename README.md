# Colégio Batista Inovação

Landing page completa em React + Vite, com CSS próprio, Lenis, ícones Lucide e fontes hospedadas junto com o projeto.

## Executar

Use Node.js 22.12 ou superior. Na pasta deste projeto:

```sh
npm ci
npm run dev
```

O terminal informa o endereço local. Não abra o `index.html` com duplo clique: os módulos precisam de um servidor HTTP.

## Gerar a versão para publicação

```sh
npm run build
npm run preview
```

O build produz a pasta `dist/`, pronta para hospedagem estática. A página já contém o HTML pré-renderizado, permitindo indexação e leitura do conteúdo mesmo antes do JavaScript carregar. O React assume as interações após o carregamento.

Publique **o conteúdo de `dist/`** na raiz do domínio. O código não depende de serviço de backend. Para hospedar em uma subpasta, ajuste também a configuração `base` do Vite e os caminhos dos ativos; a configuração entregue pressupõe a raiz do domínio.

## Organização

```text
public/images/             Logo e imagens fornecidas
public/licenses/           Licenças das fontes e bibliotecas distribuídas
src/components/            Cabeçalho, hero e seções independentes
src/data/content.js        Contatos, links, menu e caminhos das imagens
src/data/news.js           Notícias, textos e imagens das galerias
src/data/testimonials.js   Depoimentos e indicação de verificação
src/hooks/useLenis.js      Rolagem, âncoras, redução de movimento e limpeza
src/hooks/useReveal.js     Animações discretas ao entrar na tela
src/styles/global.css     Cores, fontes, componentes comuns e primeira dobra
src/styles/sections.css   Seções e adaptações responsivas
scripts/prerender.mjs     Geração do HTML estático após o build
index.html                Metadados de busca e compartilhamento
```

## Conteúdo e materiais

- A logo e as fotos são cópias dos arquivos enviados. Não foram usadas fotografias genéricas ou imagens geradas de estudantes.
- As capturas institucionais foram consideradas como referência editorial e permanecem em `public/images/`. Dados do briefing têm prioridade sobre o HTML anexado.
- As imagens conservam os registros originais, incluindo elementos que já faziam parte das capturas. O enquadramento dos cartões é feito por CSS; as galerias mostram as imagens completas. Arquivos originais em resolução maior poderão substituir as capturas sem alterar os componentes.
- A foto na seção Integral registra o Desfile Cívico, como informa a legenda; não é apresentada como registro de uma aula do Integral.
- O ano letivo de matrículas não foi inventado: o badge usa “Matrículas abertas”.
- As três notícias são geradas a partir de dados locais. “Ver atividade” abre uma galeria acessível. Não há CMS, sincronização automática com Instagram nem datas presumidas.

## Pontos editoriais antes da divulgação pública

1. **Depoimentos:** os dois textos são demonstrativos e estão identificados tanto na página quanto no código. Substitua por relatos reais autorizados, preencha `name` e altere `verified` para `true` somente após confirmação. O aviso desaparece quando todos os relatos são verificados.
2. **Localização:** o briefing não fornece o número do imóvel ou um pin exato. O mapa mostra a busca pela região da Av. Camapuã, Novo Aleixo. Substitua pelo endereço completo ou pelo link oficial do estabelecimento quando disponível.
3. **Privacidade:** o rodapé contém um aviso textual de política em atualização, sem link quebrado. Publique a política aprovada e associe seu endereço quando estiver disponível. A página não coleta dados por formulário nem inclui analytics.
4. **Compartilhamento:** configure `og:url` e uma imagem oficial autorizada de compartilhamento (`og:image`) com URLs absolutas no domínio definitivo. Nenhuma imagem de compartilhamento foi inventada.

## Interações e acessibilidade

- CTAs de WhatsApp para `5592994754591`, com mensagens contextuais codificadas corretamente.
- Menu móvel com estado expandido, teclado, Escape e fechamento ao navegar.
- Galerias com `<dialog>` nativo: foco no botão de fechar, Escape, devolução do foco e bloqueio da rolagem de fundo.
- Lenis com um ciclo `requestAnimationFrame`, descarte na desmontagem e reinicialização ao mudar a preferência de movimento.
- `prefers-reduced-motion`: rolagem imediata e remoção das animações.
- Âncoras compensam a altura do cabeçalho fixo e movem o foco para o conteúdo de destino.
- Skip link, títulos semânticos, foco visível, textos alternativos e mapa com título.
- Fotos abaixo da primeira dobra e mapa com carregamento tardio. A foto principal tem prioridade de carregamento.
- Fontes locais: Outfit e DM Sans. Nenhuma chamada ao Google Fonts é necessária.
- Ano do rodapé atualizado no navegador, preservando compatibilidade com o HTML pré-renderizado.

## Referências técnicas

- Vite: https://vite.dev/
- React: https://react.dev/
- Lenis: https://github.com/darkroomengineering/lenis
- Lucide: https://lucide.dev/

O endereço de referência visual foi usado somente para orientar ritmo e hierarquia. A identidade, a copy e os componentes desta aplicação foram desenvolvidos para o CBI.

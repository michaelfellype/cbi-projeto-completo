# Verificação da entrega

## Resultado

A aplicação foi executada em desenvolvimento e compilada com sucesso. A versão de produção foi aberta no navegador e conferida após a hidratação do React, sem erros ou avisos de aplicação no console nessa verificação final.

## Verificações realizadas

- Larguras de 360, 390, 768, 1024, 1440 e 1920 px: nenhuma rolagem horizontal acidental detectada.
- Navegação móvel por teclado: abertura com Enter, estado `aria-expanded` e fechamento ao selecionar um destino.
- Navegação por âncoras: destinos existentes, compensação de 108 px para o cabeçalho desktop e foco transferido ao destino.
- Galeria de notícias: abertura, foco inicial no botão de fechar, fechamento com Escape, devolução do foco ao botão de origem e restauração da rolagem da página.
- WhatsApp: todos os links usam o número `5592994754591`; mensagens codificadas corretamente. Nenhuma mensagem foi enviada durante os testes.
- Mapa: iframe carregado, título descritivo, carregamento tardio e link de localização disponível.
- HTML de produção: pré-renderizado, um único H1, todas as oito seções presentes e caminhos dos ativos locais existentes.
- Imagens: textos alternativos presentes e nenhuma imagem quebrada entre os ativos carregados na verificação visual.
- Fontes: fornecidas localmente, sem dependência do Google Fonts em tempo de execução.
- Lenis: testes do código do hook com limites de navegador simulados confirmaram um único ciclo RAF, limpeza dos eventos e da instância, pausa na galeria, respeito a links externos e ativação/desativação ao mudar `prefers-reduced-motion`. A preferência do sistema do usuário não foi alterada.

## Pendências de conteúdo

- Substituir os dois relatos demonstrativos por depoimentos reais autorizados.
- Confirmar o número do imóvel ou o pin oficial. O mapa atual identifica a região informada.
- Fornecer uma política de privacidade aprovada e uma imagem oficial de compartilhamento, se desejadas.

As notícias são dados locais editáveis, não uma integração automática com Instagram. A aplicação não contém formulário, CMS ou analytics.

## Publicação

O pacote inclui `dist/` pronto para hospedagem estática e o código-fonte para manutenção. Os testes acima foram feitos na versão de produção local. A publicação no Sites foi autorizada pelo proprietário e está configurada para acesso privado, sem outros visitantes ou grupos autorizados.

# Cardápio digital — Alegria em forma de Sorvete

Versão estática do cardápio baseada nas informações disponíveis em https://qrco.de/bd27py. A interface não usa imagens: os destaques visuais são feitos com tipografia e CSS.

## Arquivos

- `index.html`: estrutura e conteúdo da página.
- `styles.css`: paleta amarela e marrom, tipografia, layout e regras responsivas.
- `script.js`: produtos, filtros, busca, carrinho e formulário demonstrativo.
- `PROMPT.txt`: brief que descreve o objetivo e as restrições para futuras alterações.

## Visualizar

Abra `index.html` em um navegador. É necessária conexão com a internet para carregar as fontes externas.

## Atualizar produtos

No início de `script.js`, edite a lista `products`. Para produtos com sabores, informe grupos em `flavorGroups`; para tamanhos, use `options` com `size`, `volume` e `price` (como no Pop Shake). Confirme os preços com a empresa antes de ativar pedidos reais.

## Importante

O formulário de entrega/pagamento é apenas uma demonstração visual: não envia pedidos, cobra pagamentos nem calcula uma entrega real. Antes de publicar para clientes, confirme as informações comerciais e conecte o fluxo a um serviço real de pedidos/pagamento.

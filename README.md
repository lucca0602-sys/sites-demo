# Velha Navalha Barbearia (site de exemplo)

Modelo estático (HTML, CSS e JS, sem build) para apresentar a donos de barbearia.
Nome, preços, endereço e telefone são fictícios.

## Adaptar para um cliente
1. `config.js`: WhatsApp, serviços, preços e horários.
2. `index.html`: nome, textos e endereço. Remova o aviso de exemplo e o `noindex`.
3. `img/`: troque as fotos (`capa.jpg`, `salao.jpg`, `ferramentas.jpg`, `corte.jpg`, `navalha.jpg`, `barba.jpg`).

## Rodar local
`python3 -m http.server`

## Proposta personalizada
Acrescente `?nome=Nome+da+Barbearia` ao link (ou use o botão "Copiar link para cliente").
A prévia do link no WhatsApp (`img/previa.jpg`) continua com o nome do exemplo.

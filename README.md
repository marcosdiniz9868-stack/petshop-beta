# Focinho Gelado

Site estático (HTML, CSS, JavaScript). Abra `index.html` no navegador; para publicar, envie a pasta inteira a qualquer hospedagem.

## Trocar antes de publicar (tudo é fictício)

Em `index.html`:

- WhatsApp: substitua todas as ocorrências de `5500000000000` (55 + DDD + número) e o texto `(00) 00000-0000`.
- Nome "Focinho Gelado", endereço, horários e textos dos serviços.
- Seção "Aberto das 9h": anos de loja e hora de fechar de cada dia (mude o `data-alvo` e o texto). Os horários também aparecem no contato.
- Seção "Quanto custa": todos os preços são inventados. Só anuncie vacina se houver médico-veterinário.
- Rodapé: endereço e WhatsApp aparecem lá também.
- Mapa: no `src` do `<iframe>`, troque `q=...` pelo endereço real.

## Fotos

Em `assets/img/`, vindas do [Unsplash](https://unsplash.com/license) (uso gratuito). Troque por fotos da sua loja mantendo os mesmos nomes. As da galeria ficam em `galeria/` e as cartas decorativas em `cartas/`.

## Animações

Os componentes do [React Bits](https://reactbits.dev) estão em `src/reactbits/` (código original e licença; só o `GooeyNav.jsx` tem uma correção nossa, marcada com "Correção local") e são ligados à página em `src/ilhas.jsx`. O site usa o arquivo pronto `js/reactbits.js`; depois de mudar algo em `src/`, gere-o de novo:

```
npm install
npm run build
```

## Verificação

`node check.js` confere links internos, arquivos e o número de WhatsApp.

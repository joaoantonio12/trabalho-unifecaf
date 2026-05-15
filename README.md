# Nexa IA — Site Institucional

Site institucional single-page para uma agência fictícia de IA e Automação, desenvolvido com **Bootstrap 5** (abordagem low-code) e customização manual em HTML/CSS/JS. Trabalho acadêmico da disciplina **Padrões Web para No-Code e Low-Code** — UniFECAF.

## Tecnologias

- HTML5 semântico
- CSS3 customizado (variáveis CSS, animações, override de tokens do Bootstrap)
- JavaScript (Vanilla, sem frameworks)
- [Bootstrap 5.3](https://getbootstrap.com/) via CDN
- [Bootstrap Icons](https://icons.getbootstrap.com/) via CDN
- Fonte [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
- Integração com a API pública [ViaCEP](https://viacep.com.br/) para preenchimento automático de endereço

## Como rodar localmente

1. Clone ou baixe esta pasta.
2. Abra o arquivo `index.html` direto no navegador,
3. Ou use a extensão **Live Server** (VS Code) para hot reload.

> Não há etapa de build. É HTML, CSS e JS estáticos.

## Versão publicada

Acesse: `https://<seu-usuario>.github.io/<nome-do-repositorio>/`
*(substitua pelo link real após publicar no GitHub Pages — ver passo a passo abaixo)*.

## Funcionalidades principais

- Header sticky com navegação por âncoras
- Hero animado e CTA para contato
- Grade responsiva de 4 serviços com hover effect
- Seção "Sobre" com cards de estatísticas
- Formulário de contato com:
  - Validação client-side
  - **Preenchimento automático de endereço via ViaCEP** ao digitar o CEP
  - Mensagem de sucesso visual (sem backend — o payload é logado no console)
- Botão de WhatsApp flutuante
- Mobile first, acessível (HTML semântico, labels, contraste, focus visível)

## Estrutura de arquivos

```
trabalho-unifecaf/
├── index.html         # site single-page completo
├── style.css          # CSS customizado (sobre o Bootstrap)
├── script.js          # ViaCEP, validação e interações
├── README.md          # este arquivo
├── relatorio.pdf      # parte teórica do trabalho
└── roteiro-video.md   # roteiro do vídeo de apresentação
```

## Como customizar o número de WhatsApp

Abra `index.html` e localize a tag `<a class="whatsapp-float" ...>`. Substitua o número no atributo `href`:

```html
<a href="https://wa.me/55XXXXXXXXXXX?text=..." class="whatsapp-float" ...>
```

Formato: **55** (Brasil) + **DDD** (sem zero) + **número** (sem espaços, traços ou parênteses).
Exemplo: `5511987654321` para um celular de São Paulo.

## Como publicar no GitHub Pages

1. Crie um novo repositório público no GitHub (ex: `trabalho-unifecaf`).
2. Faça o upload dos arquivos desta pasta para a raiz do repositório.
3. No repositório, vá em **Settings → Pages**.
4. Em **Branch**, selecione `main` (ou `master`) e a pasta `/ (root)`. Salve.
5. Aguarde alguns segundos e o link aparecerá no topo da página de Pages.

## Licença

Uso acadêmico. Conteúdo fictício.

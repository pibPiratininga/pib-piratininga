# Site PIB Piratininga

Site institucional estático desenvolvido com HTML, CSS e JavaScript puro, preparado para publicação no Cloudflare Pages.

## Estrutura

- `index.html`: conteúdo e estrutura da página.
- `css/style.css`: identidade visual, layout e responsividade.
- `js/main.js`: menu mobile e ano automático no rodapé.
- `assets/logo-pib.svg`: símbolo provisório em SVG.

## 1. Testar no computador

1. Extraia o ZIP para uma pasta.
2. Abra `index.html` no navegador.
3. Confira a navegação em desktop e celular.

Para desenvolvimento, recomenda-se usar o Visual Studio Code com a extensão Live Server. Abra a pasta do projeto e clique em **Go Live**.

## 2. Informações que precisam ser confirmadas antes da publicação

Pesquise no `index.html` pelos textos abaixo e substitua pelos dados oficiais:

- `Inserir endereço completo da igreja`
- `Dias e horários a confirmar`
- `Horário a confirmar`
- `Quinta-feira • 20h (confirmar antes da publicação)`

Confirme também os textos de apresentação, ministérios, doutrina e programação com a liderança da igreja. As fotografias atuais são imagens demonstrativas carregadas do Unsplash; substitua-as por fotos autorizadas da igreja quando disponíveis.

## 3. Publicar no Cloudflare Pages

### Opção recomendada: upload direto

1. Crie ou acesse sua conta em https://dash.cloudflare.com/
2. Entre em **Workers & Pages**.
3. Escolha **Create application** e depois **Pages**.
4. Selecione **Upload assets** (ou a opção equivalente de upload direto).
5. Nomeie o projeto, por exemplo `pib-piratininga`.
6. Envie o conteúdo da pasta do projeto, mantendo `index.html` na raiz.
7. Conclua a implantação e teste o endereço `*.pages.dev` fornecido pela Cloudflare.

### Alternativa: Git

É possível colocar os arquivos em um repositório GitHub e conectar o repositório ao Cloudflare Pages. Para este site estático, não é necessário comando de build. O diretório de saída é a raiz do projeto.

## 4. Conectar pibpiratininga.com

Faça isso somente depois de testar a versão `pages.dev`.

1. No Cloudflare Pages, abra o projeto e vá em **Custom domains**.
2. Adicione `www.pibpiratininga.com` e siga as instruções exibidas.
3. Adicione também `pibpiratininga.com` (domínio raiz), se desejar que ambos funcionem.
4. A Cloudflare mostrará os registros DNS necessários.

Como o domínio está registrado na Squarespace e o DNS atual pode conter registros do Google Workspace, não altere os nameservers nem exclua registros MX, TXT ou CNAME existentes sem antes fazer uma cópia completa da zona DNS e planejar a migração. A conexão pode exigir uma configuração específica para domínio externo.

## 5. E-mail institucional

O site não substitui o Google Workspace. Preserve os registros MX e os registros de autenticação de e-mail (SPF, DKIM e DMARC). Depois da conexão do site, teste o recebimento e o envio de mensagens.

## Observações

- Este é um site estático: não possui painel administrativo nem banco de dados.
- Para alterar textos, edite `index.html`.
- Para alterar cores, fontes, espaçamentos e layout, edite `css/style.css`.
- Para alterar interações, edite `js/main.js`.
- Não publique informações de endereço, horários ou contatos sem confirmação da igreja.

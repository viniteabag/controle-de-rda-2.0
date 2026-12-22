# Controle de RDA 2.0 (somente Netlify)

- Páginas: `public/`
- API: `netlify/functions/`
- Dados (usuários, sessões, RDAs e PDFs): Netlify Blobs

## Publicar
1. Envie esta pasta para um repositório no GitHub e importe-o no Netlify
   (ou use `npm install` e `npx netlify deploy --prod`).
   Arrastar e soltar a pasta no site **não** publica as Functions.
2. No Netlify, em variáveis de ambiente, crie `ADMIN_EMAIL`, `ADMIN_PASSWORD`
   (senha forte) e, se quiser, `ADMIN_NAME`.
3. Faça um novo deploy e entre com esse e-mail e senha: o administrador é criado
   no primeiro login. Depois disso, `ADMIN_PASSWORD` pode ser removida.

## Rodar localmente
    npm install
    npx netlify dev

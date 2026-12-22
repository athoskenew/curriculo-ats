# Criador de Currículo ATS Grátis em Português

Microproduto web 100% estático, sem cadastro e com privacidade local (`localStorage`), otimizado para sistemas ATS (Gupy, LinkedIn, InfoJobs, Greenhouse) e exportação limpa em PDF A4 (`@media print`) ou texto puro.

- **Produção:** https://curriculo.191-252-92-53.sslip.io/
- **Stack:** HTML5 + CSS3 + Vanilla JS (zero dependências externas)

## Interface 2.0

Site estático, sem build: o que está no repositório é o que vai para `/var/www/curriculo-ats`.

- `cetrel/cetrel.js`: Cetrel Components 0.22.0, só os componentes usados aqui (botão, campos, data, segmentado, sanfona, diálogo, aviso, selo, progresso, ícone, tema). `cetrel/tokens.css` é a cópia dos tokens da mesma versão.
- `kit.css` e `kit.js`: visual e comportamento comuns às 11 ferramentas. São iguais em todos os repositórios; ao mudar um, copie para os outros. A cor da ferramenta vem de `<html data-kit="...">`.
- `app.js`: cálculo e ligação com a página.
- `app.css`: só o que esta ferramenta tem de próprio.

Ao publicar uma mudança, troque o `?v=` dos arquivos no `<head>` para o navegador buscar a versão nova.
Um `ct-field` criado por `innerHTML` só aceita `.value` depois de entrar na página.

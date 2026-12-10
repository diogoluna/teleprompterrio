# Teleprompter Rio (`teleprompterrio.com.br`)

Site estático em **Astro** focado em velocidade, conversão direta via WhatsApp e posicionamento orgânico (SEO local + GEO para mecanismos de IA).

## Páginas e Arquitetura
- `/` — Home comercial com prova visual real, portfólio, clientes, comparação de modelos e WhatsApp 1-clique
- `/teleprompter-presidencial/` — Palcos, púlpitos e convenções
- `/teleprompter-de-chao/` — Dog House / retorno para shows e apresentadores
- `/teleprompter-para-gravacao/` — Câmera (DSLR, mirrorless e cinema)
- `/teleprompter-para-eventos/` — Eventos corporativos e congressos no RJ
- `/operador-de-teleprompter/` — Operação técnica presencial ao vivo
- `/quanto-custa-teleprompter/` — Fatores de orçamento transparente
- `/areas-atendidas/` — Rio de Janeiro, Niterói e Região Metropolitana
- `/portfolio/` — Galeria completa de produções reais e clientes
- `/sobre/` — Origem operacional e atendimento
- `/orcamento/` — Atendimento direto no WhatsApp

## Build e Deploy
```bash
npm install
npm run build
```
O conteúdo compilado para deploy estático (`public_html`) é gerado em `dist/`, já incluindo `sitemap-index.xml`, `robots.txt`, `llms.txt` e `.htaccess` (301 canônico + HSTS + redirects legados WordPress).

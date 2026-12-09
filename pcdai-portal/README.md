# Portal PCdaI — aplicação inicial

Portal institucional em Next.js + TypeScript + Prisma + PostgreSQL. A identidade visual segue o briefing fornecido. O projeto contém páginas públicas, formulário de filiação persistido, login com cookie HTTP-only assinado, portal do filiado, painel com indicadores reais e estrutura de dados para os demais módulos.

## Importante: o que está pronto e o que ainda exige implementação

Este ZIP é uma **base funcional de aplicação**, não uma alegação de que todos os 20 módulos do briefing estejam finalizados. Já estão implementados: navegação pública; páginas institucionais iniciais; notícias publicadas em leitura; formulário de filiação com protocolo e persistência; autenticação; portal privado; painel administrativo com contagens do banco; listagem administrativa de pedidos; schema PostgreSQL abrangendo usuários, filiações, diretórios, dirigentes, notícias, propostas, eventos, documentos, votações, ouvidoria e auditoria.

Ainda precisam ser concluídos antes de uso real: fluxo administrativo de aprovar/rejeitar filiações e provisionar conta; CRUD completo de cada módulo; recuperação de senha por e-mail; MFA; rate limiting distribuído; CSRF/origin hardening para endpoints mutáveis; editor de notícias conectado a API; armazenamento privado de documentos; geração e validação de QR Code; sistema de votação com janela/eligibilidade/auditoria transacional; ouvidoria com controles de acesso e retenção; backup monitorado; testes automatizados; revisão jurídica/LGPD e política de privacidade final.

**Não use para coletar dados reais nem anuncie como sistema pronto de produção antes de concluir e auditar esses itens.** O formulário coleta dados pessoais; publique aviso de privacidade, defina controlador, finalidade, retenção, canal do titular e medidas de segurança antes de abrir inscrições.

## Requisitos

- Node.js 20+
- PostgreSQL 15+
- npm

## Instalação local

1. Extraia o ZIP.
2. Crie um banco PostgreSQL.
3. Copie `.env.example` para `.env`.
4. Configure `DATABASE_URL`, `SESSION_SECRET` (mínimo 32 caracteres aleatórios) e `APP_URL`.
5. Execute:

```bash
npm install
npx prisma generate
npx prisma db push
```

6. Crie a primeira conta administrativa usando variáveis de ambiente temporárias:

```bash
# Linux/macOS
ADMIN_EMAIL="admin@seudominio.com" ADMIN_PASSWORD="uma-senha-com-14-ou-mais-caracteres" npx tsx prisma/seed.ts

# PowerShell
$env:ADMIN_EMAIL="admin@seudominio.com"
$env:ADMIN_PASSWORD="uma-senha-com-14-ou-mais-caracteres"
npx tsx prisma/seed.ts
```

7. Inicie:

```bash
npm run dev
```

Abra `http://localhost:3000`.

## Publicação

Hospede o Next.js em uma plataforma compatível com Node.js e configure PostgreSQL gerenciado. Configure os segredos no painel da hospedagem, nunca em arquivos públicos ou no frontend. Execute `npx prisma db push` no ambiente de implantação. Não publique `.env`, senhas, tokens ou credenciais no Git.

Um site estático (somente HTML hospedado em páginas estáticas) não atende ao requisito de autenticação segura, banco persistente, permissões no servidor e área administrativa. Por isso esta versão exige backend e banco.

## Configurações institucionais

O convite do Discord, redes sociais, estatuto, dirigentes e dados históricos devem ser cadastrados somente depois de confirmados pela administração. Não foram inventados nomes, números, datas históricas ou estatísticas.

## Segurança

O cookie de sessão é HTTP-only, SameSite=Lax, assinado com HMAC e Secure em produção. Senhas são verificadas com bcrypt. Permissões são consultadas no servidor. Antes de produção, complemente com limitação de tentativas, MFA, recuperação de senha, proteção CSRF/origin, monitoramento, backup e testes de segurança. Faça revisão de dependências e atualizações antes de publicar.

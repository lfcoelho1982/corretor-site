# Luiz Felipe Coelho — Corretor de Imóveis

Site institucional estático (HTML + CSS + JS puro) pronto para hospedagem no **GitHub Pages**.

## 📁 Estrutura

```
corretor-site/
├── index.html           ← Arquivo principal
├── styles.css           ← Estilos
├── script.js            ← Carrossel automático
├── CNAME                ← Subdomínio: corretor.luizfcoelho.com.br
├── assets/
│   ├── logo.png
│   └── familia.jpg
└── empreendimentos/     ← Coloque aqui os banners do carrossel
    ├── banner1.jpg
    ├── banner2.jpg
    └── banner3.jpg
```

## 🔄 Como adicionar novos banners ao carrossel

O carrossel **detecta automaticamente** as imagens da pasta `empreendimentos/`.

1. Coloque a imagem na pasta `empreendimentos/`
2. Nomeie sequencialmente: `banner4.jpg`, `banner5.jpg`, `banner6.jpg`...
3. Formatos aceitos: `.jpg`, `.jpeg`, `.png`, `.webp`
4. Faça commit no GitHub — pronto!

> ⚠️ Mantenha os nomes sequenciais sem pular números. O script para de procurar no primeiro número que faltar.

## 🚀 Publicando no GitHub Pages

1. Crie um repositório no GitHub (ex.: `corretor-site`)
2. Faça upload de todos os arquivos deste diretório
3. Vá em **Settings → Pages**
4. Em **Source**, selecione `Deploy from a branch` → branch `main` → pasta `/ (root)` → Save
5. Aguarde o deploy (1–2 min)
6. Configure o DNS no seu provedor de domínio:
   - Crie um **CNAME** apontando `corretor` → `SEU_USUARIO.github.io`
7. O arquivo `CNAME` já está configurado com `corretor.luizfcoelho.com.br`

## 📞 Contato

- WhatsApp / Telefone: +55 21 99150-5012
- E-mail: engluizfelipecoelho@gmail.com
- CRECI: 67496

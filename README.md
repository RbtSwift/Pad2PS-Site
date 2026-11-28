<div align="center">

<img src="pad2ps-logo.svg" alt="Pad2PS" width="96" />

# Pad2PS — Portal oficial

**O hub do ecossistema Pad2PS: Dock, Launcher, Controller e Connect.**

[![Site](https://img.shields.io/badge/site-pad2ps.com.br-FF2A85?style=flat-square)](https://www.pad2ps.com.br)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-A855F7?style=flat-square)](LICENSE)

</div>

---

## O que é este repositório

Este é o site institucional do ecossistema (`pad2ps.com.br`): landing page, vitrine dos quatro
projetos, downloads, documentação e páginas de termos e contato.

Ele é **separado** da aplicação web do Controller. A aplicação completa — testador de controle,
tradução visual X-Input → PlayStation, treino de combos, overlay para OBS e controle virtual Wi-Fi —
continua no repositório [Pad2PS-Controller](https://github.com/RbtSwift/Pad2PS-Controller) e é
servida em **[pad2ps.com.br/controller](https://pad2ps.com.br/controller)**.

| Projeto | Repositório | Onde roda |
| --- | --- | --- |
| Pad2PS Dock | [RbtSwift/Pad2PS-Dock](https://github.com/RbtSwift/Pad2PS-Dock) | GNOME Shell 45–51 |
| Pad2PS Launcher | [RbtSwift/Pad2PS-Launcher](https://github.com/RbtSwift/Pad2PS-Launcher) | Linux, Windows, Android |
| Pad2PS Controller | [RbtSwift/Pad2PS-Controller](https://github.com/RbtSwift/Pad2PS-Controller) | Web (`/controller`), Linux, Windows, Android |
| Pad2PS Connect | [RbtSwift/Pad2PS-Connect](https://github.com/RbtSwift/Pad2PS-Connect) | Linux, Windows, Android |

## Estrutura

```
index.html          landing page do ecossistema + vitrine dos 4 projetos
termos.html         termos de uso e privacidade
contato.html        canais de contato
css/site.css        estilos do portal (tema escuro, magenta #FF2A85)
js/site.js          menu, estado do cabeçalho e versões vindas da API do GitHub
logos/              logos dos quatro projetos (Dock, Launcher, Controller, Connect)
pad2ps-logo.svg     marca do portal (SVG e PNG)
favicon.svg/.ico    favicon do site
og-image.png        imagem de OpenGraph (1200 × 630)
vercel.json         cabeçalhos de cache/segurança
```

O site é servido direto da raiz do repositório — não há etapa de build.

## Rodar localmente

Como o site é estático, basta servir a pasta:

```bash
python3 -m http.server 8080
# abra http://localhost:8080
```

## Publicar

O projeto é estático e não precisa de build. Na Vercel, importe este repositório e mantenha o
diretório raiz como saída — `vercel.json` já define `cleanUrls` e os cabeçalhos.

A aplicação do Controller é publicada a partir do repositório
[Pad2PS-Controller](https://github.com/RbtSwift/Pad2PS-Controller) e responde em `/controller`.

## Identidade visual

As marcas oficiais ficam na raiz: `pad2ps-logo.svg` (portal), `favicon.svg`, `favicon.ico`,
`apple-touch-icon.png` e `og-image.png` (1200 × 630). As logos de cada aplicativo estão em
`logos/`.

## Licença

MIT — veja [LICENSE](LICENSE). © 2026 Pad2PS · Ravi Rosa.

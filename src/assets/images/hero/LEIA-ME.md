# Imagens do hero

Coloque aqui as imagens da seção hero (topo do site).

- **Formato:** WebP de preferência (PNG só se precisar de transparência). Não suba o original pesado.
- **Tamanho:** até ~1600 px de largura e ~300 KB por imagem.
- **Nome:** minúsculo, sem acento e sem espaço. Ex.: `foto-perfil.webp`, `fundo-hero.webp`.
- **Como usar no código:** importe a imagem no componente, assim o Vite otimiza e versiona o arquivo:

```tsx
import fotoPerfil from '../assets/images/hero/foto-perfil.webp'

<img src={fotoPerfil} alt="Nickolas Mello" />
```

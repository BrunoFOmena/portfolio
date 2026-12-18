// Prepara as fotos a partir dos originais da raiz do projeto (que ficam fora do git):
//   - corrige a rotação e remove os metadados (localização, modelo do celular etc.)
//   - reduz para um tamanho adequado à web
//   - gera o avatar (rosto) e a imagem de prévia para redes sociais
// Uso: node scripts/prepare-images.mjs  (rodar de novo só quando trocar as fotos)
//
// Fotos em HEIC de verdade precisam ser convertidas para JPG antes (o sharp não lê HEVC).
import sharp from "sharp";

const OUT = "src/assets";

// Fotos inteiras, exibidas em moldura.
for (const [src, dest] of [
  ["IMG_1457.HEIC", "foto-hero.jpg"], // é um JPEG com extensão .HEIC
  ["IMG_1456.JPG.jpeg", "foto-sobre.jpg"],
]) {
  const info = await sharp(src)
    .rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(`${OUT}/${dest}`);
  console.log(dest, `${info.width}x${info.height}`);
}

// Avatar: recorte quadrado do rosto (IMG_1455, convertida de HEIC para JPG).
const face = { left: 600, top: 400, width: 1880, height: 1880 };
const avatar = sharp("IMG_1455.jpg").rotate().extract(face);
await avatar
  .clone()
  .resize(512, 512)
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(`${OUT}/avatar.jpg`);
await avatar.clone().resize(600, 600).jpeg({ quality: 85, mozjpeg: true }).toFile("public/og.jpg");
console.log("avatar.jpg e public/og.jpg prontos");

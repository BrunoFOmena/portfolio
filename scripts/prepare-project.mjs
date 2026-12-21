// Prepara o vídeo e os prints de um projeto a partir dos originais em PORTFOLIO/ (fora do git).
// Uso: FFMPEG=/caminho/do/ffmpeg node scripts/prepare-project.mjs alvora-odonto
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const projects = {
  "alvora-odonto": {
    video: "PORTFOLIO/ALVORA-ODONTO/prints/computador/video/alvora-odontologia-demo.mp4",
    posterAt: 31, // segundo do vídeo usado como capa
    dir: "PORTFOLIO/ALVORA-ODONTO/prints/computador",
    prints: [
      "02-painel-de-analises",
      "03-agenda-do-dia",
      "05-recepcao",
      "09-odontograma",
      "10-prontuario",
      "11-orcamentos",
      "13-financeiro",
      "19-relacionamento",
    ],
  },
  face360: {
    video: "PORTFOLIO/FACE360/video/face360-demo.mp4",
    posterAt: 57,
    dir: "PORTFOLIO/FACE360/prints",
    prints: [
      "01-dashboard",
      "03-clientes-inativos",
      "05-campanhas",
      "07-nova-campanha",
      "09-conversa-whatsapp",
      "11-recuperacoes",
      "13-ficha-do-cliente",
      "16-relatorios",
    ],
  },
};

const slug = process.argv[2];
const project = projects[slug];
if (!project) throw new Error(`Projeto desconhecido. Opções: ${Object.keys(projects).join(", ")}`);

const ffmpeg = (...args) =>
  execFileSync(process.env.FFMPEG ?? "ffmpeg", ["-loglevel", "error", "-y", ...args]);
const assets = `src/assets/projetos/${slug}`;
const pub = `public/projetos/${slug}`;
mkdirSync(assets, { recursive: true });
mkdirSync(pub, { recursive: true });

// Vídeo menor, sem metadados e que começa a tocar antes de baixar inteiro.
ffmpeg(
  ...["-i", project.video, "-map_metadata", "-1", "-r", "30"],
  // Padroniza as cores (BT.709) para o vídeo ficar igual em todos os navegadores.
  ...["-vf", "scale=out_color_matrix=bt709:out_range=tv", "-color_range", "tv"],
  ...["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709"],
  ...["-c:v", "libx264", "-preset", "slow", "-crf", "24", "-pix_fmt", "yuv420p"],
  ...["-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", `${pub}/demo.mp4`],
);
ffmpeg(
  "-ss",
  `${project.posterAt}`,
  "-i",
  project.video,
  "-frames:v",
  "1",
  "-q:v",
  "3",
  `${pub}/capa.jpg`,
);

for (const name of project.prints) {
  await sharp(`${project.dir}/${name}.png`)
    .resize({ width: 2000, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(`${assets}/${name.replace(/^\d+-/, "")}.webp`);
}
console.log(`${slug}: vídeo, capa e ${project.prints.length} prints prontos`);

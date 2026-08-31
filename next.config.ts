import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: {
    buildActivity: false,
    buildActivityPosition: 'bottom-right',
  },
  images: {
    // Otimização sob demanda do next/image depende do pacote opcional
    // `sharp` (peso extra e sujeito a falhar em builds fora da Vercel, ex:
    // Render). Desligamos aqui: os arquivos em /public já saem em tamanho
    // razoável, e assim as imagens nunca dependem de um endpoint de imagem
    // funcionando no servidor de produção.
    unoptimized: true,
  },
};

export default nextConfig;

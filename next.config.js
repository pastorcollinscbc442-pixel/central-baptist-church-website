/** @type {import('next').NextConfig} */
const repoBasePath = process.env.GITHUB_ACTIONS ? "/central-baptist-church-website" : "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: repoBasePath,
  images: { unoptimized: true },
};

module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Optimisation des images : ajouter ici les domaines externes si besoin
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

module.exports = nextConfig;

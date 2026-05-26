/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  output: 'export',
  images: {
    unoptimized: true, // Required for static export: disables Next.js built-in image optimization API
  },
  trailingSlash: true, // Ensures URLs resolve cleanly to folder/index.html on Apache/Nginx
};

export default nextConfig;

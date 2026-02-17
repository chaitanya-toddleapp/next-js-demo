/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // Enable static export for S3/CloudFront
  trailingSlash: true, // Better compatibility with static hosting
  images: { unoptimized: true }, // Required for static export
  reactCompiler: true,
  distDir: "out", // Output directory for static files
};

export default nextConfig;

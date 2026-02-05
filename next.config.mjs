/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "standalone",
    transpilePackages: ["lucide-react", "firebase"],
    // images: { unoptimized: true }
};

export default nextConfig;

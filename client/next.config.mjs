import { fileURLToPath } from "url";
import path from "path";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
    turbopack: {
        root: __dirname,
    },
    serverExternalPackages: ["pdf-parse", "pdfjs-dist"],
    experimental: {
        optimizePackageImports: ["lucide-react"],
    },
    async rewrites() {
        return [
            {
                source: '/api/proxy/audio/:path*',
                destination: `${process.env.NEXT_PUBLIC_BACKEND_URL || 'https://callcenterprofessionals.info'}/api/audio/:path*`,
            },
        ];
    },
};

export default nextConfig;

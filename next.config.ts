import type { NextConfig } from 'next';

const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const apiHost = new URL(apiUrl).hostname;
const apiPort = new URL(apiUrl).port;

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'http',
                hostname: apiHost,
                port: apiPort,
                pathname: '/outputs/**',
            },
        ],
    },
};

export default nextConfig;

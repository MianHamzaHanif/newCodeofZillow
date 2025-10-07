import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Basic production settings
    output: 'standalone',
    compress: true,
    poweredByHeader: false,

    // Webpack configuration for blockchain libraries
    webpack: (config, { isServer }) => {
        // Handle ethers library and other Node.js modules
        config.resolve.fallback = {
            ...config.resolve.fallback,
            fs: false,
            net: false,
            tls: false,
            crypto: false,
            stream: false,
            url: false,
            zlib: false,
            http: false,
            https: false,
            assert: false,
            os: false,
            path: false,
        };

        return config;
    },

    // Minimal experimental features
    experimental: {
        optimizePackageImports: ['@reown/appkit', 'wagmi', 'viem'],
    },
};

export default nextConfig;

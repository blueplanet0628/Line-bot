/** @type {import('next').NextConfig} */
const nextConfig = {
    // output: 'export',
    images: {
        unoptimized: true,
        remotePatterns: [
            {
                protocol: 'http',
                hostname: 'test.localbuzz.tokyo',
            },
            {
                protocol: 'https',
                hostname: 'test.localbuzz.tokyo',
            },
        ],
        disableStaticImages: false,
    }
};

export default nextConfig;

// const nextConfig = {
//   output: 'standalone',
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: 'backend.mesmerizingsilver.com',
//       },
//       {
//         protocol: 'http',
//         hostname: '192.168.1.100',
//       },
//       {
//         protocol: 'http',
//         hostname: 'test.mesmerizingsilver.com',
//         port: '8080',  // Specify port separately
//       },
//     ],
//   },
// };

// export default nextConfig;


/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      // Production backend images
      {
        protocol: 'https',
        hostname: 'backend.mesmerizingsilver.com',
        pathname: '/**',
      },
      
      // Local development servers (HTTP)
      {
        protocol: 'http',
        hostname: '192.168.0.100',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: '192.168.1.100',
        pathname: '/**',
      },
      
      // Test environment with specific media path
      {
        protocol: 'http',
        hostname: 'test.mesmerizingsilver.com',
        port: '8080',
        pathname: '/media/**',
      },
    ],
  },
};

module.exports = nextConfig;



// const nextConfig = {
//   output: 'standalone',
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: 'backend.mesmerizingsilver.com',
//       },
//       {
//         protocol: 'http',
//         hostname: '192.168.0.100',
//         port: '3001',
//       },
//       {
//         protocol: 'http',
//         hostname: 'test.mesmerizingsilver.com',
//         port: '8080',  // Specify port separately
//       },
//     ],
//   },
// };

// export default nextConfig;
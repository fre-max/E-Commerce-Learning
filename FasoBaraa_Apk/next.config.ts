/** @type {import('next').NextConfig} */


module.exports = {
  experimental: {
    serverActions: {
      bodySizeLimit: '15mb',
    },
  },
}
//Temporaire
// interface CustomWebpackConfig {
//   externals?: Array<string | Record<string, unknown> | ((...args: any[]) => any)>;
//   [key: string]: unknown;
// }

// module.exports = {
//   webpack: (config: CustomWebpackConfig): CustomWebpackConfig => {
//     config.externals = [...(config.externals || []), "chrome-aws-lambda", "puppeteer-core"];
//     return config;
//   },
// }

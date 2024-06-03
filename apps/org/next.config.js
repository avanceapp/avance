const withNextIntl = require("next-intl/plugin")()

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
}

/** @type {import('next').NextConfig} */
module.exports = withNextIntl(nextConfig)

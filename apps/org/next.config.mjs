import createJITI from "jiti"
import nextIntlPlugin from "next-intl/plugin"
import { fileURLToPath } from "node:url"

const withNextIntl = nextIntlPlugin()

const jiti = createJITI(fileURLToPath(import.meta.url))
jiti("./env/server")
jiti("./env/client")

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
}

/** @type {import('next').NextConfig} */
export default withNextIntl(nextConfig)

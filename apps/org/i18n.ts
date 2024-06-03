import { locales } from "@/config/i18n"
import { getRequestConfig } from "next-intl/server"
import { notFound } from "next/navigation"

/**
 * Return type declared here because of an issue with pnpm and
 * tsconfig `declaration: true` (see https://github.com/microsoft/TypeScript/issues/47663#issuecomment-1519138189)
 **/
const requestConfig: ReturnType<typeof getRequestConfig> = getRequestConfig(
  async ({ locale }) => {
    // Validate that the incoming `locale` parameter is valid
    if (!locales.includes(locale as any)) notFound()

    return {
      messages: (await import(`./messages/${locale}.json`)).default,
    }
  }
)

export default requestConfig

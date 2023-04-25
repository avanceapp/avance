import resolveConfig from "tailwindcss/resolveConfig"
import tailwindConfig from "../tailwind.config.js"

/**
 * Returns the resolved Tailwind configuration object.
 */
export function getTailwindConfiguration() {
  return resolveConfig(tailwindConfig)
}

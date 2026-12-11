export interface HelpersConfig {
  identifierName?: string
}

let config: HelpersConfig = {}

export function register(options: HelpersConfig): void {
  config = { ...config, ...options }
}

export function getConfig(): Readonly<HelpersConfig> {
  return config
}

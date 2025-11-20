declare const process: {
  env: Record<string, string | undefined>;
};

interface EnvironmentConfig {
  readonly openai: {
    readonly apiKey: string;
    readonly model: string;
  };
}

class ConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConfigurationError';
  }
}

/**
 * Validates and retrieves environment variable
 * @throws {ConfigurationError} if variable is not set
 */
function getRequiredEnvVar(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new ConfigurationError(
      `Missing required environment variable: ${key}. Please check your .env.local file.`
    );
  }
  return value;
}

function getEnvVar(key: string, defaultValue: string): string {
  return process.env[key] ?? defaultValue;
}

export function loadConfig(): EnvironmentConfig {
  return {
    openai: {
      apiKey: getRequiredEnvVar('OPENAI_API_KEY'),
      model: getEnvVar('OPENAI_MODEL', 'gpt-4o-mini'),
    },
  };
}

// Singleton instance
let configInstance: EnvironmentConfig | null = null;

export function getConfig(): EnvironmentConfig {
  if (!configInstance) {
    configInstance = loadConfig();
  }
  return configInstance;
}


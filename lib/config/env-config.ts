export interface EnvConfig {
  envName: string;
  lambdaName: string;
}

export const devConfig: EnvConfig = {
  envName: "dev",
  lambdaName: "order-processor-dev"
};

export const prodConfig: EnvConfig = {
  envName: "prod",
  lambdaName: "order-processor-prod"
};

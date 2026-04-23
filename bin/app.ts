import * as cdk from 'aws-cdk-lib';
import { LambdaStack } from '../lib/stacks/lambda-stack';
import { MonitoringStack } from '../lib/stacks/monitoring-stack';
import { devConfig, prodConfig } from '../lib/config/env-config';

const app = new cdk.App();

// DEV
const devLambda = new LambdaStack(app, 'DevLambdaStack', {
  config: devConfig
});

new MonitoringStack(app, 'DevMonitoringStack', {
  lambdaStack: devLambda
});

// PROD
const prodLambda = new LambdaStack(app, 'ProdLambdaStack', {
  config: prodConfig
});

new MonitoringStack(app, 'ProdMonitoringStack', {
  lambdaStack: prodLambda
});

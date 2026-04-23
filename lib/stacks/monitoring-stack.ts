import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

import { DatadogLambda } from 'datadog-cdk-constructs-v2';

import { LambdaStack } from './lambda-stack';

interface MonitoringStackProps extends cdk.StackProps {
  lambdaStack: LambdaStack;
}

export class MonitoringStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: MonitoringStackProps) {
    super(scope, id, props);

    const datadogApiKey = "8d02a1e0c9868f1a1746b6c57a02f212";

    const datadog = new DatadogLambda(this, "DatadogIntegration", {
      
      apiKey: datadogApiKey,

      site: "datadoghq.com",

      nodeLayerVersion: 101,
      extensionLayerVersion: 62,

      enableDatadogTracing: true,
      enableDatadogLogs: true,

      flushMetricsToLogs: true,

      tags: `env:${props.stackName}`,

      enableColdStartTracing: true,
    });

    datadog.addLambdaFunctions([
      props.lambdaStack.lambdaFunction
    ]);
  }
}

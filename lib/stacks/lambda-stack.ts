import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda-nodejs';
import { EnvConfig } from '../config/env-config';

interface LambdaStackProps extends cdk.StackProps {
  config: EnvConfig;
}

export class LambdaStack extends cdk.Stack {
  public readonly lambdaFunction: lambda.NodejsFunction;

  constructor(scope: Construct, id: string, props: LambdaStackProps) {
    super(scope, id, props);

    this.lambdaFunction = new lambda.NodejsFunction(this, 'OrderLambda', {
      entry: 'lambda/order-handler.ts',
      handler: 'handler',
      functionName: props.config.lambdaName,
      runtime: cdk.aws_lambda.Runtime.NODEJS_20_X,
    });
  }
}

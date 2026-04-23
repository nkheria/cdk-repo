import * as cdk from 'aws-cdk-lib';
import { CodePipeline, CodePipelineSource, ShellStep } from 'aws-cdk-lib/pipelines';
import { Construct } from 'constructs';

export class PipelineStack extends cdk.Stack {
  constructor(scope: Construct, id: string) {
    super(scope, id);

    new CodePipeline(this, 'RetailPipeline', {
      pipelineName: 'Retail-CDK-Pipeline',

      synth: new ShellStep('Synth', {
        input: CodePipelineSource.gitHub('nkheria/cdk-repo', 'main'),
        commands: [
          'npm install',
          'npm run build',
          'npx cdk synth'
        ]
      })
    });
  }
}

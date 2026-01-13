import * as cdk from 'aws-cdk-lib';
import * as grafana from 'aws-cdk-lib/aws-grafana';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import { Construct } from 'constructs';

export class GrafanaDigitalTwinStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // 既存のTwinMakerワークスペースを参照（変更なし）
    const existingTwinMakerWorkspace = 'SmartBuildingWorkspace';
    
    // Grafana用のIAMロール
    const grafanaRole = new iam.Role(this, 'GrafanaServiceRole', {
      assumedBy: new iam.ServicePrincipal('grafana.amazonaws.com'),
      inlinePolicies: {
        TwinMakerAccess: new iam.PolicyDocument({
          statements: [
            new iam.PolicyStatement({
              effect: iam.Effect.ALLOW,
              actions: [
                'iottwinmaker:Get*',
                'iottwinmaker:List*',
                'iottwinmaker:ExecuteQuery',
              ],
              resources: ['*'],
            }),
          ],
        }),
      },
    });

    // Grafana Data Source用Lambda（既存TwinMaker APIをプロキシ）
    const grafanaDataSource = new lambda.Function(this, 'GrafanaDataSource', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'grafana-proxy.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TWINMAKER_WORKSPACE: existingTwinMakerWorkspace,
      },
    });

    grafanaDataSource.addToRolePolicy(new iam.PolicyStatement({
      effect: iam.Effect.ALLOW,
      actions: [
        'iottwinmaker:Get*',
        'iottwinmaker:List*',
        'iottwinmaker:ExecuteQuery',
      ],
      resources: ['*'],
    }));

    // Outputs
    new cdk.CfnOutput(this, 'ExistingTwinMakerWorkspace', {
      value: existingTwinMakerWorkspace,
      description: '既存のTwinMakerワークスペース（変更なし）',
    });

    new cdk.CfnOutput(this, 'GrafanaRoleArn', {
      value: grafanaRole.roleArn,
      description: 'Grafana用IAMロール',
    });

    new cdk.CfnOutput(this, 'GrafanaDataSourceArn', {
      value: grafanaDataSource.functionArn,
      description: 'Grafana Data Source Lambda',
    });
  }
}
#!/bin/bash

echo "🚀 Amazon Managed Grafana ワークスペース作成"

# 既存のLambda ARNを取得
LAMBDA_ARN=$(aws cloudformation describe-stacks \
  --stack-name GrafanaDigitalTwinStack \
  --query 'Stacks[0].Outputs[?OutputKey==`GrafanaDataSourceArn`].OutputValue' \
  --output text)

echo "Lambda ARN: $LAMBDA_ARN"

# Grafanaワークスペース作成
aws grafana create-workspace \
  --account-access-type CURRENT_ACCOUNT \
  --authentication-providers AWS_SSO \
  --permission-type SERVICE_MANAGED \
  --workspace-name "SmartBuildingGrafana" \
  --workspace-description "Digital Twin Dashboard for Smart Building" \
  --data-sources CLOUDWATCH PROMETHEUS \
  --notification-destinations SNS

echo "✅ Grafanaワークスペース作成完了"
echo ""
echo "次のステップ:"
echo "1. AWS Console > Amazon Managed Grafana でワークスペースを確認"
echo "2. ワークスペースにアクセスしてダッシュボード作成"
echo "3. Lambda Data Source を追加: $LAMBDA_ARN"
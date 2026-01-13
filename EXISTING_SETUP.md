# 既存AWS環境での構築ガイド

## 🎯 既存リソース活用方式

既存の**SmartBuildingWorkspace**と**94エンティティ**をそのまま活用してGrafanaを構築します。

### 変更なしで活用する既存リソース
- ✅ **AWS TwinMaker Workspace**: `SmartBuildingWorkspace`
- ✅ **94 Entities**: 11コンポーネントタイプ
- ✅ **3Dモデル**: `bop-buildingA-3dmodel.glb`
- ✅ **WebSocketデータ**: リアルタイムセンサー値

### 新規追加するGrafana専用リソース
- 🆕 **Amazon Managed Grafana**: ワークスペース
- 🆕 **Lambda Proxy**: 既存TwinMaker APIをGrafana用に変換
- 🆕 **IAM Role**: Grafana用権限

## 🚀 セットアップ手順

### Step 1: Grafana専用リソースをデプロイ
```bash
cd /Users/takanoseiya/grafana-digital-twin
npm install
./deploy.sh
```

### Step 2: Amazon Managed Grafanaワークスペース作成
```bash
# AWS CLIで作成
aws grafana create-workspace \\\n  --account-access-type CURRENT_ACCOUNT \\\n  --authentication-providers AWS_SSO \\\n  --permission-type SERVICE_MANAGED \\\n  --workspace-name \"SmartBuildingGrafana\"\n```

### Step 3: Panel Pluginインストール
```bash\ncd grafana-plugin\nnpm install\nnpm run build\n# Grafanaワークスペースにアップロード\n```

### Step 4: データソース設定
- **Type**: AWS Lambda\n- **Function**: `GrafanaDataSourceArn` (CDK出力)\n- **Query**: 既存TwinMakerエンティティ

### Step 5: ダッシュボード作成
- **3D Panel**: TwinMaker Panel Plugin\n- **Model URL**: 既存GLBファイルパス\n- **Data Query**: 既存センサーデータ

## 📊 データフロー

```\n既存TwinMaker → Lambda Proxy → Grafana → 3D Panel\n     ↑              ↑           ↑        ↑\n  変更なし      新規追加    新規追加  移植コード\n```

## 🔧 移植されるコンポーネント

### React App → Grafana Plugin
- `TwinMakerDigitalTwin.tsx` → `TwinMakerPanel.tsx`\n- Room highlighting system\n- Mouse controls (rotate/pan/zoom)\n- Equipment visualization\n- Real-time data updates

### 既存データ活用\n- **94 Entities** → Grafana Variables\n- **WebSocket data** → Panel updates\n- **3D model** → Three.js rendering\n- **Room selection** → Panel interactions

## ✨ 利点

- **ゼロダウンタイム**: 既存システム無停止\n- **データ継続性**: 既存データそのまま活用\n- **コード再利用**: React → Grafana 100%移植\n- **エンタープライズ機能**: 共有・アラート・権限管理
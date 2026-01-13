# Grafana Digital Twin Platform

AWS Managed Grafana + TwinMaker統合によるエンタープライズ級デジタルツインプラットフォーム

## アーキテクチャ

```
IoTデバイス → AWS IoT Core → Amazon Timestream → Amazon Managed Grafana
                    ↓                ↓
              AWS TwinMaker ←→ Custom Panel Plugin
```

## 主要コンポーネント

### 1. データパイプライン
- **AWS IoT Core**: デバイス管理・メッセージルーティング
- **Amazon Timestream**: 時系列データベース
- **AWS Lambda**: データ変換・処理

### 2. 可視化レイヤー
- **Amazon Managed Grafana**: ダッシュボード・アラート
- **TwinMaker Panel Plugin**: 3D可視化
- **Custom Data Source**: TwinMaker統合

### 3. 3Dモデル管理
- **AWS TwinMaker**: デジタルツイン管理
- **Amazon S3**: 3Dモデル・アセット保存

## セットアップ手順

### Phase 1: AWS インフラ構築
1. Amazon Managed Grafana ワークスペース作成
2. Amazon Timestream データベース設定
3. AWS IoT Core Thing・Certificate作成
4. Lambda関数デプロイ

### Phase 2: Grafana Panel Plugin開発
1. プラグイン開発環境構築
2. TwinMaker統合コンポーネント移植
3. Grafana Panel API統合

### Phase 3: ダッシュボード構築
1. データソース設定
2. 3Dパネル配置
3. アラート・通知設定

## 技術スタック

- **Backend**: AWS Lambda (Node.js/Python)
- **Database**: Amazon Timestream
- **Frontend**: Grafana Panel Plugin (React + Three.js)
- **3D Engine**: Three.js (既存コード再利用)
- **Infrastructure**: AWS CDK/CloudFormation
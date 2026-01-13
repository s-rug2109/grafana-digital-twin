# プロジェクト構成

## ディレクトリ構造

```
grafana-digital-twin/
├── README.md                    # プロジェクト概要
├── package.json                 # CDK依存関係
├── tsconfig.json               # TypeScript設定
├── cdk.json                    # CDK設定
├── deploy.sh                   # デプロイスクリプト
├── bin/
│   └── app.ts                  # CDKアプリエントリー
├── lib/
│   └── grafana-digital-twin-stack.ts  # AWSインフラ定義
├── lambda/
│   ├── index.js                # IoTデータ処理
│   └── package.json            # Lambda依存関係
└── grafana-plugin/
    ├── package.json            # Plugin依存関係
    └── src/
        ├── plugin.json         # Plugin設定
        ├── TwinMakerPanel.tsx  # メインコンポーネント
        ├── types.ts            # 型定義
        └── module.ts           # Plugin設定パネル
```

## 技術スタック

### AWS Infrastructure (CDK)
- **Amazon Timestream**: 時系列データベース
- **AWS IoT Core**: デバイス管理
- **AWS Lambda**: データ処理
- **Amazon S3**: 3Dモデル保存

### Grafana Plugin
- **React + TypeScript**: UI開発
- **Three.js**: 3D可視化
- **Grafana SDK**: Panel API統合

## 既存プロジェクトからの移植

### 再利用可能コンポーネント
1. **TwinMakerDigitalTwin.tsx** → **TwinMakerPanel.tsx**
2. **store.ts** → **Grafana Data Source**
3. **3Dモデル表示ロジック** → **Panel Plugin**

### データフロー
```
IoTデバイス → AWS IoT → Lambda → Timestream → Grafana → 3D Panel
```

## 次のステップ

1. `./deploy.sh` でAWSインフラをデプロイ
2. Amazon Managed Grafanaワークスペース作成
3. Panel Pluginをインストール
4. ダッシュボード構築
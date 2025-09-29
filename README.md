# JSON Escape API

シンプルなJSON処理APIサーバーです。企業情報を含むJSONデータを受け取り、整形されたテキストを追加して返却します。

## 機能

- JSONオブジェクトの受信と処理
- 企業リストから読みやすいテキストの生成
- ヘルスチェックエンドポイント

## インストール

```bash
npm install
```

## 起動方法

```bash
# 開発環境での起動
npm start

# デバッグモード
npm run debug

# デプロイ
npm run deploy
```

## テスト

```bash
npm test
```

## API エンドポイント

### POST /execute

企業情報を含むJSONオブジェクトを受け取り、テキストフィールドを追加して返却します。

**リクエスト:**
```json
{
  "resultParameter": {
    "companies": [
      { "company_id": "001", "company_name": "会社A" },
      { "company_id": "002", "company_name": "会社B" }
    ],
    "phone_no": "070XXXXXXXX",
    "seq_no": 3,
    "status": "OK"
  }
}
```

**レスポンス:**
```json
{
  "companies": [
    { "company_id": "001", "company_name": "会社A" },
    { "company_id": "002", "company_name": "会社B" }
  ],
  "phone_no": "070XXXXXXXX",
  "seq_no": 3,
  "status": "OK",
  "text": "該当するブースは以下のとおりです。\n1. 会社A\n2. 会社B"
}
```

**注意事項:**
- `company_id`が`"No results were found."`の場合、`text`フィールドは空文字列になります
- `resultParameter`は必須フィールドです
- `resultParameter`が存在しない場合は400エラーが返されます

### GET /_/health

ヘルスチェックエンドポイント

**レスポンス:** `200 OK`

## 環境変数

- `VCR_PORT` - サーバーのポート番号
- `NODE_ENV` - 実行環境（test時はサーバーを起動しません）

## ライセンス

ISC
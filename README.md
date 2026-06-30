# YUKI WEB PORTFOLIO

HTML・CSS・JavaScript・WordPressを学びながら制作したWebサイトやミニアプリを紹介する、Web制作学習ポートフォリオです。

## 制作目的

未経験から学習してきた内容と制作作品を整理し、PC・スマートフォンで見やすい形で公開するために制作しました。実務経験を示すものではなく、現在の学習状況と制作過程をまとめたサイトです。

## 使用技術

- HTML
- CSS
- JavaScript
- WordPress
- PHP（WordPressテーマ内の調整）
- VS Code
- Chrome DevTools
- GitHub
- Codex
- Playwright MCP

## 実装したJavaScript機能

- タイトルのタイピング表示
- スクロール時のフェード表示
- スマートフォン用ハンバーガーメニュー
- 現在位置に応じたナビゲーション表示
- 作品カテゴリー絞り込み
- 作品詳細モーダル
- 作品リンク欄の表示切り替え
- ページ上部へ戻るボタン
- Escapeキーでメニュー・モーダルを閉じる処理

## 掲載作品

1. ジュエリーブランドサイト
2. レシピサイト
3. Todoアプリ
4. タイマー・カウンター
5. Luana
6. プロフィールサイト

Todoアプリの掲載画像は、元のアプリ画面が残っていなかったため、制作内容をもとにした再現イメージです。

## フォルダ構成

```text
yuki-web-portfolio/
├── index.html
├── css/
│   ├── reset.css
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── works/
│       ├── work-jewelry.jpg
│       ├── work-recipe.jpg
│       ├── work-todo.jpg
│       ├── work-timer.jpg
│       ├── work-luana.jpg
│       └── work-profile.jpg
└── README.md
```

## ローカルでの確認方法

`index.html` をブラウザで開いて確認できます。VS CodeのLive Serverなどのローカルサーバーを使うと、CSS・JavaScript・画像の読み込み状態を確認しやすくなります。

## 公開URL

公開後に以下へURLを記入します。

```text
https://ユーザー名.github.io/リポジトリ名/
```

## 開発・検証について

文章やコードの改善、エラー調査、確認項目の整理にCodexを使用しました。表示確認と動作検証にはPlaywright MCPを使用し、PC幅とスマートフォン幅でレイアウト、作品絞り込み、モーダル、画像表示、Consoleエラー、Networkエラーを確認しています。

# 動画演出の見本帳

同じ素材の「演出なし／あり」を比べ、選んだ演出を制作プロンプトに変換する見本帳です。技法名を暗記するより、見て気持ちよい動きを選べることを優先します。

## カテゴリ

| カテゴリ | 見るポイント |
|---|---|
| 切り替え | 話の区切りや工程が伝わるか |
| 画角・カメラ | どこを見るべきか迷わないか |
| 文字演出 | 読める速度か。強調する語だけが目立つか |
| 視覚効果 | 動きが意味を説明しているか |
| 音ハメ・音 | 画の着地と打音が揃い、音声が聞き取れるか |
| 配色・光 | 明暗・色が見る順や場面の違いを伝えるか |
| テンポ・間 | 読む時間と見せ場の間が適切か |
| 画面・図解 | 手順や比較の基準が見て分かるか |
| 質感 | 同じ形・光でも素材の違いが見えるか |
| ワイヤーフレーム | 面・輪郭・奥側の線を見分けられるか |
| 人物演技 | ピクトくんの動き・接点・間で何が伝わるか |

見本が6本以上あり、小区分が2つあるカテゴリだけ小分けを表示します。最初の画面は全件のカード一覧です。カードは技法名を動画の上に表示。定着した呼び名がある場合は先に置き、ない場合は説明名を使います。各カテゴリは単独で比べられる最小サンプルから登録します。

## 動かす・追加する

ビルド不要です。ローカルでは `python3 -m http.server 8000` で起動して `http://localhost:8000` を開きます。GitHub Pagesに出すときは [GitHub公式手順](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) に従い既定ブランチのルートを指定します。

見本を増やすには `app.js` の一覧にID・説明・制作指示を追加し、`<ID>.mp4` と同名の `.jpg` を置きます。見本はオリジナルの図形・文字・合成音で、既存の案件・公開前の動画素材は入れません。

## 用語の参照

- [Adobe Premiere: トランジション](https://helpx.adobe.com/premiere-pro/using/transition-overview-applying-transitions.html)
- [Adobe After Effects: テキストのアニメーション](https://helpx.adobe.com/after-effects/using/animating-text.html)

- [Adobe Premiere：JカットとLカット](https://helpx.adobe.com/premiere/desktop/edit-projects/trim-clips/perform-j-cuts-and-l-cuts.html)

## 用語の見方

[制作ガイド](./PRODUCTION-GUIDE.md)に、専門用語・補足・内部IDの扱いと公開前の検品手順をまとめました。
- 見出しに一般的な用語、次の行に英語名、本文に使い方を載せます。業界で統一された別名がないものには無理に英語名を振りません。
- **ショットサイズ**（どこまで写すか）、**撮影アングル**（どこから見るか）、**カメラワーク**（どう動くか）は別です。このサイトの「画角」は画面に入る範囲を指す日常的な呼び方で、レンズの画角（度数）とは区別します。
- **明度コントラスト**は明るさの差による見え方の対比です。**スポットライト・エフェクト**は周囲を暗くする方法の一つであり、対比そのものの別名ではありません。
- 用語参考：[Adobe：ショットサイズ・撮影アングル](https://www.adobe.com/creativecloud/video/production/cinematography/camera-shots-and-angles.html)、[Adobe：Premiere のトランジション](https://helpx.adobe.com/premiere/desktop/add-video-effects/effects-and-transitions-library/list-of-video-transitions.html)。

## 新着だけを見る

公開ページの「新着」ボタンで、今回追加された見本だけに絞れます。カテゴリや用語検索とも併用できます。

## ショート向け

「ショート向け」で、緩急・強調・効果音の見本をまとめて選べます。刺激を重ねるのではなく、誘導、着地、読み取る間を分けるのが基本です。

## ミニチュア表現

撮影のピント、模型の素材、土台との接地、パペットの動きは別の判断です。「ミニチュア表現」の比較で使い分けられます。

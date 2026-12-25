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

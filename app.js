'use strict';
const cats={"TR":["トランジション","#e8b0b8"],"CAM":["画角・カメラワーク","#97d8ee"],"TEXT":["文字演出","#f4cc87"],"FX":["視覚効果","#a6edc7"],"SND":["音ハメ・音","#d1baf8"],"COL":["配色・光","#ffd79c"],"TIM":["テンポ・間","#a7e1d4"],"DOC":["画面・図解","#acc7fa"],"MAT":["質感","#f3b5dc"],"WIR":["ワイヤーフレーム","#9de6a5"],"ACT":["人物演技","#f5b7ac"]};
const rows=[
 ["TR-01","ビートカット","一拍で場面を切り替える。話題や結論が変わる場面に。","強調したい拍で画を切り、打音を使うなら音の頭も同時に。説明の途中を切らない。"],
 ["TR-02","マッチカット","似た形を重ねて、別の場面へ自然につなぐ。","前後の中心と大きさを合わせ、同じ位置で切り替え。同じ形にする意味が伝わる組に。"],
 ["TR-03","ワイプ","次の画面が横から入る。時系列や工程の移動に。","切替は約10フレーム。移動方向を揃え、字幕や警告は覆い続けない。"],
 ["TR-04","ディゾルブ","画を重ねながら、少しずつ次へ。時間の変化を柔らかく見せる。","前後の画を短く重ねる。内容をすぐ読み取る必要がある場面や細かい文字には使わない。"],
 ["TR-05","前景で隠して切る","画面を横切る物の裏で、気づかれにくく切り替える。","前景が画面の大半を覆ったところで次カットへ。前景の速さと方向を前後で揃える。"],
 ["TR-06","Jカット","次の場面の音を、画に少し先行して聞かせる。","画が変わる少し前に次カットの環境音を入れる。大事な説明や固有名詞の判読を邪魔しない。"],
 ["TR-07","横押しで次の工程へ","前の画を押し出しながら、横から次の画が入る。","前後を同じ速さで横に移動させ、工程が進む方向を揃える。見せたい文字は切り替え後に読ませる。"],
 ["TR-08","暗転で章を区切る","短く黒を挟んで「次の章」を伝える。","章の境目だけで短く暗転し、黒の滞留を長くしない。説明途中には入れない。"],
 ["TR-09","アイコンに寄って詳細へ","調べたい対象のアイコンを拡大し、その詳細へつなぐ。","アイコンの中心を保ったまま寄り、同じ位置で詳細画面に切り替える。"],
 ["TR-10","フォーカス・トランジション","一度ぼかしてから画を切り替える。","輪郭が最もぼけた瞬間に切り替え、次の画のピントを戻す。文字を読ませる区間には使わない。"],
 ["TR-11","ウィップパン","素早い横振りの勢いで次の画へつなぐ。","前後カットの振る方向を統一し、水平方向の短いぼけを切り替えに重ねる。"],
 ["TR-12","クロックワイプ","扇形の境界が時計の針のように回って画を切り替える。","回転の中心と開始角を固定。時の経過や巡回を示す場面に使う。"],
 ["TR-13","ハードカット","前の画から次の画に、重ねず一瞬で切り替える。","前後の画を重ねず、伝えたい情報が切り替わるフレームで直接つなぐ。"],
 ["TR-14","アイリスイン","円形の窓が中心から広がり、次の画が見える。","円形マスクを見せたいものの位置から広げる。境界をぼかさず、画面全体が現れた後に見せ場を保つ。"],
 ["TR-15","ディップ・トゥ・ホワイト","一度白に溶けてから次の画が現れる。","一度白へなだらかにフェードし、次のカットを白から出す。説明中や連続した白フラッシュには使わない。"],
 ["TR-16","スプリットワイプ","中心から左右へ境界が分かれ、次の画が広がる。","中央を起点に縦の境界を左右同時に動かす。画自体は押し出さず、見える範囲だけ変える。"],
 ["TR-17","ルミナンスワイプ","マットの明るい領域から順に次の画に切り替わる。","グレースケールマットを用意し、しきい値を時間とともに下げて明るい領域から先に次の画を出す。"],
 ["TR-18","カット・オン・アクション","物が跳ぶ動作の途中で、同じ動作の別画角につなぐ。","動作の途中でカットし、前後の動作位相と移動方向を合わせる。"],
 ["TR-19","ジャンプカット","同じ画角で途中の時間を抜き、物が飛んだように見せる。","同じ画角の連続映像から途中を短く抜き、時間が意図的に飛んだと分かるようにする。"],
 ["TR-20","ダイアゴナルワイプ","斜めの境界が画面を横切って次の画になる。","斜めの境界を同じ向きに動かし、次の画を広げる。重要な文字は切り替え後に出す。"],
 ["TR-21","ページターン","紙の端がめくれ、丸まった裏面の向こうから次の画が現れる。","画の端からカールを動かし、紙の裏面と次の画に落ちる影を合わせる。ページや章をめくる見せ方に使う。"],
 ["TR-22","モザイク・トランジション","画を粗いブロックにして切り替え、次の画の細部を戻す。","切り替え前に画素ブロックを段階的に大きくし、最も粗いところで画を切り替えてから細かく戻す。"],
 ["TR-23","フィルムバーン・トランジション","赤から金色の光漏れが画を覆い、その下で次の画に変わる。","暖色の光を滑らかに広げ、露光が最も強いところで次の画につなぐ。白の連続フラッシュにはしない。"],
 ["TR-24","スプリットスクリーン・トランジション","現在と次の画を分割して並べ、最後に次の画だけ全画面にする。","画面を分割して前後の画を短く同居させ、次の画の枠を全画面まで広げる。"],
 ["TR-25","クロスカッティング","走る場面と時計を見る場面を交互に映し、同時進行だと伝える。","別の場所で同時に進む二つの出来事を交互に切り替える。同じ締切や時刻を見せ、単なる前後関係と区別する。"],
 ["TR-26","インサートショット","受付で進んでいる動作のうち、カードの印を押す箇所だけ大きく見せる。","主動作に直接関わる手元や小物を短く切り出す。動作に合わせて挿入し、細部を読ませてから元の画へ戻る。"],
 ["TR-27","カットアウェイ","受付の動作から、少し離れて待っている人の反応へ一瞬切り替える。","主動作の外側にある人物の反応や関連物へ短く離れる。意味が伝わったら主動作へ戻る。"],
 ["TR-28","スマッシュカット","静かな夜からにぎやかな祭りへ突然飛び、雰囲気の落差を強く見せる。","明るさ・密度・動きなどの対照が大きい場面を、フェードを入れず突然つなぐ。落差を伝える必要がある場面に絞る。"],
 ["TR-29","スライド・トランジション","前の画面を動かさず、次の画面を上から重ねる。","次の画を一枚の板のように、約0.8秒かけて画面外から滑らせる。元の画の位置は固定し、前の画も押し出すプッシュと区別する。"],
 ["CAM-01","寄り","大事な一か所へ視線を集める。","要点の直前から対象へゆっくり寄り、着地後は保持。文字や人物を端で切らない。"],
 ["CAM-02","引き","細部から全体へ。どこを見ていたかを明かす。","細部から約18フレームで引いて、周囲との関係を見せる。文字が読めないほど縮めない。"],
 ["CAM-03","正面から斜めへ","角度を変えて、正面では見えない奥行きを見せる。","視点を正面から斜めへ移し、対象の中心は大きく動かさない。図解の主要文字は正面固定。"],
 ["CAM-04","横移動と視差","手前ほど速く、奥ほど遅く動く。画面の奥行きが見える。","横移動で手前・中間・奥の移動量を変える。要点が画面外へ逃げないようにする。"],
 ["CAM-05","真上から見る","斜めで重なっていた物を、真上から見て配置を読む。","位置・数・並びを説明したいところで真上にする。立体の厚みが重要なら斜めも残す。"],
 ["CAM-06","進行方向に余白","進む先を見せて、何が起きるか先に分かる構図にする。","移動する対象を進行方向と逆側に寄せ、到着点を見せる余白を確保する。"],
 ["CAM-07","エクストリーム・ロングショット","人物を小さく置き、周囲の環境や距離を広く見せる。","地形や空間の広さが読めるまで画角を広げ、人物の位置は残す。"],
 ["CAM-08","ロングショット","人物の足先まで入れ、全身の動きも周囲も見せる。","頭から足先まで入れ、動く方向に余白を確保する。"],
 ["CAM-09","ミディアムショット","腰から上を中心に、表情と手振りを一緒に見せる。","人物の腰付近から上をフレームに収め、手の動きが切れないか確認する。"],
 ["CAM-10","クローズアップ","顔を大きく映して、目線や表情を見せる。","注目させたい表情を顔中心の画面で見せ、動く目線に少し余白を残す。"],
 ["CAM-11","エクストリーム・クローズアップ","目など、顔の一部だけを大きく映す。","注目する細部を一つに絞って大きく映し、前後のカットで位置関係を補う。"],
 ["CAM-12","ローアングル","低い位置から見上げ、手前の脚や高さを感じさせる。","カメラを被写体より低く置き、見上げる方向に向ける。"],
 ["CAM-13","ハイアングル","高い位置から見下ろし、頭や足元の配置を見せる。","カメラを被写体より高く置いて斜め下へ向ける。真上のトップショットとは区別する。"],
 ["CAM-14","ダッチアングル","画面そのものを傾け、水平線を斜めにする。","レンズの向きを変えるだけでなく光軸を中心にカメラを回し、水平線を傾ける。"],
 ["CAM-15","チルトアップ","位置を変えず、カメラを下から上へ振る。","カメラの位置を固定し、カメラの向きだけを上へ振って足元から顔へ視線を移す。"],
 ["CAM-16","パン","カメラを据えたまま、向きだけを左右に振る。","固定位置から水平に振って見せる範囲を移す。カメラ自体を横移動させない。"],
 ["CAM-17","ドリーズーム","主役の大きさをほぼ保ち、背景の見え方だけを変える。","カメラを前進させながら焦点距離を短くし、主役の画面上の大きさを保つ。"],
 ["CAM-18","ミディアムクローズアップ","胸から上を映して、表情と上半身の身振りを拾う。","ミディアムショットより寄り、胸から頭を収める。表情だけに絞るクローズアップとは使い分ける。"],
 ["CAM-19","ラックフォーカス","カットせずに、手前の物から奥の主役へピントを送る。","カメラも画角も固定。手前から奥へ焦点を移し、画の中で注目先だけを切り替える。"],
 ["CAM-20","オーバー・ザ・ショルダー","手前に聞き手の肩を入れ、奥にいる相手を映す。","手前の肩は画面端に少しだけ入れる。奥の話し手の目や口を隠さず、二人の位置関係を残す。"],
 ["CAM-21","ポイント・オブ・ビュー","人物が見ているものを、その人物の目の位置から映す。","カメラを人物の目の高さと視線方向に合わせる。前のカットで誰の視点か示してから切り替える。"],
 ["CAM-22","トラッキングショット","移動する人物にカメラが並走し、画面内の位置を保つ。","被写体と同じ方向・速度でカメラを移動させる。カメラをその場で振るパンとは使い分ける。"],
 ["CAM-23","アークショット","主役との距離を保ちながら、弧を描いて横に回り込む。","被写体を中心とする弧に沿ってカメラの位置を移動し、レンズを主役に向け続ける。"],
 ["CAM-24","パンチイン","同じ素材を一瞬で切り詰め、リアクションを大きく見せる。","リアクションの瞬間に、同じ映像の拡大クロップへカットする。滑らかに寄らず、画の大きさを一瞬で変える。"],
 ["CAM-25","スナップズーム","同じカットの中で、短いズーム動作を見せて勢いよく寄る。","カメラの位置は固定したまま焦点距離だけを急に伸ばす。瞬時に拡大画へ切るパンチインと異なり、途中の画も数フレーム残す。"],
 ["CAM-26","ティルトシフト風（ミニチュア効果）","同じ俯瞰の街を、画面上の細い帯だけ鮮明にして模型らしく見せる。","中央付近の帯を鮮明に保ち、帯から離れるほどぼかす。本物のレンズティルトではなく、画面座標に沿った後処理として使う。"],
 ["CAM-27","被写界深度","被写体からの奥行きでピントが変わる。画面の上下位置で決めるぼかしとは別。","中央の被写体に合焦したまま、被写界深度を浅くして手前と奥をぼかす。ピント範囲は画面内の位置ではなく撮影距離で決まる。"],
 ["CAM-28","焦点距離と遠近感","手前の主役が同じ大きさでも、カメラを後ろへ移すと奥が大きく見える。","広角では近く、望遠では遠くから撮り、主役の大きさを揃える。遠近感を変えるのは焦点距離そのものではなくカメラの位置。"],
 ["CAM-29","ペデスタルアップ","カメラを上に移すと、手前の遮りの奥が見える。上向きに振るチルトとは違う。","レンズの角度と焦点距離を固定し、カメラそのものを約1秒で垂直に上げる。手前の遮りと奥の被写体の重なりの変化を見せる。"],
 ["CAM-30","スプリット・ディオプター風","手前と奥の主役を同時に鮮明にし、中間距離はぼけたまま残す。","手前と奥で別々に合焦した素材を作り、被写体を左右に分けて境界をぼかし、二つの距離で同時にピントが合う画をデジタルで再現する。"],
 ["TEXT-01","キーワード着地","決めの単語だけを大きく出す。","強調語の発話アクセントに合わせて出現。着地後は等倍で止め、残りの文字は動かさない。"],
 ["TEXT-02","段階表示","読める長さに区切って、発話に沿って出す。","文節の始まりに合わせて順番に表示。意味の切れ目で分け、最後は全文が読める長さで保持。"],
 ["TEXT-03","強調マーカー","視線を、いま読む語に導く。","強調したい瞬間から短い動きで下線を伸ばす。マーカー色はその要点専用とし、段落全体は塗らない。"],
 ["TEXT-04","意味で色を揃える","注意と確認事項を、毎回同じ意味の色で見つけられるように。","色は意味とセットで固定する。色だけに頼らずラベルも付ける。"],
 ["TEXT-05","マスクで字幕を出す","文字自体は動かさず、見える範囲だけを広げる。","字間とベースラインを固定。見える範囲だけを動かし、最後は全文を止めて読ませる。"],
 ["TEXT-06","一語だけ差し替える","同じ見出しの中で、変わった語を見せる。","ラベルと基準線を動かさず、比較したい一語だけ切り替える。何が変わったかを色でも補助。"],
 ["TEXT-07","字間を詰めて着地","文字は同じ高さで、字間だけがタイトルの位置へ収束する。","タイトル出現時に字間だけを短く詰め、基準線を固定する。読ませる区間は静止させる。"],
 ["TEXT-08","主見出しと補足を分ける","一番伝えたい語を大きく、条件は別の行に置く。","主見出しを大きくして、補足を短いラベルへ移す。条件の内容を省略しない。"],
 ["TEXT-09","読み順を逐語ハイライト","全文は動かさず、いま読む語だけが順番に光る。","字幕は固定し、実際の発話速度に合わせて現在の語だけを控えめに強調する。"],
 ["TEXT-10","テキストパス","文字を短いアーチに沿わせる。","タイトルなど短い文字だけを曲線に沿わせる。長文や説明字幕は直線にする。"],
 ["TEXT-11","エンドロール","終わりのクレジットを上に流す。","一定速度で縦にスクロールさせ、名前や肩書を読める速度にする。"],
 ["TEXT-12","ストロークと塗り","塗りを保ったまま文字の外周に線を足す。","明暗が変わる背景で文字が埋もれないよう、細い縁取りを使う。文字の穴をつぶさない。"],
 ["TEXT-13","タイプオン","文字列を一文字ずつ出し、入力や端末の処理中を表現する。","入力中を示す場面に限り、一文字ずつ等間隔で表示。全文が表示された後は読む時間を残す。"],
 ["TEXT-14","スタッガー","文字ごとに動き出す時刻をずらす。文字は消えず、波のように動く。","全字に同じ上下動を付け、始点だけを数フレームずらす。タイプオンとは異なり文字の表示は維持する。"],
 ["TEXT-15","ローワーサード","映像の下方に名前と肩書を重ね、話者を紹介する。","初登場の下方に氏名と肩書を配置し、顔・手元やプラットフォームUIを避ける。"],
 ["TEXT-16","グリッチ・テキスト","文字の横帯がずれ、デジタル信号の乱れを思わせる。","短い一度の部分的な横ずれに留め、激しい点滅は避ける。演出後は文字を元に戻す。"],
 ["FX-01","数字スナップ","カウントしてから、決めの数字で止まる。","見せ場で確定値に止め、短い拡大のあと保持。概数・範囲は確定値のように演出しない。"],
 ["FX-02","スポット強調","周りを少し暗くして、見る場所を一つに。","要点の周囲だけを短く減光し、対象と字幕の読める明るさを確保。全画面フラッシュを避ける。"],
 ["FX-03","矢印で追う","ものやデータが、どこからどこに移るかを示す。","説明に合わせ起点から矢印を伸ばし、着地後にラベルを表示。矢印が読める前に切らない。"],
 ["FX-04","同じ尺度で値段比較","長い棒が高い。数字を読む前に違いが分かる。","比較バーは原点と上限を揃える。同じ商品・容量で比べ、差額も数値で示す。"],
 ["FX-05","重なった層を分解","順番を変えずに間隔を広げ、役割を読ませる。","表示・処理・記録などの順序を固定し、間隔だけ広げてラベルを出す。"],
 ["FX-06","変更箇所だけを囲う","資料はそのまま、変わった一行だけ拾う。","枠は変更した行だけに付ける。囲った直後に短く何が変わったか示す。"],
 ["FX-07","セーフエリア","縦動画のUIや画面端に、字幕を隠されないようにする。","この動画を表示する画面で重なるボタンやUIを確認し、字幕を安全域へ移す。破線は検品用にし、完成画には残さない。"],
 ["FX-08","コールアウト（引き出し線）","部品と説明を線でつないで対象を示す。","対象の近くを囲い、引き出し線を短く伸ばして外のラベルに結ぶ。流れを示す矢印とは使い分ける。"],
 ["FX-09","アルファマット","前景の透明度をもとに、模様の見える範囲を決める。","切り抜きの形を別レイヤーに置き、そのアルファを模様に適用。色や明るさではなく透明度を使う。"],
 ["FX-10","クロマキー","緑の背景だけを抜いて、別の背景に差し替える。","背景色をキー指定し、輪郭と色かぶりを確認。被写体に同じ色を使わない。"],
 ["FX-11","スクリーン合成","黒を含む発光素材を重ね、明るい部分だけが残るように見せる。","光の素材にスクリーンを設定。下の画を暗くせず、重なった場所は明るくする。"],
 ["FX-12","モーショントラッキング","動く物の座標にラベルを追従させる。","追跡点を指定し、その位置変化をラベルに適用。遮蔽やフレーム外でずれないか確認。"],
 ["FX-13","カメラシェイク","着地した一瞬だけ画面を小さく揺らし、重さを伝える。","衝突に合わせて一度だけ視点をずらし、短く減衰させる。字幕は揺らさない。"],
 ["FX-14","スピードライン","移動方向の流線を添えると、同じ速度でも勢いが伝わる。","動く方向と平行に線を置き、加速中だけ表示。線で対象の輪郭を隠さない。"],
 ["FX-15","インパクトフレーム","衝突のフレームだけ違う絵に差し替え、決めの瞬間を立たせる。","衝突の一コマだけ、輪郭と配色を変えた絵に差し替える。全画面白や連続点滅は使わない。"],
 ["FX-16","ショックウェーブ","着地点から輪が広がり、衝撃の中心と伝わる方向を見せる。","接触点から円形の波を広げ、外側ほど薄くする。字幕や見たい物は隠さない。"],
 ["FX-17","フィルムグレイン","細かな明暗の粒を足し、フィルムらしい質感に寄せる。","画の明るさに応じて細かな粒を薄く重ねる。文字には掛けず、粒がちらつかない範囲に。"],
 ["FX-18","ハレーション","強い光と暗部の境目に、フィルム由来の赤みを帯びたにじみを模す。","高輝度部分だけを抽出し、周囲の暗部へ赤橙の細いにじみを足す。画面全体はぼかさない。"],
 ["FX-19","コンタクトシャドウ","接触点のすぐ下に小さな影があると、物が床に立って見える。","接触部だけに狭く柔らかい遮蔽影を入れ、遠くへ伸びる影とは分ける。"],
 ["SND-01","音ハメ","同じ音でも、画と一致すると動きが締まる。","画の動きが止まる瞬間と打音の先頭を揃える。SEが前後にずれないか再生で確認。"],
 ["SND-02","効果音（SE）","何が起きたかを、音でも伝える。","移動は軽いスウィッシュ、確定は短い打音。全字幕や全操作に同じ音を鳴らさない。"],
 ["SND-03","BGMの音抜き","直前だけ音を引いて、見せ場を際立たせる。","発話を邪魔しない音量を保ち、要点前で短く曲を抜く。着地直後から自然に戻す。"],
 ["SND-04","Lカット","場面が変わっても、前の場面の雨音が少し残る。","画を先に切り替え、前カットの環境音を約0.6秒で落とす。新しい話し声に音を重ねない。"],
 ["SND-05","SEを絞る","全部に音を付けた版と、完了の一拍だけを比べる。","操作音が説明をマスクするなら削る。意味が変わる完了の瞬間だけ短く鳴らす。"],
 ["SND-06","オーディオダッキング","主音が鳴る間だけ、背景音を下げる。","話が始まる直前に背景を下げ、話し終わったら急に跳ねないよう戻す。"],
 ["SND-07","ステレオパン","画の移動に合わせて、音の位置も左右へ動かす。","イヤホンで定位を確認し、映像の対象と同じ方向へ控えめに動かす。声は中央を保つ。"],
 ["SND-08","周波数マスキングの回避","音量だけを上げず、主音を隠している周波数を背景から引く。","重なる帯域を確認し、主音ではなく背景側の該当帯域だけを下げて聴き比べる。"],
 ["SND-09","ルームトーン","環境音が続くと、無音の継ぎ目が目立ちにくい。","収録場所の静かな環境音を台詞の切れ目にも敷き、前後の音量をそろえる。"],
 ["SND-10","オーディオクロスフェード","一方の環境音を下げながら、もう一方を上げる。","二つの音を短く重ねて切り替え、重なりで急に音が大きくならないか確認する。"],
 ["SND-11","バンドパスフィルター","低域と高域を抑えて、中域を通す。","電話越しを表すとき、同じ音の低域と高域を削って聴き比べる。"],
 ["SND-12","リバーブ","音源が止まった後も、空間の響きが残る。","場所の広さや材質に合わせて響きの長さと量を変える。"],
 ["SND-13","インパクトSEのレイヤリング","同時に鳴る複数の成分を重ね、決め音に厚みを出す。","画の着地と同じ位置にクリックと短い低域の打音を重ね、過大なピークを避ける。"],
 ["SND-14","ノイズライザー","細いノイズが次第に明るくなり、次の見せ場を予告する。","見せ場より前にノイズを立ち上げ、着地の直前まで帯域と音量を広げる。"],
 ["SND-15","ダウンリフター","見せ場の後でノイズを暗く小さくし、余韻を残す。","着地の直後から下向きのノイズスイープを加え、次の台詞にかからない長さで消す。"],
 ["COL-01","明暗で主役へ視線を誘導","画面の中で、最初に見てほしいものだけを明るく。","主役の明るさを先に変え、背景や脇役は比較に必要な分だけ残す。"],
 ["COL-02","温冷で場面を分ける","場面の切り替わりを、暖色から寒色への違いで見せる。","場面ごとに暖色と寒色を使い、両方で文字が読める明るさを確保する。"],
 ["COL-03","文字と背景のコントラスト","字幕が背景に溶けるなら、まず明るさの差を付ける。","背景が明るい部分を通っても読めるよう、文字の背後に暗い帯を敷くか文字色を切り替える。"],
 ["COL-04","キーライト","主光源の位置を上げると、球の立体感が明確になる。","見せたい面に主光源を当て、影が落ちる方向を決める。補助光は後から調整。"],
 ["COL-05","フィルライト","主光源を変えずに、影の側だけを明るくする。","主光源と反対側から弱い補助光を当て、影の中の細部を出す。主光源より強くしない。"],
 ["COL-06","リムライト","後方から光を当て、輪郭を背景から分離する。","被写体の後ろに光を置き、輪郭に細く光を入れる。正面や背景を必要以上に照らさない。"],
 ["COL-07","ハイキーライティング","補助光を増やし、明るく影の浅い画にする。","大きな光源と補助光で影を浅くして、画全体を明るく保つ。露出を上げるだけで白飛びさせない。"],
 ["COL-08","ローキーライティング","暗部を残し、明るい部分との対比で形を見せる。","補助光を抑えて、主光源の当たる面を選ぶ。暗部を残しつつ、必要な輪郭は潰さない。"],
 ["COL-09","三点照明","主光・補助光・輪郭光を段階的に重ねる。","主光で立体感を作り、補助光で影を調整し、背後の輪郭光で背景から離す。"],
 ["COL-10","バウンスライト","白い反射板で主光を返し、影側を照らす。","影が暗すぎるときは、影側に白い反射板を置き、主光を被写体へ返す。角度で反射量を調整する。"],
 ["COL-11","ハードライトとソフトライト","光源の見かけの大きさで、影の境界が変わる。","光源を被写体から見て大きくすると、影の半影が広がる。光量を揃えて境界を比較する。"],
 ["TIM-01","答えの前にひと呼吸","問いを出したら、答えを出すまで短く待つ。","問いを読める時間を取り、答えを出す前に短い間を作る。間を埋めるためだけの動きは足さない。"],
 ["TIM-02","図解を読ませてから切る","矢印やラベルが出そろった瞬間に画面を消さない。","図が完成してから、要点を一度追える長さで止める。図が複雑なほど保持時間を長くする。"],
 ["TIM-03","要約は速く、結論はゆっくり","いくつかの要点を短く見せ、最後の一言だけ止めて読ませる。","前半は短いカットで情報をまとめる。結論は画を動かさず、読める長さで保持する。"],
 ["TIM-04","ステップアニメーション","同じ動きでも、同じ姿勢を数フレーム保持するとコマ撮りのように見える。","動きを補間せず、各ポーズを約6フレーム保持してから次へ進める。見せ場だけ細かく刻んでもよい。実写のコマ撮りとは区別する。"],
 ["TIM-05","スピードランプ","同じ移動でも、速度を途中から滑らかに上げると見せ場が締まる。","速度をいきなり切り替えずに短い区間で連続的に変える。読ませたい文字の表示時間は確保する。"],
 ["TIM-06","フリーズフレーム","答えが現れた瞬間、そのコマを止めて形を見せる。","認識させたいコマを選び、同じ画像を保持する。例えば見せ場のコマを約0.7秒維持し、読み取ってから先へ進める。"],
 ["TIM-07","ヒットストップ","衝突する瞬間だけ、ごく短く止めると重みが出る。","接触フレームの前後で両方の物体を約3フレーム止め、すぐ反動を出す。読むための長い静止とは分ける。"],
 ["TIM-08","スミアフレーム","速い動きの途中に引き伸ばした一枚を描くと、方向が見えやすくなる。","中間の1フレームだけ進行方向へ伸ばした輪郭を描き、始点・終点は通常の形に戻す。ぼかしの代用ではなく、絵の形自体を変える。"],
 ["TIM-09","アクセントの同期","完了表示を例に、演出を同時に盛る版と、誘導→着地→余韻に分ける版を見比べる。","変化の前に注目点へ視線を誘導する。文字の着地と一度だけのアクセントを同じ瞬間に揃え、その後は文字を止めて読ませる。追加の演出は主役と競わせない。"],
 ["DOC-01","図解を一工程ずつ出す","手順の数だけ、見る順番を画で案内する。","説明に合わせて一工程ずつ表示し、前の工程は残す。最後に全体がつながった状態を見せる。"],
 ["DOC-02","比較の基準をそろえる","同じ数字は同じ位置、同じ長さにして比べる。","目盛りの始点と上限、表示位置を揃える。比較する文字や数字を同時に読めるサイズにする。"],
 ["DOC-03","操作箇所へ寄って見せる","小さなボタンを探させず、使う場所だけ寄って示す。","まず操作する画面全体を見せ、次に対象へ寄って枠や矢印を出す。ボタンを隠す装飾は入れない。"],
 ["DOC-04","スモールマルチプル","同じ目盛りの小グラフを並べて、地域ごとの形を比較する。","同じ種類のグラフを系列ごとに分け、縦横の尺度と並び順を揃える。"],
 ["DOC-05","スイムレーン図","担当ごとに行を分けて、仕事の受け渡しを見せる。","参加者ごとのレーンを用意し、各工程を担当者のレーンへ置く。受け渡しはレーンをまたぐ矢印で示す。"],
 ["DOC-06","サンキー図","帯の太さを数量に対応させ、流れがどこへ分かれるかを示す。","帯幅を数量に比例させ、分岐前の総量と分岐後の合計を一致させる。"],
 ["DOC-07","バンプチャート","順位の入れ替わりを線で見せる。値の差は表さない。","各時点を横軸、順位を縦軸に置き、1位を上にする。数値の大小差とは区別する。"],
 ["DOC-08","ダイレクトラベリング","系列名を線の終点に置き、凡例に視線を戻さずに読めるようにする。","線グラフの系列名を各線の終点近くに直接置き、文字が重ならないよう縦位置を調整。色だけで区別させない。"],
 ["DOC-09","ウォーターフォールチャート","開始値から増減を順に積み上げ、最終値になった理由を見せる。","開始値と最終値はゼロからの棒、途中は直前の水準から増減した分だけ棒にし、接続線を引く。増減には色と符号を併記する。"],
 ["DOC-10","ヒートマップ","表の数値を色の強さに対応させ、値が集中する場所を見つけやすくする。","曜日と時間帯などを格子にし、全セルに同じ連続色尺度と凡例を使う。比較時に尺度を変更せず、色に加えて数値を残す。"],
 ["MAT-01","マットと金属調","同じ球に光を動かし、広くぼける光と輪郭が鋭い反射を比べる。","形と照明を揃えて、反射の広がりや映り込みだけで素材の違いを見せる。"],
 ["MAT-02","透過と不透明","背後に同じ模様を置くと、透明かどうかが分かる。","同じ背景を物体の後ろに置いて、見える部分と隠れる部分で透過の違いを示す。"],
 ["MAT-03","滑らかな面と細かな凹凸","同じ形でも、光が動くと表面の細かな起伏が読める。","色と形を揃え、斜めから同じ光を動かして、表面にできる細かい陰影の差を見せる。"],
 ["MAT-04","ラフネス","表面の粗さで、反射の輪郭が鋭くも、ぼけても見える。","金属度と照明を固定し、ラフネスだけを変える。小さいほど映り込みがはっきりする。"],
 ["MAT-05","メタリック","非金属は表面色と光沢が別。金属では反射自体が色づく。","素材色とラフネスを固定し、メタリック 0 と 1 を見比べる。中間値は素材が混在する箇所に。"],
 ["MAT-06","バンプマッピング","表面の陰影だけで凹凸を見せる。外形は変わらない。","高さパターンで表面法線を変え、シルエットを維持する。近景で輪郭の変形が必要なら使い分ける。"],
 ["MAT-07","ディスプレイスメント","表面そのものを押し出すので、球の縁まで波打つ。","十分に分割した表面の位置を高さパターンに沿って変える。バンプとの違いは輪郭で確認する。"],
 ["MAT-08","エミッション","外からの光を弱めても、自分で光る部分は暗くならない。","ロゴなどの発光部分だけをエミッションで出す。今回は光のにじみや周囲への照り返しを加えない。"],
 ["MAT-09","クリアコート","本体の反射に、透明な上塗りの鋭い反射が加わる。","本体の素材を保ち、透明な上塗りの反射を別の層として足す。車の塗装や塗り仕上げに。"],
 ["MAT-10","異方性反射","反射のぼけが、一方向に伸びて見える。","反射の広がりを方向によって変え、金属の研磨の目との関係を確認する。光源や色を変えずハイライトを見比べる。"],
 ["MAT-11","サブサーフェススキャタリング","光が材質の中を散乱して、光が当たった縁が透けるように見える。","ワックスや肌を作るとき、光の散乱距離を素材の厚みとスケールに合わせる。逆光で薄い縁の見え方を確認する。"],
 ["MAT-12","屈折","ガラスを通した背景の模様は、境界で曲がって見える。","透明な物体を描くとき、透過だけでなく屈折率と厚みを指定し、背後の模様の歪みを確認する。"],
 ["MAT-13","フレネル効果","正面から見る面より、斜めに見る面の反射が強くなる。","水やガラスの反射を表現するとき、視線と面の角度に応じて反射の強度を変える。"],
 ["MAT-14","トゥーンシェーディング","滑らかな陰影を少数の明るさに分けて、塗り分ける。","光と影の境界を段階的に切り替えて、セル画風の面を作る。輪郭線は必要に応じて別に加える。"],
 ["MAT-15","ジオラマ表現（模型の質感）","同じ街角でも、粒の粗さや継ぎ目、角の丸みで模型らしくなる。","カメラと照明をそろえ、舗装やコンクリートを塗装樹脂に置き換える。塗装粒や部品の継ぎ目を模型のスケールに合わせる。"],
 ["MAT-16","クレイ調","なめらかな表面と、練り跡や指跡の残った粘土表面を見比べる。","幅の広い柔らかなハイライトを使い、粘土を押したへこみと細い指紋を控えめに加える。"],
 ["MAT-17","ペーパークラフト調","折り筋や切り口、紙の繊維を見せて、厚紙の工作に見せる。","面を折ったように分け、折り筋と切り口に細い色差を付ける。紙目は控えめにして形を先に読ませる。"],
 ["MAT-18","フロッキング","表面に付いた短い繊維が、平滑面にはない起毛感を作る。","短い繊維を高密度で表面に配置し、根元をそろえて束にしすぎない。毛先と縁を斜めから照らす。"],
 ["WIR-01","面とワイヤーを切り替える","形だけでなく、どういう面のつながりかを見せる。","同じ形・角度でワイヤーを重ね、輪郭と面の線を区別して見せる。"],
 ["WIR-02","奥側の線も見せる","手前の線と、面の裏にある線を区別する。","奥側の線は細く淡くして手前と区別する。必要な箇所だけ透過表示にする。"],
 ["WIR-03","メッシュの細かさを比べる","同じ形で、面の数が増えると何が変わるかを示す。","元形状・画角・サイズを揃える。線を増やしただけなのか、輪郭も滑らかになったのかを区別する。"],
 ["WIR-04","ソリッド表示への切り替え","回る立体の線画に、影のついた面が左から現れる。","形と視点は変えず、ワイヤーフレーム表示から陰影付きのソリッド表示へ、マスクで連続的に切り替える。"],
 ["WIR-05","トポロジー可視化","輪郭だけでは分からない、表面の頂点と辺のつながりを見せる。","陰影付きの面を固定し、回転する形の表側にだけ緯線・経線を加える。線の色を分け、背面を透視するX-Ray表示とは区別する。"],
 ["ACT-01","キャラクターブロッキング（追いかけっこ）","二人が走るだけでなく、距離が縮まることで追っていると伝わる。","両者の進路が読める画角にし、追う側が少しずつ距離を詰める。走るポーズを揃え、距離だけで比較する。"],
 ["ACT-02","接点の固定（手つなぎ）","二人が歩いても、つないだ手の接点が離れない。","両手が重なる共通の接点を作り、足の動きとは独立して位置を追従させる。歩行中も隙間や貫通を確認する。"],
 ["ACT-03","アクティングの間（泣く前）","いきなり泣く版と、しょんぼりしてから泣く版を比べる。","眉と頭と肩でしょんぼりを先に見せ、短く止めた後で涙を出す。涙の大きさは強調しすぎない。"],
 ["ACT-04","アンティシペーション","跳ぶ前にいったん沈むと、次の動きが予告される。","跳躍の直前に腰と頭を下げる予備動作を一拍だけ置く。目的の動きとは逆向きに力をため、踏切を読ませる。"],
 ["ACT-05","スクウォッシュ＆ストレッチ","落下中は伸び、着地でつぶれる。同じ球でも弾力が見える。","落下中は縦長、着地時は横長に変形させる。縦方向を y 倍にしたら横・奥行きをそれぞれ 1/√y 倍にして、変形前後で体積感を保つ。"],
 ["ACT-06","フォロースルー","胴体が止まってからも、先端が少し行き過ぎて戻る。","本体が止まる瞬間に付属部を止めず、慣性で少し行き過ぎてから減衰させる。付属部の根元は本体につないだままにする。"],
 ["ACT-07","アーク","同じ場所へ手を運ぶとき、弧を描く動きは直線より関節の動きを伝えやすい。","肩を支点に腕を回し、手先の軌跡を弧でつなぐ。直線的に動かす必要がある道具などには適用しない。"],
 ["ACT-08","スローイン／スローアウト","始点と終点と所要時間は同じでも、両端の動きをゆるめると自然に発進・停止する。","始点と終点付近の1フレームあたりの移動量を小さくし、中間で大きくする。全体の尺は変えずに比べる。"],
 ["ACT-09","セカンダリーアクション","手を振る動きはそのまま、短い笑顔と会釈を添えると親しみが伝わる。","主動作の見え方を優先し、別の意味を補う副動作だけを加える。髪や服の慣性とは区別する。"],
 ["ACT-10","エグザジェレーション","驚きの姿勢を少し大きくすると、同じ出来事でも反応の強さが伝わる。","驚きの切り替わりで、目の開き・肩・腕のシルエットを意図的に広げる。全部を大きくせず、反応の意味が読める部分を選ぶ。"],
 ["ACT-11","リプレイスメント・アニメーション","口のパーツを交換し、別の表情へ切り替える。","口を描いた交換用の部品を表情ごとに用意し、コマ間で差し替える。途中の形を補間するモーフとは区別する。見本は交換をデジタルで再現。"],
 ["ACT-12","パペット・アニメーション","分割した人形の部品を関節から動かす。腕全体を曲げる変形とは見え方が違う。","肩・肘の回転で各部品を一コマずつポーズさせる。部品の長さは固定し、支点をずらさない。見本は卓上の関節人形をデジタルで再現。"]
];
const audible=new Set(["TR-01","TR-06","SND-01","SND-02","SND-03","SND-04","SND-05","SND-06","SND-07","SND-08","SND-09","SND-10","SND-11","SND-12","SND-13","SND-14","SND-15"]);
const commonNames={"TR-01":"ビートカット","TR-03":"水平ワイプ","TR-05":"オクルージョン・トランジション","TR-07":"プッシュ・トランジション","TR-08":"ディップ・トゥ・ブラック","TR-09":"ズーム・トランジション","CAM-01":"プッシュイン","CAM-02":"プルバック","CAM-03":"アングルチェンジ","CAM-04":"モーションパララックス","CAM-05":"トップショット","CAM-06":"リードルーム","TEXT-01":"ポップイン","TEXT-03":"アンダーライン・アニメーション","TEXT-04":"カラーコーディング","TEXT-05":"マスクリビール","TEXT-07":"トラッキング・アニメーション","TEXT-08":"タイポグラフィック・ヒエラルキー","TEXT-12":"アウトラインテキスト","FX-01":"カウントアップ","FX-02":"スポットライト・エフェクト","FX-03":"アニメーション矢印","FX-04":"棒グラフ","FX-05":"分解図","FX-06":"ボックスハイライト","FX-08":"コールアウト","SND-01":"ビートシンク（音ハメ）","SND-03":"ミュージックドロップアウト","SND-05":"選択的な効果音","SND-08":"周波数マスキング","COL-01":"明度コントラスト","COL-02":"暖色・寒色対比","COL-03":"輝度コントラスト","TIM-01":"ドラマティック・ポーズ","TIM-02":"ホールド","TIM-03":"ペーシング","DOC-01":"段階的開示","DOC-02":"共通スケール","DOC-03":"スクリーンズーム","MAT-01":"ラフネスとメタリック","MAT-02":"透過と不透明","MAT-03":"法線による陰影","WIR-01":"ワイヤーフレーム・オーバーレイ","WIR-02":"X-Ray表示","WIR-03":"ポリゴン密度","ACT-01":"キャラクター・ブロッキング","ACT-02":"接点の固定","ACT-03":"演技の間","TR-02":"マッチカット","TR-04":"ディゾルブ","TR-06":"Jカット","TR-10":"フォーカス・トランジション","TR-11":"ウィップパン","TR-12":"クロックワイプ","CAM-07":"エクストリーム・ロングショット","CAM-08":"ロングショット","CAM-09":"ミディアムショット","CAM-10":"クローズアップ","CAM-11":"エクストリーム・クローズアップ","CAM-12":"ローアングル","CAM-13":"ハイアングル","CAM-14":"ダッチアングル","CAM-15":"チルトアップ","TR-13":"ハードカット","TR-14":"アイリスイン","TR-15":"ディップ・トゥ・ホワイト","TR-16":"スプリットワイプ","TR-17":"ルミナンスワイプ","TR-18":"カット・オン・アクション","TR-19":"ジャンプカット","TR-20":"ダイアゴナルワイプ","COL-04":"キーライト","COL-05":"フィルライト","COL-06":"リムライト","COL-07":"ハイキーライティング","COL-08":"ローキーライティング","MAT-04":"ラフネス","MAT-05":"メタリック","MAT-06":"バンプマッピング","MAT-07":"ディスプレイスメント","MAT-08":"エミッション","MAT-09":"クリアコート","MAT-10":"異方性反射","TIM-04":"ステップアニメーション","WIR-04":"ソリッド表示への切り替え","WIR-05":"トポロジー可視化","FX-09":"アルファマット","FX-10":"クロマキー","FX-11":"スクリーン合成","FX-12":"モーショントラッキング","CAM-16":"パン","CAM-17":"ドリーズーム","CAM-18":"ミディアムクローズアップ","CAM-19":"ラックフォーカス","TR-21":"ページターン","TR-22":"モザイク・トランジション","TR-23":"フィルムバーン・トランジション","TR-24":"スプリットスクリーン・トランジション","TEXT-13":"タイプオン","TEXT-14":"スタッガー","TEXT-15":"ローワーサード","TEXT-16":"グリッチ・テキスト","COL-09":"三点照明","COL-10":"バウンスライト","COL-11":"ハードライトとソフトライト","ACT-04":"アンティシペーション","ACT-05":"スクウォッシュ＆ストレッチ","ACT-06":"フォロースルー"};
const aliases={"TR-01":"Beat Cut","TR-03":"Horizontal Wipe","TR-05":"Occlusion Transition","TR-07":"Push Transition","TR-08":"Dip to Black","TR-09":"Zoom Transition","CAM-01":"Push-in","CAM-02":"Pullback","CAM-03":"Angle Change","CAM-04":"Motion Parallax","CAM-05":"Overhead Shot","CAM-06":"Lead Room","TEXT-01":"Pop-in","TEXT-03":"Animated Underline","TEXT-04":"Color Coding","TEXT-05":"Mask Reveal","TEXT-07":"Animated Tracking","TEXT-08":"Typographic Hierarchy","TEXT-12":"Text Stroke","FX-01":"Count-up","FX-02":"Spotlight Effect","FX-03":"Animated Arrow","FX-04":"Bar Chart","FX-05":"Exploded View","FX-06":"Box Highlight","FX-08":"Callout","SND-01":"Beat Sync","SND-03":"Music Dropout","SND-08":"Frequency Masking","COL-01":"Value Contrast","COL-02":"Warm–Cool Contrast","COL-03":"Luminance Contrast","TIM-01":"Dramatic Pause","TIM-02":"Hold","TIM-03":"Pacing","DOC-01":"Progressive Disclosure","DOC-02":"Shared Scale","DOC-03":"Screen Zoom","MAT-01":"Roughness and Metallic","MAT-02":"Transparency and Opacity","MAT-03":"Normal Shading","WIR-01":"Wireframe Overlay","WIR-02":"X-Ray","WIR-03":"Polygon Density","ACT-01":"Character Blocking","ACT-02":"Contact Lock","ACT-03":"Acting Timing","TR-02":"Match Cut","TR-04":"Dissolve","TR-06":"J-cut","TR-10":"Focus Transition","TR-11":"Whip Pan","TR-12":"Clock Wipe","CAM-07":"Extreme Long Shot (ELS)","CAM-08":"Long Shot (LS)","CAM-09":"Medium Shot (MS)","CAM-10":"Close-up (CU)","CAM-11":"Extreme Close-up (ECU)","CAM-12":"Low Angle","CAM-13":"High Angle","CAM-14":"Dutch Angle","CAM-15":"Tilt Up","TR-13":"Hard cut","TR-14":"Iris in / Circle open","TR-15":"Dip to white","TR-16":"Split wipe","TR-17":"Luminance wipe / Luma matte transition","TR-18":"Cut on action / Match on action","TR-19":"Jump cut","TR-20":"Diagonal wipe","COL-04":"Key Light","COL-05":"Fill Light","COL-06":"Rim Light","COL-07":"High-key Lighting","COL-08":"Low-key Lighting","MAT-04":"Roughness","MAT-05":"Metallic","MAT-06":"Bump Mapping","MAT-07":"Displacement","MAT-08":"Emission","MAT-09":"Clearcoat / Coat","MAT-10":"Anisotropic Reflection","TIM-04":"Stepped animation","WIR-04":"Wireframe-to-solid reveal","WIR-05":"Topology visualization","FX-09":"Alpha Matte","FX-10":"Chroma Key","FX-11":"Screen Blend","FX-12":"Motion Tracking","CAM-16":"Pan","CAM-17":"Dolly Zoom","CAM-18":"Medium Close-up (MCU)","CAM-19":"Rack Focus","TR-21":"Page Turn","TR-22":"Pixelate Transition","TR-23":"Film Burn Transition","TR-24":"Split-Screen Transition","TEXT-13":"Type-on","TEXT-14":"Stagger","TEXT-15":"Lower Third","TEXT-16":"Glitch Text","COL-09":"Three-point Lighting","COL-10":"Bounce Light","COL-11":"Hard Light / Soft Light","ACT-04":"Anticipation","ACT-05":"Squash and Stretch","ACT-06":"Follow-through","ACT-07":"Arcs","ACT-08":"Slow In and Slow Out","ACT-09":"Secondary Action","ACT-10":"Exaggeration","CAM-20":"Over-the-Shoulder Shot (OTS)","CAM-21":"Point-of-View Shot (POV)","CAM-22":"Tracking Shot","CAM-23":"Arc Shot","DOC-04":"Small Multiples","DOC-05":"Swimlane Diagram","DOC-06":"Sankey Diagram","DOC-07":"Bump Chart","MAT-11":"Subsurface Scattering","MAT-12":"Refraction","MAT-13":"Fresnel Effect","MAT-14":"Toon Shading","SND-09":"Room Tone","SND-10":"Audio Crossfade","SND-11":"Band-pass Filter","SND-12":"Reverb","TR-25":"Cross-cutting","TR-26":"Insert Shot","TR-27":"Cutaway","TR-28":"Smash Cut","CAM-24":"Punch-in","CAM-25":"Snap Zoom","FX-13":"Camera Shake","FX-14":"Speed Lines","FX-15":"Impact Frame","FX-16":"Shockwave","TIM-09":"Accent Timing","SND-13":"Layered Impact Sound Effects","SND-14":"Noise Riser","SND-15":"Downlifter","TIM-05":"Speed Ramp","TIM-06":"Freeze Frame","TIM-07":"Hit Stop","TIM-08":"Smear Frame","ACT-11":"Replacement Animation","ACT-12":"Puppet Animation","CAM-26":"Tilt-shift effect","CAM-27":"Depth of Field","CAM-28":"Focal Length and Perspective","FX-17":"Film Grain","FX-18":"Halation","FX-19":"Contact Shadow","MAT-15":"Diorama Look","MAT-16":"Clay Look","MAT-17":"Papercraft Look","MAT-18":"Flocking","DOC-08":"Direct Labeling","DOC-09":"Waterfall Chart","DOC-10":"Heatmap","TR-29":"Slide Transition","CAM-29":"Pedestal Up","CAM-30":"Split Diopter Look"};
const nameFor=(id,fallback)=>commonNames[id]||fallback;
const groups={"ACT":{"演技・ブロッキング":["ACT-01","ACT-02","ACT-03","ACT-09","ACT-10"],"動きの原則":["ACT-04","ACT-05","ACT-06","ACT-07","ACT-08"],"コマ撮り技法":["ACT-11","ACT-12"]},"WIR":{"トポロジー":["WIR-01","WIR-02","WIR-03"],"表示モード":["WIR-04"],"構造の可視化":["WIR-05"]},"TIM":{"編集のテンポ":["TIM-01","TIM-02","TIM-03"],"時間の刻み":["TIM-04"],"テンポ・間":["TIM-09"],"緩急":["TIM-05"],"画面の保持":["TIM-06"],"衝突の強調":["TIM-07"],"高速動作の描写":["TIM-08"]},"MAT":{"素材パラメーター":["MAT-01","MAT-02"],"表面の凹凸":["MAT-03"],"反射と光":["MAT-04","MAT-05","MAT-08","MAT-09","MAT-10","MAT-13"],"凹凸と形状":["MAT-06","MAT-07"],"透過と散乱":["MAT-11","MAT-12"],"陰影と表現":["MAT-14"],"素材表現":["MAT-15","MAT-16","MAT-17","MAT-18"]},"COL":{"コントラスト":["COL-01","COL-02","COL-03"],"ライティング":["COL-04","COL-05","COL-06","COL-07","COL-08","COL-09","COL-10","COL-11"]},"TR":{"カット編集":["TR-01","TR-02","TR-13","TR-18","TR-19","TR-25","TR-26","TR-27","TR-28"],"ワイプ・マスク":["TR-03","TR-05","TR-12","TR-14","TR-16","TR-17","TR-20","TR-21"],"フェード・重ね方":["TR-04","TR-08","TR-15","TR-22","TR-23"],"画面の移動":["TR-07","TR-09","TR-10","TR-11","TR-24","TR-29"],"音声でつなぐ":["TR-06"]},"CAM":{"カメラワーク":["CAM-01","CAM-02","CAM-04","CAM-15","CAM-16","CAM-17","CAM-19","CAM-22","CAM-23","CAM-24","CAM-25","CAM-27","CAM-28","CAM-29"],"撮影アングル":["CAM-03","CAM-05","CAM-12","CAM-13","CAM-14","CAM-21","CAM-26"],"構図":["CAM-06","CAM-20"],"ショットサイズ":["CAM-07","CAM-08","CAM-09","CAM-10","CAM-11","CAM-18"],"ピント":["CAM-30"]},"TEXT":{"出し方と動き":["TEXT-01","TEXT-02","TEXT-05","TEXT-07","TEXT-08","TEXT-10","TEXT-11","TEXT-12","TEXT-13","TEXT-14","TEXT-16"],"読ませ方と強調":["TEXT-03","TEXT-04","TEXT-06","TEXT-09","TEXT-15"]},"FX":{"要点に注目":["FX-01","FX-02","FX-06","FX-07","FX-08"],"流れと比較":["FX-03","FX-04","FX-05"],"合成":["FX-09","FX-10","FX-11","FX-12"],"勢いと強調":["FX-13","FX-14","FX-15","FX-16"],"画づくり":["FX-17","FX-18","FX-19"]},"SND":{"音と画をつなぐ":["SND-01","SND-04"],"音量と効果音":["SND-02","SND-03","SND-05","SND-06","SND-07","SND-08"],"編集とミックス":["SND-09","SND-10"],"音色と空間":["SND-11","SND-12"],"ショート演出":["SND-13","SND-14","SND-15"]},"DOC":{"説明と比較":["DOC-01","DOC-02","DOC-03"],"比較・推移":["DOC-04","DOC-07","DOC-08","DOC-09","DOC-10"],"工程・フロー":["DOC-05","DOC-06"]}};
const punchy=new Set(["CAM-24","CAM-25","FX-13","FX-14","FX-15","FX-16","TIM-09","SND-13","SND-14","SND-15","TIM-05","TIM-06","TIM-07","TIM-08"]);
const miniature=new Set(["ACT-11","ACT-12","CAM-26","CAM-27","FX-19","MAT-15","MAT-16","MAT-17","MAT-18"]);
const groupFor=Object.fromEntries(Object.values(groups).flatMap(g=>Object.entries(g).flatMap(([name,ids])=>ids.map(id=>[id,name]))));
const el=s=>document.querySelector(s), cards=el('#cards'), filters=el('#filters'), selection=new Set();
// Tag membership is curated by practical use, not by category name.
const tags=[
 {id:'short',label:'ショート向け',ids:punchy},
 {id:"explain",label:"解説・図解",ids:new Set(["TR-03","TR-07","TR-21","TR-26","CAM-02","CAM-03","CAM-05","CAM-13","CAM-21","TEXT-02","TEXT-04","TEXT-05","TEXT-06","TEXT-08","TEXT-09","TEXT-12","TEXT-13","TEXT-14","TEXT-15","FX-03","FX-04","FX-05","FX-06","FX-07","FX-08","FX-12","SND-05","SND-06","SND-08","COL-03","TIM-02","TIM-03","TIM-04","TIM-06","DOC-01","DOC-02","DOC-03","DOC-04","DOC-05","DOC-06","DOC-07","WIR-01","WIR-02","WIR-03","WIR-04","WIR-05","DOC-08","DOC-09","DOC-10","TR-29"])},
 {id:"focus",label:"視線誘導",ids:new Set(["TR-09","TR-10","TR-14","TR-26","CAM-01","CAM-05","CAM-06","CAM-10","CAM-11","CAM-15","CAM-16","CAM-19","CAM-22","CAM-23","CAM-24","CAM-25","CAM-27","TEXT-03","TEXT-08","TEXT-09","TEXT-14","FX-02","FX-03","FX-06","FX-08","FX-09","FX-12","COL-01","COL-04","COL-06","TIM-02","TIM-06","TIM-09","DOC-01","DOC-03","DOC-08","DOC-10","CAM-29","CAM-30"])},
 {id:"impact",label:"見せ場を強調",ids:new Set(["TR-01","TR-11","TR-13","TR-15","TR-19","TR-22","TR-23","TR-28","CAM-12","CAM-14","CAM-17","CAM-24","CAM-25","TEXT-01","TEXT-05","TEXT-06","TEXT-07","TEXT-13","TEXT-14","TEXT-16","FX-01","FX-02","FX-11","FX-13","FX-14","FX-15","FX-16","SND-01","SND-02","SND-03","SND-05","SND-07","SND-13","SND-14","SND-15","TIM-01","TIM-05","TIM-06","TIM-07","TIM-08","TIM-09","ACT-04","ACT-05","ACT-10"])},
 {id:"compare",label:"違いを見せる",ids:new Set(["TR-02","TR-03","TR-07","TR-12","TR-16","TR-17","TR-20","TR-24","TR-25","CAM-02","CAM-03","CAM-04","CAM-07","CAM-13","CAM-17","CAM-23","CAM-28","TEXT-04","TEXT-06","FX-01","FX-04","FX-05","FX-10","COL-02","COL-11","TIM-03","TIM-04","TIM-05","DOC-02","DOC-04","DOC-06","DOC-07","MAT-01","MAT-02","MAT-03","MAT-04","MAT-05","MAT-06","MAT-07","MAT-09","MAT-10","MAT-12","MAT-13","MAT-14","WIR-02","WIR-03","WIR-04","WIR-05","DOC-08","DOC-09","DOC-10","TR-29","CAM-29"])},
 {id:"mood",label:"雰囲気づくり",ids:new Set(["TR-04","TR-05","TR-06","TR-08","TR-10","TR-15","TR-17","TR-23","CAM-04","CAM-07","CAM-14","CAM-17","CAM-26","CAM-27","CAM-28","TEXT-07","TEXT-10","TEXT-11","TEXT-16","FX-11","FX-17","FX-18","FX-19","SND-03","SND-04","SND-07","SND-09","SND-10","SND-11","SND-12","SND-14","SND-15","COL-02","COL-04","COL-05","COL-06","COL-07","COL-08","COL-09","COL-10","COL-11","TIM-01","TIM-03","MAT-01","MAT-02","MAT-03","MAT-04","MAT-08","MAT-09","MAT-10","MAT-11","MAT-12","MAT-13","MAT-14","MAT-15","MAT-16","MAT-17","MAT-18","ACT-03","CAM-30"])},
 {id:"story",label:"人物と動き",ids:new Set(["TR-02","TR-05","TR-06","TR-11","TR-18","TR-25","TR-26","TR-27","TR-28","CAM-03","CAM-06","CAM-07","CAM-08","CAM-09","CAM-10","CAM-11","CAM-12","CAM-13","CAM-15","CAM-16","CAM-18","CAM-20","CAM-21","CAM-22","CAM-23","TEXT-15","FX-10","FX-12","FX-13","FX-14","FX-16","SND-02","SND-04","SND-07","SND-09","SND-10","SND-11","TIM-04","TIM-05","TIM-06","TIM-07","TIM-08","ACT-01","ACT-02","ACT-03","ACT-04","ACT-05","ACT-06","ACT-07","ACT-08","ACT-09","ACT-10","ACT-11","ACT-12"])},
];
const recipes=Object.fromEntries([["steps","操作手順を見せる","画面全体 → 押す場所 → 操作後の変化",["DOC-03","FX-06","TEXT-03"],"画面全体を一度見せ、押すボタンに寄って枠で示す。操作後の画面に切り替え、変わった表示の要点だけに下線を引く。"],["systems","仕組みを説明する","入口 → 処理 → 結果の順に見せる",["DOC-01","TEXT-04","FX-08"],"入力、処理、結果を説明と同時に一つずつ出す。役割ごとに色を固定し、説明が必要な部品だけ引き出し線を付ける。最後は図全体を残す。"],["numbers","数字の違いを見せる","同じ目盛り → 線の名前 → 結論",["DOC-02","DOC-08","TEXT-03"],"比較する折れ線の目盛りと単位を揃え、線の終点に系列名を直接付ける。最後に差が分かる数値や要点だけ下線で示す。"],["overhead-to-low","俯瞰から煽りへ","位置関係 → 高さと迫力",["CAM-05","TR-13","CAM-12"],"同じ被写体を真上から映して周囲との位置関係を見せる。高さを伝えるタイミングで、足元付近から見上げるカットへ直接切り替える。カメラが回り込む一続きの映像にはしない。"]].map(([key,title,flow,ids,direction])=>[key,{title,flow,ids,direction}]));
const rowById=new Map(rows.map(r=>[r[0],r]));
const params=new URLSearchParams(location.search);
let recipePreview=Object.hasOwn(recipes,params.get('set'))?params.get('set'):'';
const selectedRecipes=new Set();
try{for(const key of JSON.parse(localStorage.getItem('motion-recipes-v1')||'[]'))if(Object.hasOwn(recipes,key))selectedRecipes.add(key)}catch{}
const categorySlugs={TR:'transition',CAM:'camera',TEXT:'type',FX:'effects',SND:'sound',COL:'lighting',TIM:'timing',DOC:'diagram',MAT:'material',WIR:'wireframe',ACT:'acting'};
const categories=new Set(Object.keys(cats).filter(c=>params.getAll('category').includes(categorySlugs[c])));
const tagSelection=new Set(tags.filter(t=>params.getAll('tag').includes(t.id)||(t.id==='short'&&params.get('short')==='1')).map(t=>t.id));
let legacyMini=params.get('mini')==='1'||params.getAll('tag').includes('mini');
const subgroups=new Set(categories.size===1?params.getAll('sub').filter(n=>groups[[...categories][0]]?.[n]):[]);
let activeVideo=null, visibleCards=[];
el('#query').value=params.get('q')||'';
const toggle=(set,value)=>set.has(value)?set.delete(value):set.add(value);
function saveFilters(){
 const url=new URL(location.href);
 for(const k of ['category','tag','sub','new','short','mini','q','set'])url.searchParams.delete(k);
 categories.forEach(c=>url.searchParams.append('category',categorySlugs[c]));
 tagSelection.forEach(t=>url.searchParams.append('tag',t));
 if(legacyMini)url.searchParams.set('mini','1');
 if(recipePreview)url.searchParams.set('set',recipePreview);
 subgroups.forEach(n=>url.searchParams.append('sub',n));
 if(el('#query').value.trim())url.searchParams.set('q',el('#query').value.trim());
 history.replaceState(null,'',url);
}
try{for(const id of JSON.parse(localStorage.getItem('motion-picks-v1')||'[]'))if(rows.some(r=>r[0]===id))selection.add(id)}catch{}
// A card describes the demo. These overrides describe how to apply it to the user's video.
const promptOverrides={
 "TR-02":["前後に似た形・動きの対象がある場面で、画面上の位置と大きさを合わせて切り替える。","別の場面へ移っても、二つの対象に関係があると自然に伝わる。"],
 "TR-03":["次の工程へ進むところで、次の画面を横方向のマスクで少しずつ現す。画そのものは移動させず、字幕は切り替え後に読ませる。","見ている人が、工程が次に進んだと一目で理解できる。"],
 "TR-09":["小さな対象を説明するとき、位置を固定したまま拡大し、同じ位置の詳細画面へ切り替える。","拡大した場所と詳細がつながり、どこの説明か見失わない。"],
 "CAM-03":["正面で対象の形を見せてから、対象が画面中央から外れないよう斜めへ視点を移す。","正面から見えなかった厚みや側面が現れ、立体の構造が分かる。"],
 "CAM-24":["驚きや気づきが出た瞬間、同じ映像をクロップした寄り画へカットする。寄りの途中のフレームは挟まない。","表情または重要な箇所が一瞬で大きくなり、見せ場が分かる。"],
 "CAM-25":["決めどころでカメラ位置を変えず、同じカット内の数フレームだけで画を素早く拡大する。","寄っていく動きに勢いが出る。瞬時に画が変わるパンチインとは違うリズムになる。"],
 "CAM-26":["俯瞰の町や室内を見せる場面で、画面中央付近の帯を残し、上下ほど徐々にぼかす。色や街の動きは変えない。","視界の一部だけにピントが合い、実景が小さな模型のように見える。"],
 "TEXT-04":["同じ意味に同じ色を割り当てる。例えば注意は橙、確定は緑。色だけに頼らず短いラベルも添える。","別の画面に切り替わっても、注意と確定をすぐ見分けられる。"],
 "FX-06":["画面の配置は動かさず、操作するボタンや変わった一項目だけ短く囲う。囲いで文字を隠さない。","見る場所が一目で分かり、操作箇所や変更点を探さずに済む。"],
 "SND-04":["切り替え直後だけ、前の場面の環境音を小さく残して自然に消す。次の話し声を覆わない。","画が切り替わっても、音だけが余韻として残り、移動が滑らかに感じられる。"],
 "COL-01":["見せたい対象を背景より明るくし、周囲は位置関係が分かる程度に残す。字幕の読みやすさも保つ。","色を追加しなくても、最初に見る場所が明暗差で伝わる。"]
};
function buildPrompt(picks){
 if(!picks.length)return '';
 return ['以下の演出を適切に含めてください。',...picks.map(([id,n,summary,how])=>{
  const [action,outcome]=promptOverrides[id]||[how,summary];
  return '・'+nameFor(id,n)+'\n  やること：'+action+'\n  見え方：'+outcome;
 }),...Object.entries(recipes).filter(([key,r])=>selectedRecipes.has(key)&&r.ids.every(id=>selection.has(id))).map(([,r])=>'組み合わせ（'+r.title+'）：'+r.direction)].join('\n\n');
}
function sync(){
 const picks=[...selection].map(id=>rowById.get(id)).filter(Boolean);
 for(const b of cards.querySelectorAll('[data-pick]')){const on=selection.has(b.dataset.pick);b.setAttribute('aria-pressed',on);b.textContent=on?'✓ 選択中':'＋ プロンプトに追加';b.closest('.card').classList.toggle('chosen',on)}
 el('#pickcount').textContent=picks.length+'件選択';el('#picknames').textContent=picks.map(r=>nameFor(r[0],r[1])).join('、')||'使いたい演出をカードで選択';
 el('#open').disabled=!picks.length;
 const addable=visibleCards.filter(x=>!selection.has(x.dataset.key)).length;
 el('#add-visible').disabled=!addable||!(categories.size||tagSelection.size||legacyMini||recipePreview||el('#query').value.trim());
 el('#add-visible').textContent=addable?'表示中を追加（'+addable+'件）':'表示中を追加';
 try{localStorage.setItem('motion-picks-v1',JSON.stringify([...selection]));localStorage.setItem('motion-recipes-v1',JSON.stringify([...selectedRecipes]))}catch{}
 for(const box of el('#picked').querySelectorAll('input[type="checkbox"]'))box.checked=selection.has(box.value);
 el('#output').value=buildPrompt(picks);
 el('#copy').disabled=!picks.length;
 el('#clear').disabled=!picks.length;
 el('#msg').textContent=picks.length?'':'演出を1つ以上選んでください';
}
function openChecklist(){
 const list=el('#picked');list.replaceChildren();
 for(const id of selection){
  const [,name]=rowById.get(id);
  const label=document.createElement('label'),box=document.createElement('input'),span=document.createElement('span');
  label.className='pickline';box.type='checkbox';box.value=id;box.checked=true;span.textContent=nameFor(id,name);
  box.addEventListener('change',()=>{if(box.checked)selection.add(id);else selection.delete(id);sync()});
  label.append(box,span);list.append(label);
 }
 sync();el('#sheet').showModal();list.querySelector('input')?.focus();
}
function update(animate=true){
 const items=[...cards.children], motion=animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const before=motion?new Map(visibleCards.map(x=>[x,x.getBoundingClientRect()])):null;
 const tokens=el('#query').value.normalize('NFKC').trim().toLowerCase().split(/\s+/).filter(Boolean);
 const selectedTags=tags.filter(t=>tagSelection.has(t.id));
 if(legacyMini)selectedTags.push({ids:miniature});
 el('#legacy-note').hidden=!legacyMini;
 visibleCards=[];
 for(const x of items){
  const show=(!recipePreview||recipes[recipePreview].ids.includes(x.dataset.key))&&(!categories.size||categories.has(x.dataset.cat))&&(!subgroups.size||subgroups.has(x.dataset.group))
   &&(!selectedTags.length||selectedTags.some(t=>t.ids.has(x.dataset.key)))&&tokens.every(q=>x.dataset.search.includes(q));
  if(!show&&activeVideo===x.querySelector('video'))activeVideo.pause();
  x.hidden=!show;x.style.order=recipePreview?String(recipes[recipePreview].ids.indexOf(x.dataset.key)):'';if(show)visibleCards.push(x);
 }
 el('#recipe-note').hidden=!recipePreview;
 el('#recipe-label').textContent=recipePreview?'見本セット：'+recipes[recipePreview].title:'';
 el('#empty').hidden=!!visibleCards.length;
 el('#count').textContent=visibleCards.length+'件の見本';
 el('#reset-filters').disabled=!(categories.size||tagSelection.size||legacyMini||recipePreview||el('#query').value);
 for(const b of filters.children)b.setAttribute('aria-pressed',b.dataset.cat?categories.has(b.dataset.cat):!categories.size);
 for(const b of el('#tagfilters').children)b.setAttribute('aria-pressed',tagSelection.has(b.dataset.tag));
 for(const b of el('#subfilters').children)b.setAttribute('aria-pressed',b.dataset.group?subgroups.has(b.dataset.group):!subgroups.size);
 sync();
 if(!motion)return;
 for(const x of visibleCards){
  x.getAnimations().forEach(a=>a.cancel());const b=before.get(x),a=x.getBoundingClientRect();const dx=b?b.left-a.left:0,dy=b?b.top-a.top:8;
  if(dx||dy||!b)x.animate([{transform:'translate('+dx+'px,'+dy+'px)',opacity:b?1:.25},{transform:'translate(0,0)',opacity:1}],{duration:220,easing:'cubic-bezier(.2,.75,.3,1)'});
 }
}
function changed(){update();saveFilters()}
function renderSubfilters(){
 const nav=el('#subfilters');nav.replaceChildren();
 const c=categories.size===1?[...categories][0]:'', pairs=Object.entries(groups[c]||{});
 nav.hidden=pairs.length<2;
 if(nav.hidden)return;
 nav.style.setProperty('--accent',cats[c][1]);
 for(const [name,ids] of [['',null],...pairs]){
  const b=document.createElement('button');b.type='button';b.dataset.group=name;b.textContent=name?name+' '+ids.length:'小カテゴリすべて';
  b.onclick=()=>{if(name)toggle(subgroups,name);else subgroups.clear();changed()};nav.append(b);
 }
}
for(const c of ['',...Object.keys(cats)]){
 const b=document.createElement('button');b.type='button';b.dataset.cat=c;b.textContent=cats[c]?.[0]||'全カテゴリ';
 if(c)b.style.setProperty('--accent',cats[c][1]);
 b.onclick=()=>{if(c)toggle(categories,c);else categories.clear();subgroups.clear();renderSubfilters();changed()};
 filters.append(b);
}
function chooseTag(id){toggle(tagSelection,id);changed()}
for(const {id,label} of tags){
 const b=document.createElement('button');b.type='button';b.dataset.tag=id;b.textContent=label;
 b.onclick=()=>chooseTag(id);el('#tagfilters').append(b);
}
const observePoster='IntersectionObserver' in window?new IntersectionObserver((entries,observer)=>{for(const entry of entries){if(!entry.isIntersecting)continue;const v=entry.target;v.poster=v.dataset.poster;observer.unobserve(v)}},{rootMargin:'420px 0px'}):null;
for(const [id,name,summary,how] of rows){
 const c=id.split('-')[0], x=document.createElement('article');x.className='card';x.dataset.key=id;x.dataset.cat=c;x.dataset.group=groupFor[id]||'';x.dataset.search=[name,nameFor(id,name),aliases[id],miniature.has(id)?'ミニチュア 模型 miniature':'',summary,how,cats[c][0],x.dataset.group].join(' ').normalize('NFKC').toLowerCase();x.style.setProperty('--accent',cats[c][1]);
 const title=nameFor(id,name), cardTags=tags.filter(t=>t.ids.has(id));
 x.innerHTML='<div class="cardhead"><h2>'+title+'</h2>'+(aliases[id]?'<div class="term-en" lang="en">'+aliases[id]+'</div>':'')+'<div class="tagrow"><span class="pill">'+cats[c][0]+'</span>'+(audible.has(id)?'<span aria-label="音声あり">音あり</span>':'')+'</div></div><video class="preview" controls playsinline preload="none" aria-label="'+title+'の見本"></video><div class="body"><p>'+summary+'</p><details><summary>使うときの指示</summary>'+how+'</details><button type="button" data-pick="'+id+'"></button></div>';
 const v=x.querySelector('video');v.src='./'+id+'.mp4?v=20261226-guide';v.dataset.poster='./'+id+'.jpg?v=20261226-guide';if(!observePoster)v.poster=v.dataset.poster;
 v.addEventListener('play',()=>{if(activeVideo&&activeVideo!==v)activeVideo.pause();activeVideo=v});
 if(cardTags.length){
  const tagList=document.createElement('div');tagList.className='card-tags';tagList.setAttribute('aria-label','用途タグ');
  for(const t of cardTags.slice(0,3)){const tag=document.createElement('span');tag.textContent=t.label;tagList.append(tag)}
  x.querySelector('.body').prepend(tagList);
 }
 x.querySelector('[data-pick]').onclick=()=>{if(selection.has(id))selection.delete(id);else selection.add(id);sync()};
 cards.append(x);observePoster?.observe(v);
}
const recipeList=el('#recipe-list');
if(recipePreview)el('#recipe-panel').open=true;
for(const [key,r] of Object.entries(recipes)){
 const item=document.createElement('article');item.className='recipe-item';
 const h=document.createElement('h3');h.textContent=r.title;
 const flow=document.createElement('p');flow.className='recipe-flow';flow.textContent=r.flow;
 const names=document.createElement('p');names.className='recipe-names';names.textContent=r.ids.map(id=>nameFor(id,rowById.get(id)[1])).join(' → ');
 const controls=document.createElement('div');controls.className='recipe-actions';
 const preview=document.createElement('button');preview.type='button';preview.textContent='3つの見本を見る';preview.setAttribute('aria-label',r.title+'の見本を見る');
 preview.onclick=()=>{resetFilters();recipePreview=key;changed();el('#clear-recipe').focus();el('#recipe-note').scrollIntoView({block:'center'});};
 const add=document.createElement('button');add.type='button';add.className='primary';add.textContent='セットを追加';add.setAttribute('aria-label',r.title+'をセットで追加');
 add.onclick=()=>{r.ids.forEach(id=>selection.add(id));selectedRecipes.add(key);openChecklist();};
 controls.append(preview,add);item.append(h,flow,names,controls);recipeList.append(item);
}
function resetFilters(){categories.clear();tagSelection.clear();legacyMini=false;recipePreview='';subgroups.clear();el('#query').value='';renderSubfilters();}
el('#clear-recipe').onclick=()=>{recipePreview='';changed();el('#query').focus();};
el('#query').addEventListener('input',changed);
el('#clear-legacy').onclick=()=>{legacyMini=false;changed()};
el('#reset-filters').onclick=()=>{resetFilters();changed()};
el('#add-visible').onclick=()=>{if(recipePreview&&visibleCards.length===recipes[recipePreview].ids.length){recipes[recipePreview].ids.forEach(id=>selection.add(id));selectedRecipes.add(recipePreview)}else visibleCards.forEach(x=>selection.add(x.dataset.key));sync();el('#open').focus()};
el('#open').onclick=openChecklist;
el('#clear').onclick=()=>{selection.clear();selectedRecipes.clear();sync();el('#picked input')?.focus()};
el('#copy').onclick=async()=>{const o=el('#output');try{await navigator.clipboard.writeText(o.value);el('#msg').textContent='コピーしました'}catch{o.focus();o.select();if(document.execCommand('copy'))el('#msg').textContent='コピーしました';else el('#msg').textContent='選択した文をコピーしてください'}};
renderSubfilters();update(false);

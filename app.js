'use strict';
const cats={TR:['切り替え','#e8b0b8'],CAM:['画角・カメラ','#97d8ee'],TEXT:['文字演出','#f4cc87'],FX:['視覚効果','#a6edc7'],SND:['音ハメ・音','#d1baf8'],COL:['配色・光','#ffd79c'],TIM:['テンポ・間','#a7e1d4'],DOC:['画面・図解','#acc7fa'],MAT:['質感','#f3b5dc'],WIR:['ワイヤーフレーム','#9de6a5'],ACT:['人物演技','#f5b7ac']};
const audible=new Set(['TR-01','TR-06','SND-01','SND-02','SND-03','SND-04','SND-05','SND-06','SND-07','SND-08']);
const rows=[
 ['TR-01','ビートカット','一拍で場面を切り替える。話題や結論が変わる場面に。','強調したい拍で画を切り、打音を使うなら音の頭も同時に。説明の途中を切らない。'],
 ['TR-02','マッチカット','似た形を重ねて、別の場面へ自然につなぐ。','前後の中心と大きさを合わせ、同じ位置で切り替え。同じ形にする意味が伝わる組に。'],
 ['TR-03','ワイプ','次の画面が横から入る。時系列や工程の移動に。','切替は約10フレーム。移動方向を揃え、字幕や警告は覆い続けない。'],
 ['TR-04','ディゾルブ','画を重ねながら、少しずつ次へ。時間の変化を柔らかく見せる。','前後の画を短く重ねる。内容をすぐ読み取る必要がある場面や細かい文字には使わない。'],
 ['TR-05','前景で隠して切る','画面を横切る物の裏で、気づかれにくく切り替える。','前景が画面の大半を覆ったところで次カットへ。前景の速さと方向を前後で揃える。'],
 ['TR-06','Jカット','次の場面の音を、画に少し先行して聞かせる。','画が変わる少し前に次カットの環境音を入れる。大事な説明や固有名詞の判読を邪魔しない。'],
 ["TR-07", "横押しで次の工程へ", "前の画を押し出しながら、横から次の画が入る。", "前後を同じ速さで横に移動させ、工程が進む方向を揃える。見せたい文字は切り替え後に読ませる。"],
 ["TR-08", "暗転で章を区切る", "短く黒を挟んで「次の章」を伝える。", "章の境目だけで短く暗転し、黒の滞留を長くしない。説明途中には入れない。"],
 ["TR-09", "アイコンに寄って詳細へ", "調べたい対象のアイコンを拡大し、その詳細へつなぐ。", "アイコンの中心を保ったまま寄り、同じ位置で詳細画面に切り替える。"],
 ["TR-10", "フォーカス・トランジション", "一度ぼかしてから画を切り替える。", "輪郭が最もぼけた瞬間に切り替え、次の画のピントを戻す。文字を読ませる区間には使わない。"],
 ["TR-11", "ウィップパン", "素早い横振りの勢いで次の画へつなぐ。", "前後カットの振る方向を統一し、水平方向の短いぼけを切り替えに重ねる。"],
 ["TR-12", "クロックワイプ", "扇形の境界が時計の針のように回って画を切り替える。", "回転の中心と開始角を固定。時の経過や巡回を示す場面に使う。"],
 ['CAM-01','寄り','大事な一か所へ視線を集める。','要点の直前から対象へゆっくり寄り、着地後は保持。文字や人物を端で切らない。'],
 ['CAM-02','引き','細部から全体へ。どこを見ていたかを明かす。','細部から約18フレームで引いて、周囲との関係を見せる。文字が読めないほど縮めない。'],
 ['CAM-03','正面から斜めへ','角度を変えて、正面では見えない奥行きを見せる。','視点を正面から斜めへ移し、対象の中心は大きく動かさない。図解の主要文字は正面固定。'],
 ["CAM-04", "横移動と視差", "手前ほど速く、奥ほど遅く動く。画面の奥行きが見える。", "横移動で手前・中間・奥の移動量を変える。要点が画面外へ逃げないようにする。"],
 ["CAM-05", "真上から見る", "斜めで重なっていた物を、真上から見て配置を読む。", "位置・数・並びを説明したいところで真上にする。立体の厚みが重要なら斜めも残す。"],
 ["CAM-06", "進行方向に余白", "進む先を見せて、何が起きるか先に分かる構図にする。", "移動する対象を進行方向と逆側に寄せ、到着点を見せる余白を確保する。"],
 ['TEXT-01','キーワード着地','決めの単語だけを大きく出す。','強調語の発話アクセントに合わせて出現。着地後は等倍で止め、残りの文字は動かさない。'],
 ['TEXT-02','文節リズム','読める長さに区切って、発話に沿って出す。','文節の始まりに合わせて順番に表示。意味の切れ目で分け、最後は全文が読める長さで保持。'],
 ['TEXT-03','強調マーカー','視線を、いま読む語に導く。','強調したい瞬間から短くで下線を伸ばす。マーカー色はその要点専用とし、段落全体は塗らない。'],
 ['TEXT-04','意味で色を揃える','注意と確認事項を、毎回同じ意味の色で見つけられるように。','色は意味とセットで固定する。色だけに頼らずラベルも付ける。'],
 ['TEXT-05','マスクで字幕を出す','文字自体は動かさず、見える範囲だけを広げる。','字間とベースラインを固定。見える範囲だけを動かし、最後は全文を止めて読ませる。'],
 ['TEXT-06','一語だけ差し替える','同じ見出しの中で、変わった語を見せる。','ラベルと基準線を動かさず、比較したい一語だけ切り替える。何が変わったかを色でも補助。'],
 ["TEXT-07", "字間を詰めて着地", "文字は同じ高さで、字間だけがタイトルの位置へ収束する。", "タイトル出現時に字間だけを短く詰め、基準線を固定する。読ませる区間は静止させる。"],
 ["TEXT-08", "主見出しと補足を分ける", "一番伝えたい語を大きく、条件は別の行に置く。", "主見出しを大きくして、補足を短いラベルへ移す。条件の内容を省略しない。"],
 ["TEXT-09", "読み順を逐語ハイライト", "全文は動かさず、いま読む語だけが順番に光る。", "字幕は固定し、実際の発話速度に合わせて現在の語だけを控えめに強調する。"],
 ["TEXT-10", "テキストパス", "文字を短いアーチに沿わせる。", "タイトルなど短い文字だけを曲線に沿わせる。長文や説明字幕は直線にする。"],
 ["TEXT-11", "エンドロール", "終わりのクレジットを上に流す。", "一定速度で縦にスクロールさせ、名前や肩書を読める速度にする。"],
 ["TEXT-12", "ストロークと塗り", "塗りを保ったまま文字の外周に線を足す。", "明暗が変わる背景で文字が埋もれないよう、細い縁取りを使う。文字の穴をつぶさない。"],
 ['FX-01','数字スナップ','カウントしてから、決めの数字で止まる。','見せ場で確定値に止め、短い拡大のあと保持。概数・範囲は確定値のように演出しない。'],
 ['FX-02','スポット強調','周りを少し暗くして、見る場所を一つに。','要点の周囲だけを短く減光し、対象と字幕の読める明るさを確保。全画面フラッシュを避ける。'],
 ['FX-03','矢印で追う','ものやデータが、どこからどこに移るかを示す。','説明に合わせ起点から矢印を伸ばし、着地後にラベルを表示。矢印が読める前に切らない。'],
 ['FX-04','同じ尺度で値段比較','長い棒が高い。数字を読む前に違いが分かる。','比較バーは原点と上限を揃える。同じ商品・容量で比べ、差額も数値で示す。'],
 ['FX-05','重なった層を分解','順番を変えずに間隔を広げ、役割を読ませる。','表示・処理・記録などの順序を固定し、間隔だけ広げてラベルを出す。'],
 ['FX-06','変更箇所だけを囲う','資料はそのまま、変わった一行だけ拾う。','枠は変更した行だけに付ける。囲った直後に短く何が変わったか示す。'],
 ["FX-07", "セーフエリア", "縦動画のUIや画面端に、字幕を隠されないようにする。", "この動画を表示する画面で重なるボタンやUIを確認し、字幕を安全域へ移す。破線は検品用にし、完成画には残さない。"],
 ["FX-08", "コールアウト（引き出し線）", "部品と説明を線でつないで対象を示す。", "対象の近くを囲い、引き出し線を短く伸ばして外のラベルに結ぶ。流れを示す矢印とは使い分ける。"],
 ['SND-01','音ハメ','同じ音でも、画と一致すると動きが締まる。','画の動きが止まる瞬間と打音の先頭を揃える。SEが前後にずれないか再生で確認。'],
 ['SND-02','効果音（SE）','何が起きたかを、音でも伝える。','移動は軽いスウィッシュ、確定は短い打音。全字幕や全操作に同じ音を鳴らさない。'],
 ['SND-03','BGMの音抜き','直前だけ音を引いて、見せ場を際立たせる。','発話を邪魔しない音量を保ち、要点前で短く曲を抜く。着地直後から自然に戻す。'],
 ['SND-04','Lカット','場面が変わっても、前の場面の雨音が少し残る。','画を先に切り替え、前カットの環境音を約0.6秒で落とす。新しい話し声に音を重ねない。'],
 ['SND-05','SEを絞る','全部に音を付けた版と、完了の一拍だけを比べる。','操作音が説明をマスクするなら削る。意味が変わる完了の瞬間だけ短く鳴らす。'],
 ["SND-06", "オーディオダッキング", "主音が鳴る間だけ、背景音を下げる。", "話が始まる直前に背景を下げ、話し終わったら急に跳ねないよう戻す。"],
 ["SND-07", "ステレオパン", "画の移動に合わせて、音の位置も左右へ動かす。", "イヤホンで定位を確認し、映像の対象と同じ方向へ控えめに動かす。声は中央を保つ。"],
 ["SND-08", "周波数マスキングの回避", "音量だけを上げず、主音を隠している周波数を背景から引く。", "重なる帯域を確認し、主音ではなく背景側の該当帯域だけを下げて聴き比べる。"],
 ['COL-01','明暗で主役へ視線を誘導','画面の中で、最初に見てほしいものだけを明るく。','主役の明るさを先に変え、背景や脇役は比較に必要な分だけ残す。'], 
 ['COL-02','温冷で場面を分ける','場面の切り替わりを、暖色から寒色への違いで見せる。','場面ごとに暖色と寒色を使い、両方で文字が読める明るさを確保する。'], 
 ['COL-03','文字と背景のコントラスト','字幕が背景に溶けるなら、まず明るさの差を付ける。','背景が明るい部分を通っても読めるよう、文字の背後に暗い帯を敷くか文字色を切り替える。'],
 ['TIM-01','答えの前にひと呼吸','問いを出したら、答えを出すまで短く待つ。','問いを読める時間を取り、答えを出す前に短い間を作る。間を埋めるためだけの動きは足さない。'],
 ['TIM-02','図解を読ませてから切る','矢印やラベルが出そろった瞬間に画面を消さない。','図が完成してから、要点を一度追える長さで止める。図が複雑なほど保持時間を長くする。'],
 ['TIM-03','要約は速く、結論はゆっくり','いくつかの要点を短く見せ、最後の一言だけ止めて読ませる。','前半は短いカットで情報をまとめる。結論は画を動かさず、読める長さで保持する。'],
 ['DOC-01','図解を一工程ずつ出す','手順の数だけ、見る順番を画で案内する。','説明に合わせて一工程ずつ表示し、前の工程は残す。最後に全体がつながった状態を見せる。'],
 ['DOC-02','比較の基準をそろえる','同じ数字は同じ位置、同じ長さにして比べる。','目盛りの始点と上限、表示位置を揃える。比較する文字や数字を同時に読めるサイズにする。'],
 ['DOC-03','操作箇所へ寄って見せる','小さなボタンを探させず、使う場所だけ寄って示す。','まず操作する画面全体を見せ、次に対象へ寄って枠や矢印を出す。ボタンを隠す装飾は入れない。'],
 ["MAT-01", "マットと金属調", "同じ球に光を動かし、広くぼける光と輪郭が鋭い反射を比べる。", "形と照明を揃えて、反射の広がりや映り込みだけで素材の違いを見せる。"],
 ["MAT-02", "透過と不透明", "背後に同じ模様を置くと、透明かどうかが分かる。", "同じ背景を物体の後ろに置いて、見える部分と隠れる部分で透過の違いを示す。"],
 ["MAT-03", "滑らかな面と細かな凹凸", "同じ形でも、光が動くと表面の細かな起伏が読める。", "色と形を揃え、斜めから同じ光を動かして、表面にできる細かい陰影の差を見せる。"],
 ["WIR-01", "面とワイヤーを切り替える", "形だけでなく、どういう面のつながりかを見せる。", "同じ形・角度でワイヤーを重ね、輪郭と面の線を区別して見せる。"],
 ["WIR-02", "奥側の線も見せる", "手前の線と、面の裏にある線を区別する。", "奥側の線は細く淡くして手前と区別する。必要な箇所だけ透過表示にする。"],
 ["WIR-03", "メッシュの細かさを比べる", "同じ形で、面の数が増えると何が変わるかを示す。", "元形状・画角・サイズを揃える。線を増やしただけなのか、輪郭も滑らかになったのかを区別する。"],
 ["ACT-01", "キャラクターブロッキング（追いかけっこ）", "二人が走るだけでなく、距離が縮まることで追っていると伝わる。", "両者の進路が読める画角にし、追う側が少しずつ距離を詰める。走るポーズを揃え、距離だけで比較する。"],
 ["ACT-02", "接点の固定（手つなぎ）", "二人が歩いても、つないだ手の接点が離れない。", "両手が重なる共通の接点を作り、足の動きとは独立して位置を追従させる。歩行中も隙間や貫通を確認する。"],
 ["ACT-03", "アクティングの間（泣く前）", "いきなり泣く版と、しょんぼりしてから泣く版を比べる。", "眉と頭と肩でしょんぼりを先に見せ、短く止めた後で涙を出す。涙の大きさは強調しすぎない。"],
];
const commonNames={"TR-01": "ビートカット（拍で切り替える）", "TR-03": "ワイプ（画面が横から入る）", "TR-05": "オクルージョン・トランジション（前景で隠して切る）", "TR-07": "プッシュ・トランジション（横押し）", "TR-08": "ディップ・トゥ・ブラック（暗転で章を区切る）", "TR-09": "ズーム・トランジション（アイコンから詳細へ）", "CAM-01": "プッシュイン（寄り）", "CAM-02": "プルバック（引き）", "CAM-03": "アングルチェンジ（正面から斜めへ）", "CAM-04": "パララックス（横移動と視差）", "CAM-05": "トップショット（真上から見る）", "CAM-06": "リードルーム（進行方向に余白）", "TEXT-01": "ポップイン（キーワード着地）", "TEXT-02": "文節ごとの段階表示（字幕）", "TEXT-03": "アンダーライン・アニメーション（下線の強調）", "TEXT-05": "マスクリビール（マスクで字幕を出す）", "TEXT-07": "トラッキング・アニメーション（字間を詰める）", "TEXT-08": "文字の階層化（主見出しと補足）", "TEXT-09": "逐語ハイライト（読み順に強調）", "FX-01": "カウントアップ（数字を確定値で止める）", "FX-02": "スポットライト（周囲を暗くする）", "FX-05": "分解図（積層を広げる）", "MAT-01": "ラフネス・金属度（マットと金属調）", "MAT-02": "透過（透明調と不透明）", "MAT-03": "法線変化（滑らかと凹凸）", "WIR-01": "ワイヤーフレーム・オーバーレイ（面に線を重ねる）", "WIR-02": "X-Ray表示（裏側の線を透かす）", "WIR-03": "ポリゴン密度（網目の細かさ）"};
const nameFor=(id,fallback)=>commonNames[id]||fallback;
const groups={
 TR:{'形と画でつなぐ':['TR-02','TR-03','TR-04','TR-05','TR-07','TR-08','TR-09','TR-10','TR-11','TR-12'],'拍と音でつなぐ':['TR-01','TR-06']},
 CAM:{'距離と動き':['CAM-01','CAM-02','CAM-04'],'角度と構図':['CAM-03','CAM-05','CAM-06']},
 TEXT:{'出し方と動き':['TEXT-01','TEXT-02','TEXT-05','TEXT-07','TEXT-08','TEXT-10','TEXT-11','TEXT-12'],'読ませ方と強調':['TEXT-03','TEXT-04','TEXT-06','TEXT-09']},
 FX:{'要点に注目':['FX-01','FX-02','FX-06','FX-07','FX-08'],'流れと比較':['FX-03','FX-04','FX-05']},
 SND:{'音と画をつなぐ':['SND-01','SND-04'],'音量と効果音':['SND-02','SND-03','SND-05','SND-06','SND-07','SND-08']}
};
const groupFor=Object.fromEntries(Object.values(groups).flatMap(g=>Object.entries(g).flatMap(([name,ids])=>ids.map(id=>[id,name]))));
const el=s=>document.querySelector(s), cards=el('#cards'), filters=el('#filters'), selection=new Set();
let cat='', sub='', activeVideo=null;
try{for(const id of JSON.parse(localStorage.getItem('motion-picks-v1')||'[]'))if(rows.some(r=>r[0]===id))selection.add(id)}catch{}
function sync(){
 const picks=rows.filter(r=>selection.has(r[0]));
 for(const b of cards.querySelectorAll('[data-pick]')){const on=selection.has(b.dataset.pick);b.setAttribute('aria-pressed',on);b.textContent=on?'✓ 選択中':'＋ プロンプトに追加';b.closest('.card').classList.toggle('chosen',on)}
 el('#pickcount').textContent=picks.length+'件選択';el('#picknames').textContent=picks.map(r=>nameFor(r[0],r[1])).join('、')||'使いたい演出をカードで選択';
 el('#open').disabled=!picks.length;
 try{localStorage.setItem('motion-picks-v1',JSON.stringify([...selection]))}catch{}
 for(const box of el('#picked').querySelectorAll('input[type="checkbox"]'))box.checked=selection.has(box.value);
 el('#output').value=picks.length?['以下の演出を、動画の内容に合わせて適切に含めてください。',...picks.map(r=>'・'+nameFor(r[0],r[1])+'：'+r[3])].join('\n'):'';
 el('#copy').disabled=!picks.length;
 el('#clear').disabled=!picks.length;
 el('#msg').textContent=picks.length?'':'演出を1つ以上選んでください';
}
function openChecklist(){
 const list=el('#picked');list.replaceChildren();
 for(const [id,name] of rows){
  if(!selection.has(id))continue;
  const label=document.createElement('label'),box=document.createElement('input'),span=document.createElement('span');
  label.className='pickline';box.type='checkbox';box.value=id;box.checked=true;span.textContent=nameFor(id,name);
  box.addEventListener('change',()=>{if(box.checked)selection.add(id);else selection.delete(id);sync()});
  label.append(box,span);list.append(label);
 }
 sync();el('#sheet').showModal();list.querySelector('input')?.focus();
}
function update(animate=true){
 const items=[...cards.children], before=new Map(items.filter(x=>!x.hidden).map(x=>[x,x.getBoundingClientRect()]));
 const q=el('#query').value.trim().toLowerCase();
 let count=0;
 for(const x of items){const show=(!cat||x.dataset.cat===cat)&&(!sub||x.dataset.group===sub)&&(!q||x.dataset.search.includes(q));if(!show&&activeVideo===x.querySelector('video'))activeVideo.pause();x.hidden=!show;if(show)count++}
 el('#empty').hidden=!!count;el('#count').textContent=count+'件の見本';
 for(const b of filters.children)b.setAttribute('aria-pressed',b.dataset.cat===cat);
 for(const b of el('#subfilters').children)b.setAttribute('aria-pressed',b.dataset.group===sub);
 if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 for(const x of items.filter(x=>!x.hidden)){
  x.getAnimations().forEach(a=>a.cancel());const b=before.get(x),a=x.getBoundingClientRect();const dx=b?b.left-a.left:0,dy=b?b.top-a.top:8;
  x.animate([{transform:'translate('+dx+'px,'+dy+'px)',opacity:b?1:.25},{transform:'translate(0,0)',opacity:1}],{duration:240,easing:'cubic-bezier(.2,.75,.3,1)'});
 }
}
function renderSubfilters(){
 const nav=el('#subfilters');nav.replaceChildren();
 const count=rows.filter(x=>x[0].startsWith(cat+'-')).length, pairs=Object.entries(groups[cat]||{});
 nav.hidden=count<6||pairs.length<2;
 if(nav.hidden)return;
 nav.style.setProperty('--accent',cats[cat][1]);
 for(const [name,ids] of [['',null],...pairs]){
  const b=document.createElement('button');b.type='button';b.dataset.group=name;b.textContent=name?name+' '+ids.length:'このカテゴリすべて '+count;b.onclick=()=>{sub=name;update()};nav.append(b);
 }
}
for(const c of ['',...Object.keys(cats)]){const b=document.createElement('button');b.type='button';b.dataset.cat=c;b.textContent=cats[c]?.[0]||'すべて';if(c)b.style.setProperty('--accent',cats[c][1]);b.onclick=()=>{cat=c;sub='';renderSubfilters();update()};filters.append(b)}
const observePoster='IntersectionObserver' in window?new IntersectionObserver((entries,observer)=>{for(const entry of entries){if(!entry.isIntersecting)continue;const v=entry.target;v.poster=v.dataset.poster;observer.unobserve(v)}},{rootMargin:'420px 0px'}):null;
for(const [id,name,summary,how] of rows){
 const c=id.split('-')[0], x=document.createElement('article');x.className='card';x.dataset.cat=c;x.dataset.group=groupFor[id]||'';x.dataset.search=[id,name,nameFor(id,name),summary,how,cats[c][0],x.dataset.group].join(' ').toLowerCase();x.style.setProperty('--accent',cats[c][1]);
 const title=nameFor(id,name);
 x.innerHTML='<div class="cardhead"><div class="tagrow"><span class="pill">'+cats[c][0]+'</span><span>'+id+'</span>'+(audible.has(id)?'<span aria-label="音声あり">音あり</span>':'')+'</div><h2>'+title+'</h2></div><video class="preview" controls playsinline preload="none" aria-label="'+title+'の見本"></video><div class="body"><p>'+summary+'</p><details><summary>使い方とタイミング</summary>'+how+'</details><button type="button" data-pick="'+id+'"></button></div>';
 const v=x.querySelector('video');v.src='./'+id+'.mp4';v.dataset.poster='./'+id+'.jpg';if(!observePoster)v.poster=v.dataset.poster;
 v.addEventListener('play',()=>{if(activeVideo&&activeVideo!==v)activeVideo.pause();activeVideo=v});
 x.querySelector('button').onclick=()=>{if(selection.has(id))selection.delete(id);else selection.add(id);sync()};
 cards.append(x);observePoster?.observe(v);
}
el('#query').addEventListener('input',()=>update());
el('#open').onclick=openChecklist;
el('#clear').onclick=()=>{selection.clear();sync();el('#picked input')?.focus()};
el('#copy').onclick=async()=>{const o=el('#output');try{await navigator.clipboard.writeText(o.value);el('#msg').textContent='コピーしました'}catch{o.focus();o.select();if(document.execCommand('copy'))el('#msg').textContent='コピーしました';else el('#msg').textContent='選択した文をコピーしてください'}};
sync();renderSubfilters();update(false);

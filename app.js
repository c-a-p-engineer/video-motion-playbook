'use strict';
const cats={TR:['切り替え','#e8b0b8'],CAM:['画角・カメラ','#97d8ee'],TEXT:['文字演出','#f4cc87'],FX:['視覚効果','#a6edc7'],SND:['音ハメ・音','#d1baf8'],PIC:['人物の動き','#b8dd9b']};
const rows=[
 ['TR-01','ビートカット','一拍で場面を切り替える。話題や結論が変わる場面に。','基準拍F0で即カット。音を使うなら打音の先頭もF0。説明の途中を切らない。'],
 ['TR-02','マッチカット','似た形を重ねて、別の場面へ自然につなぐ。','前後の中心と大きさを合わせ、F0で切り替え。同じ形にする意味が伝わる組に。'],
 ['TR-03','ワイプ','次の画面が横から入る。時系列や工程の移動に。','切替は約10フレーム。移動方向を揃え、字幕や警告は覆い続けない。'],
 ['CAM-01','寄り','大事な一か所へ視線を集める。','要点の直前から対象へゆっくり寄り、着地後は保持。文字や人物を端で切らない。'],
 ['CAM-02','引き','細部から全体へ。どこを見ていたかを明かす。','細部から約18フレームで引いて、周囲との関係を見せる。文字が読めないほど縮めない。'],
 ['CAM-03','正面から斜めへ','角度を変えて、正面では見えない奥行きを見せる。','視点を正面から斜めへ移し、対象の中心は大きく動かさない。図解の主要文字は正面固定。'],
 ['TEXT-01','キーワード着地','決めの単語だけを大きく出す。','強調語の発話アクセントに合わせて出現。着地後は等倍で止め、残りの文字は動かさない。'],
 ['TEXT-02','文節リズム','読める長さに区切って、発話に沿って出す。','文節の始まりに合わせて順番に表示。意味の切れ目で分け、最後は全文が読める長さで保持。'],
 ['TEXT-03','強調マーカー','視線を、いま読む語に導く。','F0から約8フレームで下線を伸ばす。マーカー色はその要点専用とし、段落全体は塗らない。'],
 ['FX-01','数字スナップ','カウントしてから、決めの数字で止まる。','確定値はF0で止め、短い拡大のあと保持。概数・範囲は確定値のように演出しない。'],
 ['FX-02','スポット強調','周りを少し暗くして、見る場所を一つに。','要点の周囲だけを短く減光し、対象と字幕の読める明るさを確保。全画面フラッシュを避ける。'],
 ['FX-03','矢印で追う','ものやデータが、どこからどこに移るかを示す。','説明に合わせ起点から矢印を伸ばし、着地後にラベルを表示。矢印が読める前に切らない。'],
 ['SND-01','音ハメ','同じ音でも、画と一致すると動きが締まる。','F0に要点が止まるフレームと打音の先頭を揃える。SEが前後にずれないか再生で確認。'],
 ['SND-02','効果音（SE）','何が起きたかを、音でも伝える。','移動は軽いスウィッシュ、確定は短い打音。全字幕や全操作に同じ音を鳴らさない。'],
 ['SND-03','BGMの音抜き','直前だけ音を引いて、見せ場を際立たせる。','発話を邪魔しない音量を保ち、要点前で短く曲を抜く。着地直後から自然に戻す。'],
 ['PIC-01','指さしで視線誘導','人物はピクトグラムだけ。指し示してから要点が光る。','指さしを先に始め、手が止まった時に要点を強調。手と文字を重ねない。'],
 ['PIC-02','全身から上半身へ','人物の形はそのまま。どこを見せるかだけ変える。','動きを読ませたい瞬間だけ上半身に寄る。手の先と頭をフレーム内に残す。']
];
const el=s=>document.querySelector(s), cards=el('#cards'), filters=el('#filters'), selection=new Set();
let cat='', activeVideo=null;
try{for(const id of JSON.parse(localStorage.getItem('motion-picks-v1')||'[]'))if(rows.some(r=>r[0]===id))selection.add(id)}catch{}
function sync(){
 const picks=rows.filter(r=>selection.has(r[0]));
 for(const b of cards.querySelectorAll('[data-pick]')){const on=selection.has(b.dataset.pick);b.setAttribute('aria-pressed',on);b.textContent=on?'✓ 選択中':'＋ プロンプトに追加';b.closest('.card').classList.toggle('chosen',on)}
 el('#pickcount').textContent=picks.length+'件選択';el('#picknames').textContent=picks.map(r=>r[1]).join('、')||'使いたい演出をカードで選択';
 el('#open').disabled=!picks.length;
 try{localStorage.setItem('motion-picks-v1',JSON.stringify([...selection]))}catch{}
 const subject=el('#subject').value.trim()||'［ここにテーマを入れる］';
 el('#output').value=picks.length?[
  '動画のテーマ：'+subject,
  'まず一番大事な場面を約6秒だけ試作する。見本帳の次の演出を使う。',
  ...picks.map(r=>'・'+r[0]+' '+r[1]+'：'+r[3]),
  '',
  '30fps。F0は見せたい内容の着地フレーム。演出がかぶる場合は別カットへ分け、字幕とナレーションを優先。',
  '演出なし／ありの2版を同じ画角と長さで出力する。使った演出と、そのフレーム位置を添える。'
 ].join('\n'):'';
}
function update(animate=true){
 const items=[...cards.children], before=new Map(items.filter(x=>!x.hidden).map(x=>[x,x.getBoundingClientRect()]));
 const q=el('#query').value.trim().toLowerCase();
 let count=0;
 for(const x of items){const show=(!cat||x.dataset.cat===cat)&&(!q||x.dataset.search.includes(q));if(!show&&activeVideo===x.querySelector('video'))activeVideo.pause();x.hidden=!show;if(show)count++}
 el('#empty').hidden=!!count;el('#count').textContent=count+'件の見本';
 for(const b of filters.children)b.setAttribute('aria-pressed',b.dataset.cat===cat);
 if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 for(const x of items.filter(x=>!x.hidden)){
  x.getAnimations().forEach(a=>a.cancel());const b=before.get(x),a=x.getBoundingClientRect();const dx=b?b.left-a.left:0,dy=b?b.top-a.top:8;
  x.animate([{transform:'translate('+dx+'px,'+dy+'px)',opacity:b?1:.25},{transform:'translate(0,0)',opacity:1}],{duration:240,easing:'cubic-bezier(.2,.75,.3,1)'});
 }
}
for(const c of ['',...Object.keys(cats)]){const b=document.createElement('button');b.type='button';b.dataset.cat=c;b.textContent=cats[c]?.[0]||'すべて';if(c)b.style.setProperty('--accent',cats[c][1]);b.onclick=()=>{cat=c;update()};filters.append(b)}
for(const [id,name,summary,how] of rows){
 const c=id.split('-')[0], x=document.createElement('article');x.className='card';x.dataset.cat=c;x.dataset.search=[id,name,summary,how,cats[c][0]].join(' ').toLowerCase();x.style.setProperty('--accent',cats[c][1]);
 x.innerHTML='<video class="preview" controls playsinline preload="none" aria-label="'+name+'の見本"></video><div class="body"><div class="tagrow"><span class="pill">'+cats[c][0]+'</span><span>'+id+'</span></div><h2>'+name+'</h2><p>'+summary+'</p><details><summary>使い方とタイミング</summary>'+how+'</details><button type="button" data-pick="'+id+'"></button></div>';
 const v=x.querySelector('video');v.src='./'+id+'.mp4';v.poster='./'+id+'.jpg';
 v.addEventListener('play',()=>{if(activeVideo&&activeVideo!==v)activeVideo.pause();activeVideo=v});
 x.querySelector('button').onclick=()=>{if(selection.has(id))selection.delete(id);else selection.add(id);sync()};
 cards.append(x);
}
el('#query').addEventListener('input',()=>update());
el('#open').onclick=()=>{el('#msg').textContent='';el('#sheet').showModal();el('#subject').focus()};
el('#subject').oninput=sync;
el('#clear').onclick=()=>{selection.clear();sync();el('#sheet').close()};
el('#copy').onclick=async()=>{const o=el('#output');try{await navigator.clipboard.writeText(o.value);el('#msg').textContent='コピーしました'}catch{o.focus();o.select();if(document.execCommand('copy'))el('#msg').textContent='コピーしました';else el('#msg').textContent='選択した文をコピーしてください'}};
sync();update(false);

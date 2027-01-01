/* 見本モード（?demo=1 を付けて開いたときだけ読み込む）
   ・協賛企業、写真、応援メッセージを架空のものに差し替えて表示する
   ・本番のデータは読むだけ。保存・投稿・削除・ログイン・いいねの記録はすべて止める */
(function(){
  const P=new URLSearchParams(location.search), num=(k,d,m)=>{ const v=parseInt(P.get(k),10); return isNaN(v)?d:Math.max(0,Math.min(m,v)); }, N=num('n',3,8), M=num('c',30,30);
  const U=f=>new URL('demo/'+f+'.svg',location.origin+location.pathname).href;
  const day=i=>new Date(Date.UTC(2026,11,1+i,3,0)).toISOString();
  const SEI='青空 朝凪 海風 大空 風丘 春風 夏雲 秋空 冬木 星野原 月見里 花園 虹川 若葉 山彦 波多野原 白浜 松風 緑川 桜庭 光本 雪野 空本 陽向 島風 磯部野 小麦 野々花 遠山路 水鳥 夕凪 森野 竹風 千鳥 八重 向日 里山 青葉 汐見 帆高'.split(' ');
  const S=[
    ['みほん建設 株式会社','代表取締役 見本 太郎','未来のスター選手たちを、地元からずっと応援しています！','l1','f1'],
    ['みほん食堂','店長 見本 花子','試合のあとは、おなかいっぱい食べにおいで！','l2','f2'],
    ['みほん歯科クリニック','','全力でかみしめて、全力でフルスイング！','l3',''],
    ['みほん自動車','整備長 見本 次郎','ケガなく、元気に、最後の一球まで。','l4','f3'],
    ['みほん薬局','','暑い日も寒い日も、みんなの元気を支えます。','l5',''],
    ['みほん不動産','営業 見本 さくら','50周年おめでとうございます。次の50年も一緒に！','l6','f4'],
    ['みほんスポーツ','','いい道具で、いい仲間と、いい野球を。','l7',''],
    ['みほんベーカリー','','焼きたてパンのように、ふっくら大きく育て！','l8','']];
  const CO=['美容室','工務店','整骨院','電機','酒店','設備','生花店','写真館','印刷','塗装','時計店','書店','鮮魚','青果','精肉店','茶舗','石油','運送','造園','米店','保険事務所','税理士事務所','クリーニング','自転車商会','眼科医院','幼稚園','釣具店','豆腐店','製菓','ガス'];
  const co=CO.slice(0,M).map((n,i)=>({id:'demo_c'+i,name:'みほん'+n,contact:'',note:['がんばれ、東岐波クラブ！','みんなの全力プレーを応援しています。','50周年おめでとうございます！'][i%3],logo_url:i<20?U('c'+(i+1)):null,photo_url:null,link_url:null,type:'sponsor',amount:10000,created_at:day(i%20)})).sort((a,b)=>(parseInt(a.id.slice(6),10)*7%30)-(parseInt(b.id.slice(6),10)*7%30));
  const su=['みほん商店','みほん農園','みほん畳店','みほん理容','みほん文具','みほん金物店','みほん製麺','みほん珈琲','みほん水道','みほん表具店'].map((n,i)=>({id:'demo_u'+i,name:n,contact:'',note:['地元の子どもたちの元気な声が、いちばんの楽しみです。','よく食べて、よく走ろう！','50周年おめでとうございます。','勝っても負けても、いい笑顔で！','ノートも得点表も、応援しています。'][i%5],logo_url:null,photo_url:null,link_url:null,type:'sponsor',amount:5000,created_at:day(i)}));
  const donors=S.slice(0,N).map((s,i)=>({id:'demo_s'+i,name:s[0],contact:s[1],note:s[2],logo_url:U(s[3]),photo_url:s[4]?U(s[4]):null,link_url:null,type:'sponsor',amount:50000,created_at:day(i)})).concat(co,su)
    .concat(SEI.slice(0,18).map((n,i)=>({id:'demo_f'+i,name:n+' 家',note:['がんばれ東岐波クラブ！','50周年おめでとう！','いつも元気をもらっています。','思いきり楽しんで！','',''][i%6],type:'donor',amount:50000,created_at:day(i)})),
      Array.from({length:40},(_,i)=>({id:'demo_d'+i,name:i===0?'OB一同':i%7===3?'匿名':SEI[(i*3+5)%SEI.length]+' '+'一郎 三奈 健 洋子 誠 和子 修 恵 隆 明美 学 直子'.split(' ')[i%12]+(i%3===1?'（OB）':''),note:['後輩たちへ。野球を楽しめ！','50周年おめでとうございます。','','わたしも昔、この背番号を付けていました。','ケガなく、最後まで！',''][i%6],type:'donor',amount:[3000,5000,10000,3000][i%4],created_at:day(i%25)})));
  const T='東岐波クラブC', A='東岐波クラブA', ALL='（チーム全体）';
  const photos=[['fiftieth','夕焼けのグラウンド',T,'p1',18],['cute','最高の一球',A,'p2',22],['team','ハイタッチ！',T,'p3',31],['hard','相棒のグローブ',A,'p4',15],['smile','はじめての背番号10',T,'p7',27],['cheer','みんなでバンザイ',A,'p11',19],
    ['hard','6回裏の逆転',A,'p5',48],['fiftieth','優勝カップ',T,'p6',41],['cute','雨上がりの虹',T,'p10',36],['smile','お弁当の時間',T,'p8',12],['team','兄弟でキャッチボール',A,'p9',9]]
    .map((p,i)=>({id:'demo_p'+i,seq_no:i+1,cat:p[0],title:p[1],author:'見本 保護者',team:p[2],player:ALL,status:'approved',image_url:U(p[3]),thumb_url:U(p[3]),likes:p[4],created_at:day(i)}));
  const best={}; photos.slice(0,6).forEach(p=>{best[p.cat]=p.id;});
  const messages=[[T,ALL,'最後まであきらめない姿に、いつも元気をもらっています！','C級の保護者'],[A,ALL,'6年間の集大成。思いきり楽しんで！','A級の保護者'],[T,ALL,'大きな声、全力疾走。それだけで100点満点！','コーチ'],[A,ALL,'かっこいい先輩たちみたいになりたいです','2年生'],[T,ALL,'50周年おめでとう！グラウンドに会いに行くよ','OBより'],[A,ALL,'エラーしても下を向くな。次の一球！','OB一同'],[T,ALL,'毎週の早起き、がんばったね。見ているよ','おばあちゃん'],[A,ALL,'仲間を信じて、フルスイング！','応援団'],[T,ALL,'朝ごはんたくさん食べて、いってらっしゃい！','お母さん'],[A,ALL,'声を出したチームが勝つ！','お父さん']]
    .map((m,i)=>({id:'demo_m'+i,seq_no:i+1,team:m[0],name:m[1],msg:m[2],from_label:m[3],status:'approved',player_id:null,created_at:day(i)}));
  // スピードコンテスト：学年が上がるほど速くなる架空の記録
  let sd=7; const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647, pick=a=>a[Math.floor(rnd()*a.length)], speed=[];
  /* 試合速報：A級20チーム（4チーム×5ブロックのトーナメント）、C級10チーム（5チーム×2のパートリンク）。
     9:30からの経過分 now を進めると、その時点の途中経過になる */
  const AT=['東岐波クラブA','あかつきクラブ','いなほ少年団','うみかぜ野球クラブ','えがおクラブ','おおぞら少年団','かがやき野球クラブ','きぼうクラブ','くろしお少年団','こだま野球クラブ','さざなみクラブ','しらかば少年団','すばる野球クラブ','せせらぎクラブ','たいよう少年団','つばさ野球クラブ','ときわクラブ','なぎさ少年団','にじいろ野球クラブ','はやてクラブ'];
  const CT=['東岐波クラブC','ひかり少年団','ふたばクラブ','ほしぞら少年団','まつかぜクラブ','みはらし少年団','むさしクラブ','やまびこ少年団','ゆうやけクラブ','わかば少年団'];
  /* ===== 本番くらいの量の見本：30チーム・選手約430人・応援500件・写真300枚・スピード200件 =====
     選手の絵、集合写真、投稿写真は、ここで部品を組み合わせて描く（画像ファイルは増やさない） */
  const NAMES='はると ひなた そうた さくら ゆうと あおい れん ひまり みなと つむぎ だいち りん かいと こはる いつき すみれ けんた ほのか しょうま めい たける かえで そら ゆい こうき ひかり あさひ なお りく いろは まさと すず はやて みお つばさ ことね だいき みらい ゆうま あかり じん ふうか しんや ちなつ こたろう わかな たくみ のぞみ'.split(' ');
  const DREAM='プロ野球選手 メジャーリーガー 消防士 パティシエ 学校の先生 お医者さん 大工さん ユーチューバー 電車の運転士 獣医さん 警察官 甲子園に出る ゲームを作る人 パイロット 野球のコーチ 看護師さん'.split(' ');
  const POS=['投手','捕手','一塁手','二塁手','三塁手','遊撃手','左翼手','中堅手','右翼手'], SKIN=['#f0c096','#e2a878','#f6d0ac','#d99a68'], HAIR=['#2a1c14','#3b2618','#171310'];
  const svg=(w,h,b)=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+b+'</svg>');
  // チームカラー：[ぼうし・文字, ユニフォーム, そで]
  const COL=['#c4166c,#ffffff','#16264a,#ff8ac0','#b3261e,#ffffff','#12664f,#ffffff','#e07a00,#fff7e8','#4b2a8c,#ffffff','#0b7fab,#ffffff','#16264a,#ffd23f','#7a1f2b,#f3e9dc','#2f7d33,#ffffff','#111827,#ffffff','#0f4c81,#bfe3ff','#8a4b08,#ffe9c7','#c2185b,#ffe3ef','#00695c,#d9f5ef','#283593,#ffffff','#bf360c,#ffffff','#33691e,#f1f8d8','#004d7a,#ffffff','#6a1b9a,#f3e5f5','#37474f,#ffffff','#ad1457,#ffffff','#1565c0,#fff59d','#5d4037,#ffffff','#00796b,#ffffff','#d32f2f,#ffffff','#303f9f,#e3f2fd','#ef6c00,#ffffff','#2e7d32,#fffde7','#0d47a1,#ffffff'].map(x=>x.split(','));
  // 選手ひとり。arm=[左手x,左手y,右手x,右手y]
  function man(x,y,k,c,o){
    const a=o.arm||[-45,74,45,74], sk=o.sk||SKIN[0], [cap,top]=c, bat=o.bat?`<path d="M${a[2]} ${a[3]}L${a[2]+o.bat[0]} ${a[3]+o.bat[1]}" stroke="#d9a860" stroke-width="13" stroke-linecap="round"/>`:'';
    const L=o.run?[-46,146,40,140]:[-22,150,22,150];
    return `<g transform="translate(${x} ${y}) scale(${o.flip?-k:k} ${k})">${o.long?`<path d="M-34 -52Q-46 -10 -30 -2L30 -2Q46 -10 34 -52Z" fill="${o.hr||HAIR[0]}"/>`:''}<path d="M-16 84L${L[0]} ${L[1]}M16 84L${L[2]} ${L[3]}" stroke="${o.mud?'#c9ab86':'#eef1f7'}" stroke-width="26"/><path d="M${L[0]*.93} ${L[1]-20}L${L[0]} ${L[1]+2}M${L[2]*.93} ${L[3]-20}L${L[2]} ${L[3]+2}" stroke="${cap}" stroke-width="24"/>${bat}`
      +`<path d="M-37 -4Q0 -20 37 -4L32 92H-32Z" fill="${top}"/><path d="M-33 8L${a[0]} ${a[1]}M33 8L${a[2]} ${a[3]}" stroke="${top}" stroke-width="20" stroke-linecap="round"/><path d="M-33 8L${a[0]} ${a[1]}M33 8L${a[2]} ${a[3]}" stroke="#16264a" stroke-opacity=".1" stroke-width="20" stroke-linecap="round"/><circle cx="${a[0]}" cy="${a[1]}" r="10.500" fill="${sk}"/><circle cx="${a[2]}" cy="${a[3]}" r="10.500" fill="${sk}"/>${o.glove?`<circle cx="${a[0]-6}" cy="${a[1]-8}" r="20" fill="#8a4316"/>`:''}${o.ball?`<circle cx="${a[2]+4}" cy="${a[3]-14}" r="10" fill="#fff" stroke="#d61f2b" stroke-width="2" stroke-dasharray="3 3"/>`:''}`
      +`<path d="M-32 84H32V94H-32Z" fill="${cap}"/>${o.n?`<text${o.flip?' transform="scale(-1 1)"':''} y="54" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="33" fill="${cap}">${o.n}</text>`:''}${o.mud?'<path d="M-24 66q14 -12 26 2t24 -4v20h-50Z" fill="#a9794a" opacity=".65"/>':''}`
      +`<circle cy="-48" r="33" fill="${sk}"/><path d="M-33 -50q-1 14 5 22l4 -24ZM33 -50q1 14 -5 22l-4 -24Z" fill="${o.hr||HAIR[0]}"/><path d="M-35 -54Q-34 -90 0 -90T35 -54Z" fill="${cap}"/><path d="M-30 -56Q0 -70 48 -52Q30 -46 -30 -52Z" fill="${cap}"/><path d="M-30 -56Q0 -70 48 -52" stroke="#000" stroke-opacity=".18" stroke-width="3" fill="none"/>${o.eye===1?'<path d="M-17 -40q6 -7 12 0M7 -40q6 -7 12 0" stroke="#111" stroke-width="3.500" fill="none"/>':'<circle cx="-11" cy="-42" r="3.700"/><circle cx="13" cy="-42" r="3.700"/>'}${o.mouth===1?'<path d="M-12 -32H14Q12 -18 1 -18T-12 -32Z" fill="#8a2f22"/>':'<path d="M-12 -31Q1 -20 14 -31" stroke="#8a2f22" stroke-width="3.500" fill="none"/>'}<circle cx="-20" cy="-34" r="5" fill="#f07a6a" opacity=".35"/><circle cx="22" cy="-34" r="5" fill="#f07a6a" opacity=".35"/></g>`;
  }
  const look=(h,o)=>({sk:SKIN[h%4],hr:HAIR[h%3],long:h%5<2,eye:h%4===3?1:0,mouth:h%3===0?1:0,...o});
  const cloud=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 0a22 22 0 0 1 4 -43a32 32 0 0 1 60 -8a26 26 0 0 1 38 22a15 15 0 0 1 -4 29Z" fill="#fff" opacity=".9"/>`;
  // 背景：0昼 1夕 2曇 3夜
  function bg(w,h,t,v){
    const c=[['#2f86d6','#c8ebff'],['#3b2a6b','#ffb56b'],['#8fa6bb','#e6edf2'],['#060d24','#28407e']][t], y=h*.62;
    return `<defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><linearGradient id="g" x2="0" y2="1"><stop stop-color="${['#6cbf4b','#7a7a3a','#7fae62','#285f34'][t]}"/><stop offset="1" stop-color="${['#2f7d33','#40502a','#467a3a','#143d22'][t]}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#s)"/>`
      +(t===1?`<circle cx="${w*(.25+v%5*.12)}" cy="${y-30}" r="70" fill="#ffe9b8"/>`:t===3?`<path d="M40 30L-60 ${h}H190ZM${w-40} 30L${w-190} ${h}H${w+60}Z" fill="#fff" opacity=".13"/><path d="M10 14h80v34h-80ZM${w-90} 14h80v34h-80Z" fill="#fff"/>`:cloud(30+v%7*22,100+v%3*22,.9)+cloud(w-190+v%4*14,150-v%5*13,.7))
      +`<path d="M0 ${y}Q${w/2} ${y-(v%4)*14-8} ${w} ${y}V${h}H0Z" fill="url(#g)"/>`+(v%3===0?`<path d="M0 ${y-6}H${w}V${y+4}H0Z" fill="#fff" opacity=".55"/>`:v%3===1?`<path d="M${w/2-60} ${y+20}L${w/2+60} ${y+20}L${w*.9} ${h}H${w*.1}Z" fill="#c98d55"/>`:'');
  }
  // 選手の顔写真：胸から上を大きく
  const face=(c,p,h)=>svg(300,300,bg(300,300,[0,0,2,0,1][h%5],h)+man(150,196,1.32,c,look(h,{n:p.num,arm:h%6===1?[-60,-46,45,74]:h%6===4?[-62,40,62,40]:h%6===5?[-45,74,58,-52]:undefined,glove:h%6===4?1:0,ball:h%6===5?1:0})));
  const group=(c,h,n)=>{ let b=bg(900,560,[0,0,2,1][h%4],h); const m=n.length, a=Math.ceil(m/2); n.forEach((p,i)=>{ const f=i<a, k=f?a:m-a, j=f?i:i-a; b+=man(450+(j-(k-1)/2)*Math.min(112,820/k),f?236:380,f?.9:1,c,look(h*7+i*11+(i>>1),{n:p.num,arm:i%5===2?[-56,-60,45,74]:undefined})); }); return svg(900,560,b); };
  // 投稿写真：場面ごとの描き方と題名
  const SC={
    bat:(c,h,n)=>man(270,330,1.35,c,look(h,{n,run:1,arm:[20,20,48,14],bat:[74,-92]}))+`<circle cx="${470+h%50}" cy="${130+h%90}" r="22" fill="#fff" stroke="#d61f2b" stroke-width="4" stroke-dasharray="7 6"/><path d="M${430+h%40} ${190+h%60}L370 270" stroke="#fff" stroke-width="6" stroke-dasharray="16 14" opacity=".8"/>`,
    pitch:(c,h,n)=>`<ellipse cx="300" cy="560" rx="220" ry="46" fill="#b97a45"/>`+man(300,340,1.35,c,look(h,{n,run:1,glove:1,ball:1,arm:[-64,18,52,-66],flip:h%2})),
    fly:(c,h,n)=>man(290,370,1.25,c,look(h,{n,glove:1,arm:[-34,-96,40,-70],mouth:1}))+`<circle cx="${230+h%60}" cy="${90+h%50}" r="20" fill="#fff" stroke="#d61f2b" stroke-width="4" stroke-dasharray="6 6"/>`,
    run:(c,h,n)=>man(270,350,1.3,c,look(h,{n,run:1,arm:[-56,30,50,-2],flip:h%2}))+'<path d="M80 566q40 -34 76 -6q44 -30 80 4" fill="#d9b48a" opacity=".9"/><path d="M430 560l40 -14 44 14 -42 16Z" fill="#fff"/>',
    five:(c,h,n)=>man(205,350,1.25,c,look(h,{n,arm:[-45,74,72,-30],mouth:1}))+man(395,350,1.25,c,look(h+3,{n:n%18+1,arm:[-72,-30,45,74],mouth:1}))+'<path d="M300 236v-34M268 248l-22 -24M332 248l22 -24" stroke="#ffe14d" stroke-width="9" stroke-linecap="round"/>',
    team:(c,h,n)=>Array.from({length:3+h%4},(_,i)=>{ const m=3+h%4, k=m>4?.8:1; return man(300+(i-(m-1)/2)*Math.min(175,520/m),370,k*1.02,c,look(h+i*3,{n:(n+i*3)%20+1,arm:h%2?[-52,-60,52,-60]:[-62,34,62,34]})); }).join(''),
    mud:(c,h,n)=>man(300,330,1.4,c,look(h,{n,mud:1,mouth:h%2,arm:h%3?[-45,74,54,-54]:undefined}))+'<path d="M0 556q90 -30 170 0t200 -6t230 8V600H0Z" fill="#a9794a"/>',
    smile:(c,h,n)=>man(300,400,2.1,c,look(h,{n,mouth:1,eye:h%2,arm:h%2?[-66,-40,45,74]:[-45,74,66,-40]})),
    two:(c,h,n)=>man(190,410,1.65,c,look(h,{n,mouth:1}))+man(415,410,1.65,c,look(h+2,{n:n%17+2,mouth:1,eye:1})),
    rice:(c,h,n)=>man(300,380,1.75,c,look(h,{n,eye:1,mouth:1,arm:[-34,6,34,6]}))+'<path d="M300 372l56 84q6 14 -10 14h-92q-16 0 -10 -14Z" fill="#fff" stroke="#e3e7f0" stroke-width="4"/><path d="M278 436h44v34h-44Z" fill="#182420"/>',
    cheer:(c,h,n)=>`<path d="M0 372H600V600H0Z" fill="#4a5a7c"/>`+Array.from({length:7},(_,i)=>man(48+i*84,400+(i%2)*34,.72,i%3?c:['#16264a','#fff'],look(h+i*7,{arm:(i+h)%3?[-48,-66,48,-66]:[-44,70,56,-40],mouth:1}))).join('')+`<path d="M60 516H540V588H60Z" fill="#fff" stroke="${c[0]}" stroke-width="8"/><text x="300" y="568" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="42" fill="${c[0]}">${['全力プレー','ファイト！','めざせ優勝','一球入魂','走れ！打て！'][h%5]}</text>`,
    cake:(c,h)=>`<rect width="600" height="600" fill="${['#ffe3ef','#fff2c9','#dff1ff'][h%3]}"/><path d="M120 330H480V500H120Z" fill="#fff"/><path d="M120 330H480V372q-30 34 -60 0t-60 0t-60 0t-60 0t-60 0t-60 0Z" fill="${c[0]}"/><ellipse cx="300" cy="502" rx="220" ry="26" fill="#cfd6e4"/><text x="300" y="470" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="72" fill="${c[0]}">50</text><path d="M220 330V262M300 330V250M380 330V262" stroke="#ffd23f" stroke-width="16"/><path d="M220 250q-14 -20 0 -40q14 20 0 40M300 238q-14 -20 0 -40q14 20 0 40M380 250q-14 -20 0 -40q14 20 0 40" fill="#ff7a2f"/>`,
    flag:(c,h,n)=>`<path d="M430 130V560" stroke="#8a5a2b" stroke-width="14"/><path d="M430 140Q340 100 250 150T110 150V310Q190 350 270 306T430 300Z" fill="${c[0]}"/><text x="268" y="256" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="84" fill="#fff">50</text>`+man(430,420,1,c,look(h,{n,arm:[-10,20,10,34],mouth:1}))+man(190,430,.95,c,look(h+4,{n:n%15+3,arm:[-50,-62,50,-62],mouth:1}))
  };
  const KIND={fiftieth:[['flag','50周年の旗といっしょに'],['cake','50歳のお祝いケーキ'],['team','50周年の記念に'],['flag','次の50年へ'],['team','地域のみなさん、ありがとう']],cute:[['bat','会心の当たり'],['pitch','エースの一球'],['fly','ナイスキャッチ！'],['bat','フルスイング'],['pitch','渾身のストレート'],['run','ホームへ一直線']],team:[['five','ハイタッチ！'],['team','試合前の円陣のあとで'],['two','名コンビ'],['team','みんなで一枚'],['five','ナイスバッティング！']],hard:[['mud','どろんこは努力のしるし'],['run','全力疾走'],['fly','最後まで追いかけた'],['mud','すべり込みセーフ！'],['pitch','投げ込み100球']],smile:[['smile','いい顔！'],['rice','おにぎり最高'],['two','仲よし二人組'],['smile','初ヒットのあとの笑顔'],['rice','お昼休み']],cheer:[['cheer','声をからして応援'],['cheer','応援席も全力'],['cheer','お父さんお母さん応援団']]};
  // 名簿：東岐波クラブCは本番の名簿をそのまま使い、ほかは架空の選手
  const ALLT=[AT[0],CT[0]].concat(AT.slice(1),CT.slice(1)); let pc=0;
  const roster=(name,ti)=>{ const cc=CT.includes(name), n=name===AT[0]?15:12+(ti*5)%6, c=COL[ti%COL.length];
    const l=Array.from({length:n},(_,i)=>{ const k=pc++, num=i===0?10:i<10?i:i+1, p={id:'demo_t'+ti+'_'+i,num:String(num),name:SEI[(k*7+ti)%SEI.length]+' '+NAMES[(k*11+Math.floor(k/48)*5)%NAMES.length],grade:(cc?[4,4,3,3,2,1]:[6,5,6,5,4,5,4])[i%(cc?6:7)]+'年',pos:POS[i%9]+(i%5===2?'、'+POS[(i+4)%9]:''),batThrow:i%6===4?'左投左打':i%5===3?'右投左打':'右投右打',dream:DREAM[(k*5+ti)%DREAM.length],captain:i===0?'主将':''}; p.photoUrl=(ti*3+i)%9===7?'':face(c,p,k*13+ti); return p; });
    return l; };
  const TEAMS=ALLT.map((name,ti)=>{ const l=roster(name,ti); l.team=name; return {id:'demo_team'+ti,name,manager:SEI[(ti*9+4)%SEI.length]+' '+['太郎','健一','修','大輔','誠','浩二'][ti%6],coaches:SEI[(ti*5+11)%SEI.length]+'、'+SEI[(ti*3+22)%SEI.length],is_host:ti<2,roster:l,team_photo_url:group(COL[ti%COL.length],ti,l),sort_order:ti,updated_at:day(1)}; });
  function teamsQ(real,a){
    const p=Promise.resolve(real.from('teams').select(...a)).catch(()=>({data:[]})).then(x=>({data:TEAMS.map(t=>{ const v=t.name===CT[0]&&(x.data||[]).find(z=>z.name===t.name); return v&&(v.roster||[]).length?{...v,sort_order:t.sort_order}:t; }),error:null}));
    return {order:()=>p,then:p.then.bind(p)};
  }
  const at=(d,m)=>new Date(Date.UTC(2027,9,10-d,0,0)+m*60000).toISOString(); // 大会のd日前
  // 応援メッセージ
  const FROM='お母さん お父さん おばあちゃん おじいちゃん 保護者一同 コーチ お姉ちゃん 弟より OBより 近所のファン 担任の先生 応援団'.split(' ');
// 前半と後半を組み合わせて、同じ文が並ばないようにする
  const MSG=[['練習の成果を、思いきり出しておいで。|遠くからでも、心はベンチにいるよ。|勝っても負けても、胸を張って。|声が出ているチームは強い！|暑い日の練習を乗りこえたね。|50周年の大会、おめでとうございます。|あいさつも全力、かっこいいチームです。|グラウンドのみんなは、町の宝です。|招待ありがとうございます。|いよいよ本番だね。|朝早くからの準備、おつかれさま。|みんなの元気に、いつも励まされています。|毎週の試合、楽しみに見ています。|新しいユニフォーム、似合っているよ。|最後のアウトまで、わからない！|今日の空は、みんなのためにあるよ。'.split('|'),'一球一球を大切に。|全員野球でいこう！|笑顔で始めて、笑顔で終わろう。|仲間のミスは、みんなで取り返そう。|いつも通り、楽しんだもの勝ち！|お弁当を作って待っています。|くつひもをしめて、さあ行こう！|新しい友だちも作ってきてね。|ケガにだけは気をつけて。|応援席から、大きな声を送ります。|一つでも多く勝とう！|水分もわすれずに。|思い出に残る一日にしよう。|ベンチの声も、立派な戦力だよ。'.split('|')],['はじめてのヒット、今でも覚えているよ。|毎朝の素振り、ちゃんと見ていたよ。|背番号がよく似合っているよ！|大きな声、応援席まで届いています。|ケガからもどってきた姿に、感動しました。|守備のうまさは、チームでいちばん！|がんばりやさんのあなたが、ほこりです。|いつも道具をかたづけてくれて、ありがとう。|キャッチボール、上手になったね。|足の速さは、チームの武器だよ。|小さい子にやさしい姿、見ていました。|くやし涙の分だけ、強くなったね。|バットを振る音が、変わってきたよ。|家でもボールをはなさないね。|仲間を思う気持ちが、すてきです。'.split('|'),'今日も一本たのむよ！|自分のスイングで！|最後まであきらめないで。|三振してもいい、思いきり振っておいで。|帰ったら、好きなものを作るね。|楽しんでおいで。|ずっと応援しているよ。|深呼吸して、いつも通りに。|かき回してやれ！|笑った顔がいちばんだよ。|次の一球に集中！|自信を持って、いってらっしゃい。|ホームで待ってるよ。'.split('|')]];
  let mn=messages.length; messages.forEach((m,i)=>{ m.created_at=at(20-i,i*37); });
  let kp=0, kt=0;
  const addMsg=(t,p,i)=>messages.push({id:'demo_m'+mn,seq_no:++mn,team:t.name,name:p?p.name:ALL,msg:(([a,b],k)=>a[k%a.length]+b[(k+Math.floor(k/a.length/b.length))%b.length])(MSG[p?1:0],p?kp++:kt++),from_label:FROM[(i*5+(p?0:4))%FROM.length],status:'approved',player_id:p?p.id:null,created_at:at(Math.max(0,12-Math.floor(i/38)),i*53%720)});
  { const q=[]; TEAMS.forEach((t,ti)=>{ const n=ti<2?56:14; for(let i=0;i<n;i++) q.push([t,ti!==1&&i%2?t.roster[(i*3)%t.roster.length]:null]); }); for(let i=0;messages.length<500;i++){ const x=q[(i*37)%q.length]; addMsg(x[0],x[1],i); } }
  // 写真コンテスト
  photos.forEach((p,i)=>{ p.created_at=at(12-i,i*47%600); });
  { const q=[]; TEAMS.forEach((t,ti)=>{ const n=ti<2?24:ti%7===0?10:ti%2?9:8; for(let i=0;i<n;i++) q.push([t,ti]); }); const ck=Object.keys(KIND);
    for(let i=0;photos.length<300;i++){ const [t,ti]=q[(i*101)%q.length], cat=ck[(i*5+ti)%6], [sc,title]=KIND[cat][(i+ti*2)%KIND[cat].length], one=['bat','pitch','fly','run','mud','smile','rice'].includes(sc), p=one&&ti!==1?t.roster[(i*7+ti)%t.roster.length]:null, h=i*17+ti*5, n=p?Number(p.num):h%18+1, c=COL[ti%COL.length];
      const u=svg(600,600,bg(600,600,sc==='mud'?[2,0][h%2]:[0,0,1,2,0,3][h%6],h)+SC[sc](c,h,n)), id=photos.length;
      photos.push({id:'demo_p'+id,seq_no:id+1,cat,title,author:['お母さん','お父さん','保護者','カメラ係','おじいちゃん','マネージャー'][h%6],team:t.name,player:p?p.name:ALL,status:'approved',image_url:u,thumb_url:u,likes:(h*7)%34,created_at:at(i<120?Math.floor(9-i/14):0,(i*41)%330)}); } }
  // 協賛・協力の一部には、お店の人の写真も付ける
  const shop=h=>{ const sk=SKIN[h%4], hr=['#2a1c14','#55504c','#8a8a8a','#3b2618'][h%4], cl=['#1c3f94','#12664f','#b3261e','#4b2a8c','#e07a00','#37474f'][h%6], lady=h%2; return svg(300,300,`<rect width="300" height="300" fill="${['#cfe6fb','#ffe3ef','#fff2c9','#dcf3e4'][h%4]}"/>${lady?`<path d="M86 130Q80 40 150 40T214 130V214H86Z" fill="${hr}"/>`:''}<path d="M40 300Q46 214 150 210T260 300Z" fill="${cl}"/><path d="M126 190H174V222Q150 244 126 222Z" fill="${sk}"/><ellipse cx="150" cy="138" rx="54" ry="62" fill="${sk}"/><path d="M94 128Q92 62 150 60T206 128Q190 ${lady?92:104} 150 ${lady?98:92}T94 128Z" fill="${hr}"/><circle cx="130" cy="142" r="5"/><circle cx="170" cy="142" r="5"/>${h%3===0?'<g fill="none" stroke="#333" stroke-width="4"><circle cx="130" cy="142" r="16"/><circle cx="170" cy="142" r="16"/><path d="M146 142h8"/></g>':''}<path d="M130 168Q150 188 170 168" stroke="#8a2f22" stroke-width="5" fill="none" stroke-linecap="round"/>${h%4<2?`<path d="M104 240H196V300H104Z" fill="#fff" opacity=".9"/>`:''}`); };
  donors.forEach((d,i)=>{ if(d.type==='sponsor'&&!d.photo_url&&!d.id.startsWith('demo_s')&&i%2===0){ d.photo_url=shop(i); d.contact=['店長','代表','スタッフ一同','オーナー'][i%4]+(i%4===2?'':' '+SEI[(i*3)%SEI.length]); } });
  // スピードコンテスト：学年が上がるほど速くなる。はじめは200件、開いている間に少しずつ増える
  const spWait=[]; { const pool=TEAMS.flatMap((t,ti)=>ti===1?[]:t.roster.map(p=>[t.name,p])); for(let i=0;i<240;i++) spWait.push(pool[(i*173+11)%pool.length]); }
  let vn=0; const addSpeed=t=>{ const [team,p]=spWait.shift(), g=parseInt(p.grade,10), b=rnd()+rnd(); speed.push({id:'demo_v'+vn++,person_key:p.id,name:p.name,team,grade:g,pitch:Math.round(36+g*8.5+b*11),swing:Math.round(43+g*9+b*12),created_at:new Date(t).toISOString()}); };
  for(let i=0;i<200;i++) addSpeed(Date.now()-(205-i)*60000);
  let gd=num('seed',24,9999)*7919+11; const gr=()=>(gd=(gd*16807)%2147483647)/2147483647, runs=()=>{ const x=gr(); return x<.6?0:x<.8?1:x<.92?2:x<.975?3:4; };
  const tot=a=>a.reduce((x,y)=>x+(Number(y)||0),0);
  const HOST=n=>String(n).startsWith('東岐波クラブ'); // チーム内で見せる見本なので、東岐波は必ず勝ち、優勝する
  // 1試合分を先に作っておく。inn=回数、tie=引き分けあり
  function play(inn,tie){
    const a=[],b=[]; let note='', tb=0;
    for(let i=1;i<20;i++){ const go=()=>tb?[0,1,1,2,2,3][Math.floor(gr()*6)]:runs(); a.push(go()); if(i>=inn&&tot(b)>tot(a)){ b.push('×'); break; } b.push(go());
      const d=Math.abs(tot(a)-tot(b)); if(d>=10&&i===(tie?3:4)||d>=7&&i===(tie?4:5)){ note=i+'回コールド'; break; } if(i>=inn&&(tie||d>0))break; if(tb&&i>=tb+1) break; if(i>=inn&&!tb) tb=i+1; } // タイブレークは2回まで
    const even=!tie&&tot(a)===tot(b), lot=even?(gr()<.5?'A':'B'):null; // それでも同点なら抽選
    return {a,b,note,tb,lot,win:even?(lot==='A'?0:1):tot(a)>=tot(b)?0:1};
  }
  const all=[], G1=(blk,id,round,A,B,at,dur,inn,tie)=>{ let p; do{ p=play(inn,tie); }while((HOST(A)&&tot(p.a)<=tot(p.b))||(HOST(B)&&tot(p.b)<=tot(p.a))); const h=p.a.length+p.b.filter(x=>x!=='×').length; const g={blk,id,round,A,B,at,p,h,step:dur/(Math.max(h,inn*2)+1)*(.74+gr()*.26)}; g.end=at+g.step*h+1; g.winner=p.win?B:A; all.push(g); return g; };
  const GB=[]; for(let i=0;i<5;i++){ const t=AT.slice(i*4,i*4+4), k='da'+i; const x=G1(k,'m1_0','準決勝',t[0],t[1],0,90,6), y=G1(k,'m1_1','準決勝',t[2],t[3],110,90,6), z=G1(k,'m2_0','決勝',x.winner,y.winner,220,90,6); GB.push({id:k,name:'A級 第'+(i+1)+'ブロック',format:'knockout',sort_order:i,x,y,z}); }
  const SL=[[0,160,40,240,120],[0,120,240,80,200]]; // C級3面で組んだ、1-2・2-3・3-4・4-5・5-1の開始。どのチームも試合の間を1試合分（1時間〜2時間20分）あける
  // 会場：A級はブロックごとに1面。C級は、No.1とNo.2が離れているので、両方を使うチームが続けて試合にならないように組む。東岐波Cは2試合ともNo.1
  const AP=['No.3-1','No.3-2','No.4-1','No.4-2','No.5-1'], CP=[['No.1','No.2-1','No.2-2','No.1','No.1'],['No.2-1','No.2-2','No.2-1','No.2-1','No.2-2']];
  // 試合の番号は、始まる順（同じ時刻なら左から）
  const ORD=SL.map(a=>{ const o=a.map((t,j)=>[t,j]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]), n=[]; o.forEach((x,k)=>{ n[x[1]]=k+1; }); return n; }), hm=t=>Math.floor((570+t)/60)+':'+String((570+t)%60).padStart(2,'0');
  [0,1].forEach(i=>{ const t=CT.slice(i*5,i*5+5), k='dc'+i, z=all.length;
    // 1位が1チームに決まるまで（東岐波のいるパートは東岐波が1位になるまで）作り直す
    for(;;){ all.length=z; t.forEach((n,j)=>G1(k,'lk_'+j,ORD[i][j]+'試合目',n,t[(j+1)%5],SL[i][j],60,5,true));
      const st=t.map(n=>{ let q=0; all.slice(z).forEach(g=>{ const d=(tot(g.p.a)-tot(g.p.b))*(g.A===n?1:g.B===n?-1:0); if(g.A===n||g.B===n) q+=(d>0?3:d?0:1)*1000+d; }); return [n,q]; }).sort((x,y)=>y[1]-x[1]);
      if(st[0][1]>st[1][1]&&(!t.some(HOST)||HOST(st[0][0]))) break; } GB.push({id:k,name:'C級 第'+(i+1)+'パート',format:'league',sort_order:5+i,t}); });
  const PH=[['0','試合前',-15],['1','第1試合',36],['2','第2試合',150],['3','決勝',262],['4','タイブレーク',(g=>g?g.at+g.step*12.2:262)(all.find(g=>g.id==='m2_0'&&g.p.tb))],['9','全試合終了',400]], ph=PH.find(x=>x[0]===P.get('g'))||PH[1]; let now=ph[2];
  function gamesAt(){ return all.filter(g=>now>=g.at).sort((x,y)=>x.at-y.at).map(g=>{ const done=now>=g.end, k=done?99:Math.min(g.h-1,Math.floor((now-g.at)/g.step)); return {id:'demo_'+g.blk+g.id,block_id:g.blk,match_id:g.id,round:g.round,date:'2027年10月10日',team_a:g.A,team_b:g.B,first_bat:'A',status:done?'done':'live',score_a:g.p.a.slice(0,done?99:Math.ceil(k/2)).join(','),score_b:g.p.b.slice(0,done?99:Math.floor(k/2)).join(','),note:done?g.p.note:'',lot:done?g.p.lot:null,tb_from:g.p.tb&&Math.floor(k/2)>=g.p.tb-1?g.p.tb:null,created_at:new Date(Date.UTC(2027,9,10,0,30+g.at)).toISOString()}; }); }
  // 実況：回ごとの得点に合わせた架空のひとこと
  const SAY=[['三者凡退。テンポよくチェンジ','ランナーを出すも、0点におさえる','ファインプレーでピンチを切り抜けた！','三振！ナイスピッチング'],['タイムリーヒットで','スクイズ成功で','足をからめて'],['二塁打で','連打で'],['打線がつながって','走者一掃の三塁打で'],['満塁ホームランで']];
  function commentsAt(){ return all.filter(g=>now>=g.at).flatMap((g,gi)=>{ const mk=(k,inning,msg)=>({id:'demo_'+g.blk+g.id+'_'+k,game_id:'demo_'+g.blk+g.id,inning,msg,created_at:new Date(Date.UTC(2027,9,10,0,30)+(g.at+g.step*k)*60000).toISOString()}), out=[mk(0,'1回表','試合開始！')];
    const done=now>=g.end, n=done?g.h:Math.min(g.h-1,Math.floor((now-g.at)/g.step)); for(let k=0;k<n;k++){ const s=k%2, i=Math.floor(k/2), v=Number((s?g.p.b:g.p.a)[i])||0, a=SAY[Math.min(v,4)], me=tot((s?g.p.b:g.p.a).slice(0,i)), op=tot((s?g.p.a:g.p.b).slice(0,s?i+1:i)), now2=me+v;
      const tail=!v?'':me===0&&op===0?'先制！':me>op?'追加点！':now2===op?'同点！':now2<op?v+'点を返す！':me<op?'逆転！':'勝ち越し！'; // その時の点差に合わせる
      out.push(mk(k+1,(i+1)+'回'+(s?'裏':'表'),(v?(s?g.B:g.A)+'、':'')+a[(k*3+gi)%a.length]+tail)); }
    if(done) out.push(mk(g.h+.5,'試合終了','ゲームセット！両チームに大きな拍手を')); return out; }); }
  function blocksAt(){ return GB.map(b=>({id:b.id,name:b.name,format:b.format,sort_order:b.sort_order,bracket:JSON.stringify(b.t?[{round:'パートリンク',link:true,matches:b.t.map((n,j)=>({place:CP[b.id==='dc1'?1:0][j],id:'lk_'+j,top:n,bottom:b.t[(j+1)%5],no:ORD[b.id==='dc1'?1:0][j],time:hm(SL[b.id==='dc1'?1:0][j])}))}]:[{round:'準決勝',place:AP[b.sort_order],matches:[{id:'m1_0',top:b.x.A,bottom:b.x.B},{id:'m1_1',top:b.y.A,bottom:b.y.B}]},{round:'決勝',matches:[{id:'m2_0',top:now>=b.x.end?b.x.winner:null,bottom:now>=b.y.end?b.y.winner:null}]}])})); }
  const clock=()=>{ const m=Math.min(570+Math.floor(now),570+310); return Math.floor(m/60)+':'+String(m%60).padStart(2,'0'); };
  // 大会要綱：役員打合せ（1/23）の資料にある案。決まるまでは見本だけに出す
  const INFO=[['大会名','東岐波クラブ 創立50周年記念大会'],['開催日','2027年10月10日（日）'],['会場','東部グラウンド'],['仮','当日の流れや試合のルールなどは案です。役員の打合せのあと、決まった内容に直します。'],['グラウンド：A級','No.3-1、No.3-2、No.4-1、No.4-2、No.5-1'],['グラウンド：C級','No.1、No.2-1、No.2-2'],['グラウンド：特設ブース','No.5-2'],['参加チーム数','A級20・C級10'],['参加費','1チーム 8,000円'],['主催','東岐波少年野球クラブ'],['表彰','ブロック・パートごとに優勝チームへ盾を贈ります'],['雨のとき','調整中'],['駐車場','調整中'],
    ['当日：7:45〜8:15','受付（本部）\nチームの代表者1名が来てください。参加費はここで払います'],['当日：8:15','監督会議\n各チームの監督が出ます'],['当日：8:30','代表者対決（遠投・塁間走）\n開会式の代わりに行います'],['当日：9:10','第1試合のチームは会場へ移動\n9:20にオーダー表を交換します'],['当日：9:30','始球式・第1試合開始\nスピードコンテストもここから始まります'],['当日：14:30','C級 全試合終了'],['当日：14:40','A級 全試合終了'],['当日：14:50','表彰・片付け'],
    ['試合時刻A級：準決勝 1','9:30〜11:00'],['試合時刻A級：準決勝 2','11:20〜12:50'],['試合時刻A級：決勝','13:10〜14:40'],['試合時刻C級：第1パート(1) 第2パート(1)','9:30〜10:30'],['試合時刻C級：第1パート(2)','10:10〜11:10'],['試合時刻C級：第2パート(2)','10:50〜11:50'],['試合時刻C級：第1パート(3) 第2パート(3)','11:30〜12:30'],['試合時刻C級：第1パート(4)','12:10〜13:10'],['試合時刻C級：第2パート(4)','12:50〜13:50'],['試合時刻C級：第1パート(5) 第2パート(5)','13:30〜14:30'],
    ['試合の流れ：試合前1','前の試合が終わったら、ベンチへ入る\n試合と試合の間は20分です'],['試合の流れ：試合前2','試合開始の10分前に、オーダー表を交換\n試合の前に3部用意してください（自チーム、相手チーム、グラウンドキーパー控え）。先攻・後攻もここで決めます'],['試合の流れ：試合開始から試合後1','整列、あいさつ、試合開始\nA級は90分、C級は60分です'],['試合の流れ：試合開始から試合後2','試合が終わったら整列、あいさつ\nそのあと、両チームでグラウンドを整備します'],['試合の流れ：試合開始から試合後3','本部への得点の報告はいりません\n会場の係が、このサイトの試合速報に載せます'],
    ['催し：遠投','各チームの代表選手が、投げた距離を競います'],['催し：塁間走','各チームの代表選手が、塁の間を走る速さを競います。遠投とは別の選手でもかまいません'],['催し：始球式','各ブロック・パートの第1試合の前に行います'],['催し：スピードコンテスト','球速とスイングの速さを測ります。それぞれ学年ごとに順位を付け、1位に記念品を贈ります'],
    ['A級ルール：試合方式','4チームのトーナメント（5ブロック）'],['A級ルール：試合時間','90分。90分を超えて新しい回には入りません'],['A級ルール：同点のとき','90分で同点のときは、タイブレークを2回まで行います（無死一・二塁から）。それでも同点なら抽選で決めます'],['A級ルール：コールド','4回10点差、5回7点差'],['A級ルール：投球数','1人1日70球まで'],['A級ルール：審判','主審は協議会の審判が担当します\n塁審は試合をしているチーム同士で担当します'],
    ['C級ルール：試合方式','5チームのパートリンク（2パート）。隣同士で対戦し、どのチームも2試合できます'],['C級ルール：試合時間','60分。60分を超えて新しい回には入りません'],['C級ルール：同点のとき','引き分けです'],['C級ルール：勝ち点','勝ち3点、引き分け1点、負け0点'],['C級ルール：順位','勝ち点の多い順。同じときは得失点差、得点の多い順で決めます。すべて同じときは抽選です'],['C級ルール：コールド','3回10点差、4回7点差'],['C級ルール：投球数','1人1日60球まで'],['C級ルール：審判','主審は東岐波クラブが担当します\n塁審は試合をしているチーム同士で担当します'],
    ['共通ルール：使用するボール','KENKO BALL J号']].map(x=>({key:x[0],val:x[1]}));
  const gscore=[['はると',2410,7,149],['さくら',1980,6,150],['',1720,6,141],['背番号10',1490,5,147],['OBおじさん',1210,5,138],['ゆい',960,4,126],['',740,3,133],['かんとく',520,2,118],['りお',310,1,109]].map((x,i)=>({id:'demo_g'+i,name:x[0],score:x[1],hr:x[2],max_m:x[3],created_at:day(i)}));
  for(let i=0;i<91;i++) gscore.push({id:'demo_h'+i,name:i%4===1?'':'みほん'+(i+1),score:300-i*2,hr:1,max_m:108,created_at:day(i%20)}); // 10位より下も見本で確かめられるように
  const FAKE={donation_settings:[{key:'goal',value:'1500000'}],game_scores:gscore,donors,photos,messages,speed_records:speed,games:gamesAt(),game_comments:commentsAt(),tournament_blocks:blocksAt(),awards:[]}, NO={message:'見本の画面なので保存されません'};
  // どの順でつないでも最後に結果を返すだけの、読み取り専用の代用品
  function q(result){ const o=new Proxy({},{get(_,k){ if(k==='then') return (a,b)=>Promise.resolve(result).then(a,b); if(k==='catch'||k==='finally') return f=>Promise.resolve(result)[k](f); return ()=>o; }}); return o; }
  window.makeDemoClient=function(real){
    const ch={on(){return ch;},subscribe(f){ if(f) setTimeout(()=>f('SUBSCRIBED'),0); return ch; },unsubscribe(){}};
    return {
      from(t){
        const no=()=>q({data:null,error:NO});
        return {insert:no,update:no,upsert:no,delete:no,select(...a){
          if(t==='access_log') return q({data:null,error:null,count:9240});
          if(t==='teams') return teamsQ(real,a);
          if(FAKE[t]) return q({data:FAKE[t],error:null,count:FAKE[t].length});
          if(t==='settings'&&(!a[0]||a[0]==='*'||/value/.test(a[0]))){
            const r=real.from(t).select(...a);
            const p=Promise.resolve(r).then(x=>({...x,data:Array.isArray(x.data)?x.data.filter(v=>!['tournament_info','best_shots','speed_status','speed_sponsor','blocks_tentative'].includes(v.key)).concat([{key:'tournament_info',value:JSON.stringify(INFO)},{key:'speed_sponsor',value:JSON.stringify({name:'みほんスポーツ',label:'sponsor',logo:U('l7')})},{key:'blocks_tentative',value:ph[0]==='0'?'true':'false'},{key:'speed_status',value:'live'},{key:'best_shots',value:JSON.stringify(best)}]):x.data}));
            return new Proxy(r,{get(o,k){ if(k==='then') return p.then.bind(p); const v=o[k]; return typeof v==='function'?v.bind(o):v; }});
          }
          return real.from(t).select(...a);
        }};
      },
      rpc(n,a){
        if(n==='submit_game_score'){ const id='demo_me'; const k=gscore.findIndex(x=>x.id===id); if(k<0||gscore[k].score<a.p_score){ if(k>=0) gscore.splice(k,1); gscore.push({id,name:a.p_name,score:a.p_score,hr:a.p_hr,max_m:a.p_max,created_at:new Date().toISOString()}); } const me=gscore.find(x=>x.id===id); return q({data:{id,best:me.score,rank:gscore.filter(x=>x!==me&&x.score>=me.score).length+1,total:gscore.length},error:null}); }
        return n==='get_donation_public'?q({data:{total:donors.reduce((s,d)=>s+d.amount,0),special_ids:donors.filter(d=>d.id.startsWith('demo_s')).map(d=>d.id),sponsor_ids:co.map(d=>d.id)},error:null}):q({data:null,error:NO}); },
      channel(){return ch;}, removeChannel(){}, removeAllChannels(){},
      storage:{from:()=>({remove:async()=>({data:[],error:null})})},
      auth:{getSession:async()=>({data:{session:null}}),signInWithPassword:async()=>({error:NO}),signOut:async()=>({error:null}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}
    };
  };
  const m=document.createElement('meta'); m.name='robots'; m.content='noindex'; document.head.appendChild(m);
  document.addEventListener('DOMContentLoaded',()=>{
    const b=document.createElement('div'); b.className='demo-bar';
    b.innerHTML='<b>見本</b><span>架空の内容です</span><label>速報<select data-k="g">'+PH.map(x=>'<option value="'+x[0]+'"'+(x===ph?' selected':'')+'>'+x[1]+'</option>').join('')+'</select></label><i class="dm-t" style="font-style:normal" aria-label="見本の中の時刻">'+clock()+'</i>';
    // 実際の約36倍の速さで大会が進む（1秒で36秒分）
    setInterval(()=>{ if(document.hidden||now>=312||ph[0]==='0') return; now+=1.2; b.querySelector('.dm-t').textContent=clock(); const g=gamesAt(), t=blocksAt(), c=JSON.stringify(g)!==JSON.stringify(FAKE.games), d=JSON.stringify(t)!==JSON.stringify(FAKE.tournament_blocks); FAKE.games=g; FAKE.game_comments=commentsAt(); FAKE.tournament_blocks=t; if(c&&typeof loadCommentsFromSupabase==='function') loadCommentsFromSupabase(); if(c&&typeof loadGamesFromSupabase==='function') loadGamesFromSupabase(); if(d) loadBlocksFromSupabase(); },2000);
    b.querySelectorAll('select').forEach(x=>x.onchange=()=>{ P.set(x.dataset.k,x.value); location.search=P.toString(); });
    setInterval(()=>{ if(document.hidden||!spWait.length) return; addSpeed(Date.now()); if(typeof loadSpeedFromSupabase==='function') loadSpeedFromSupabase(); },8000); // 速報が増えていく様子
    const acc=document.getElementById('adminLoginAcc');
    if(acc){ acc.open=true; acc.innerHTML='<summary>🔒 運営者ログイン</summary><p style="font-size:15px;line-height:1.8;margin:0 0 12px;">ここは見本の画面なので、ログインできません。<br>運営者ログインは、本番のサイトから行ってください。</p><a class="ubtn" style="display:block;text-align:center;text-decoration:none;" href="'+location.pathname+'">本番のサイトを開く</a>'; }
    document.body.appendChild(b); document.documentElement.classList.add('is-demo');
  });
})();

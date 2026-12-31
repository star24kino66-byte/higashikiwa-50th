/* 見本モード（?demo=1 を付けて開いたときだけ読み込む）
   ・協賛企業、写真、応援メッセージを架空のものに差し替えて表示する
   ・本番のデータは読むだけ。保存・投稿・削除・ログイン・いいねの記録はすべて止める */
(function(){
  const P=new URLSearchParams(location.search), num=(k,d,m)=>{ const v=parseInt(P.get(k),10); return isNaN(v)?d:Math.max(0,Math.min(m,v)); }, N=num('n',3,8), M=num('c',30,30);
  const U=f=>new URL('demo/'+f+'.svg',location.origin+location.pathname).href;
  const day=i=>new Date(Date.UTC(2026,11,1+i,3,0)).toISOString();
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
  const su=['みほん商店','みほん農園','みほん畳店','みほん理容'].map((n,i)=>({id:'demo_u'+i,name:n,contact:'',note:['地元の子どもたちの元気な声が、いちばんの楽しみです。','よく食べて、よく走ろう！','50周年おめでとうございます。','勝っても負けても、いい笑顔で！'][i],logo_url:null,photo_url:null,link_url:null,type:'sponsor',amount:5000,created_at:day(i)}));
  const donors=S.slice(0,N).map((s,i)=>({id:'demo_s'+i,name:s[0],contact:s[1],note:s[2],logo_url:U(s[3]),photo_url:s[4]?U(s[4]):null,link_url:null,type:'sponsor',amount:50000,created_at:day(i)})).concat(co,su)
    .concat(['見本 一郎','見本 三奈','OB一同'].map((n,i)=>({id:'demo_d'+i,name:n,note:['がんばれ東岐波クラブ！','50周年おめでとう！','後輩たちへ。野球を楽しめ！'][i],type:'donor',amount:3000,created_at:day(10+i)})));
  const T='東岐波クラブC', A='東岐波クラブA', ALL='（チーム全体）';
  const photos=[['fiftieth','夕焼けのグラウンド',T,'p1',18],['cute','最高の一球',A,'p2',22],['team','ハイタッチ！',T,'p3',31],['hard','相棒のグローブ',A,'p4',15],['smile','はじめての背番号10',T,'p7',27],['cheer','みんなでバンザイ',A,'p11',19],
    ['hard','6回裏の逆転',A,'p5',48],['fiftieth','優勝カップ',T,'p6',41],['cute','雨上がりの虹',T,'p10',36],['smile','お弁当の時間',T,'p8',12],['team','兄弟でキャッチボール',A,'p9',9]]
    .map((p,i)=>({id:'demo_p'+i,seq_no:i+1,cat:p[0],title:p[1],author:'見本 保護者',team:p[2],player:ALL,status:'approved',image_url:U(p[3]),thumb_url:U(p[3]),likes:p[4],created_at:day(i)}));
  const best={}; photos.slice(0,6).forEach(p=>{best[p.cat]=p.id;});
  const messages=[[T,ALL,'最後まであきらめない姿に、いつも元気をもらっています！','C級の保護者'],[A,ALL,'6年間の集大成。思いきり楽しんで！','A級の保護者'],[T,ALL,'大きな声、全力疾走。それだけで100点満点！','コーチ'],[A,ALL,'かっこいい先輩たちみたいになりたいです','2年生'],[T,ALL,'50周年おめでとう！グラウンドに会いに行くよ','OBより'],[A,ALL,'エラーしても下を向くな。次の一球！','OB一同'],[T,ALL,'毎週の早起き、がんばったね。見ているよ','おばあちゃん'],[A,ALL,'仲間を信じて、フルスイング！','応援団'],[T,ALL,'朝ごはんたくさん食べて、いってらっしゃい！','お母さん'],[A,ALL,'声を出したチームが勝つ！','お父さん']]
    .map((m,i)=>({id:'demo_m'+i,seq_no:i+1,team:m[0],name:m[1],msg:m[2],from_label:m[3],status:'approved',player_id:null,created_at:day(i)}));
  // スピードコンテスト：学年が上がるほど速くなる架空の記録
  const G='あおい はると さくら ゆうと りお そうた ひなた れん めい かいと つむぎ いつき ゆい あさひ こはる みなと ほのか だいち すず けんと'.split(' ');
  let sd=7; const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647, tm=[T,A,'みほんスターズ','みほんファイターズ','みほんイーグルス'];
  const mkSpeed=(i,t)=>{ const g=1+Math.floor(rnd()*6); return {id:'demo_v'+i,person_key:'demo'+i,name:'見本 '+G[i%G.length]+(i>=G.length?' '+'ABCDEF'[Math.floor(i/G.length)-1]:''),team:tm[Math.floor(rnd()*tm.length)],grade:g,pitch:Math.round(38+g*8.5+rnd()*20),swing:Math.round(44+g*9+rnd()*22),created_at:new Date(t).toISOString()}; };
  const speed=Array.from({length:64},(_,i)=>mkSpeed(i,Date.now()-(70-i)*60000));
  /* 試合速報：A級20チーム（4チーム×5ブロックのトーナメント）、C級10チーム（5チーム×2のパートリンク）。
     9:30からの経過分 now を進めると、その時点の途中経過になる */
  const AT=['東岐波クラブA','あかつきクラブ','いなほ少年団','うみかぜ野球クラブ','えがおクラブ','おおぞら少年団','かがやき野球クラブ','きぼうクラブ','くろしお少年団','こだま野球クラブ','さざなみクラブ','しらかば少年団','すばる野球クラブ','せせらぎクラブ','たいよう少年団','つばさ野球クラブ','ときわクラブ','なぎさ少年団','にじいろ野球クラブ','はやてクラブ'];
  const CT=['東岐波クラブC','ひかり少年団','ふたばクラブ','ほしぞら少年団','まつかぜクラブ','みはらし少年団','むさしクラブ','やまびこ少年団','ゆうやけクラブ','わかば少年団'];
  let gd=num('seed',24,9999)*7919+11; const gr=()=>(gd=(gd*16807)%2147483647)/2147483647, runs=()=>{ const x=gr(); return x<.6?0:x<.8?1:x<.92?2:x<.975?3:4; };
  const tot=a=>a.reduce((x,y)=>x+(Number(y)||0),0);
  const HOST=n=>String(n).startsWith('東岐波クラブ'); // チーム内で見せる見本なので、東岐波は必ず勝ち、優勝する
  // 1試合分を先に作っておく。inn=回数、tie=引き分けあり
  function play(inn,tie){
    const a=[],b=[]; let note='', tb=0;
    for(let i=1;i<20;i++){ const go=()=>tb?[0,1,1,2,2,3][Math.floor(gr()*6)]:runs(); a.push(go()); if(i>=inn&&tot(b)>tot(a)){ b.push('×'); break; } b.push(go());
      const d=Math.abs(tot(a)-tot(b)); if((i===3&&d>=10)||(i===4&&d>=7)){ note=i+'回コールド'; break; } if(i>=inn&&(tie||d>0))break; if(i>=inn&&!tb) tb=i+1; }
    return {a,b,note,tb,win:tot(a)>=tot(b)?0:1};
  }
  const all=[], G1=(blk,id,round,A,B,at,dur,inn,tie)=>{ let p; do{ p=play(inn,tie); }while((HOST(A)&&tot(p.a)<=tot(p.b))||(HOST(B)&&tot(p.b)<=tot(p.a))); const h=p.a.length+p.b.filter(x=>x!=='×').length; const g={blk,id,round,A,B,at,p,h,step:dur/(Math.max(h,inn*2)+1)*(.74+gr()*.26)}; g.end=at+g.step*h+1; g.winner=p.win?B:A; all.push(g); return g; };
  const GB=[]; for(let i=0;i<5;i++){ const t=AT.slice(i*4,i*4+4), k='da'+i; const x=G1(k,'m1_0','準決勝',t[0],t[1],0,90,6), y=G1(k,'m1_1','準決勝',t[2],t[3],110,90,6), z=G1(k,'m2_0','決勝',x.winner,y.winner,220,90,6); GB.push({id:k,name:'A級 第'+(i+1)+'ブロック',format:'knockout',sort_order:i,x,y,z}); }
  const SL=[[0,160,0,80,160],[0,160,80,240,80]]; // C級3面で組んだ、1-2・2-3・3-4・4-5・5-1の開始
  // 試合の番号は、始まる順（同じ時刻なら左から）
  const ORD=SL.map(a=>{ const o=a.map((t,j)=>[t,j]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]), n=[]; o.forEach((x,k)=>{ n[x[1]]=k+1; }); return n; }), hm=t=>Math.floor((570+t)/60)+':'+String((570+t)%60).padStart(2,'0');
  [0,1].forEach(i=>{ const t=CT.slice(i*5,i*5+5), k='dc'+i, z=all.length;
    // 1位が1チームに決まるまで（東岐波のいるパートは東岐波が1位になるまで）作り直す
    for(;;){ all.length=z; t.forEach((n,j)=>G1(k,'lk_'+j,ORD[i][j]+'試合目',n,t[(j+1)%5],SL[i][j],60,5,true));
      const st=t.map(n=>{ let q=0; all.slice(z).forEach(g=>{ const d=(tot(g.p.a)-tot(g.p.b))*(g.A===n?1:g.B===n?-1:0); if(g.A===n||g.B===n) q+=(d>0?3:d?0:1)*1000+d; }); return [n,q]; }).sort((x,y)=>y[1]-x[1]);
      if(st[0][1]>st[1][1]&&(!t.some(HOST)||HOST(st[0][0]))) break; } GB.push({id:k,name:'C級 第'+(i+1)+'パート',format:'league',sort_order:5+i,t}); });
  const PH=[['0','試合前',-15],['1','第1試合',36],['2','第2試合',150],['3','決勝',262],['4','タイブレーク',(g=>g?g.at+g.step*12.2:262)(all.find(g=>g.id==='m2_0'&&g.p.tb))],['9','全試合終了',400]], ph=PH.find(x=>x[0]===P.get('g'))||PH[1]; let now=ph[2];
  function gamesAt(){ return all.filter(g=>now>=g.at).sort((x,y)=>x.at-y.at).map(g=>{ const done=now>=g.end, k=done?99:Math.min(g.h-1,Math.floor((now-g.at)/g.step)); return {id:'demo_'+g.blk+g.id,block_id:g.blk,match_id:g.id,round:g.round,date:'2027年10月10日',team_a:g.A,team_b:g.B,first_bat:'A',status:done?'done':'live',score_a:g.p.a.slice(0,done?99:Math.ceil(k/2)).join(','),score_b:g.p.b.slice(0,done?99:Math.floor(k/2)).join(','),note:done?g.p.note:'',tb_from:g.p.tb&&Math.floor(k/2)>=g.p.tb-1?g.p.tb:null,created_at:new Date(Date.UTC(2027,9,10,0,30+g.at)).toISOString()}; }); }
  // 実況：回ごとの得点に合わせた架空のひとこと
  const SAY=[['三者凡退。テンポよくチェンジ','ランナーを出すも、0点におさえる','ファインプレーでピンチを切り抜けた！','三振！ナイスピッチング'],['タイムリーヒットで1点！','スクイズ成功！1点が入る','足でかせいで1点！'],['二塁打で2点！','2点タイムリー！ベンチが大盛り上がり'],['打線がつながって3点！','走者一掃の三塁打！3点が入る'],['満塁ホームラン！一気に4点！']];
  function commentsAt(){ return all.filter(g=>now>=g.at).flatMap((g,gi)=>{ const mk=(k,inning,msg)=>({id:'demo_'+g.blk+g.id+'_'+k,game_id:'demo_'+g.blk+g.id,inning,msg,created_at:new Date(Date.UTC(2027,9,10,0,30)+(g.at+g.step*k)*60000).toISOString()}), out=[mk(0,'1回表','試合開始！')];
    const done=now>=g.end, n=done?g.h:Math.min(g.h-1,Math.floor((now-g.at)/g.step)); for(let k=0;k<n;k++){ const s=k%2, i=Math.floor(k/2), v=Number((s?g.p.b:g.p.a)[i])||0, a=SAY[Math.min(v,4)]; out.push(mk(k+1,(i+1)+'回'+(s?'裏':'表'),(v?(s?g.B:g.A)+'、':'')+a[(k*3+gi)%a.length])); }
    if(done) out.push(mk(g.h+.5,'試合終了','ゲームセット！両チームに大きな拍手を')); return out; }); }
  function blocksAt(){ return GB.map(b=>({id:b.id,name:b.name,format:b.format,sort_order:b.sort_order,bracket:JSON.stringify(b.t?[{round:'パートリンク',link:true,matches:b.t.map((n,j)=>({id:'lk_'+j,top:n,bottom:b.t[(j+1)%5],no:ORD[b.id==='dc1'?1:0][j],time:hm(SL[b.id==='dc1'?1:0][j])}))}]:[{round:'準決勝',matches:[{id:'m1_0',top:b.x.A,bottom:b.x.B},{id:'m1_1',top:b.y.A,bottom:b.y.B}]},{round:'決勝',matches:[{id:'m2_0',top:now>=b.x.end?b.x.winner:null,bottom:now>=b.y.end?b.y.winner:null}]}])})); }
  const clock=()=>{ const m=Math.min(570+Math.floor(now),570+310); return Math.floor(m/60)+':'+String(m%60).padStart(2,'0'); };
  // 大会要綱：役員打合せ（1/23）の資料にある案。決まるまでは見本だけに出す
  const INFO=[['大会名','東岐波クラブ 創立50周年記念大会'],['開催日','2027年10月10日（日）'],['会場','東部グラウンド'],['参加チーム数','A級20・C級10'],['参加費','1チーム 8,000円'],['主催','東岐波少年野球クラブ'],['表彰','ブロック・パートごとに優勝チームへ盾を贈ります'],
    ['当日：7:45〜8:15','受付'],['当日：8:15','監督会議'],['当日：8:30','代表者対決（遠投・塁間走）\n開会式の代わりに行います'],['当日：9:30','始球式・第1試合開始\nスピードコンテストもここから始まります'],['当日：14:30','C級 全試合終了'],['当日：14:40','A級 全試合終了'],['当日：14:50','表彰・片付け'],
    ['試合時刻A級：準決勝 1','9:30〜11:00'],['試合時刻A級：準決勝 2','11:20〜12:50'],['試合時刻A級：決勝','13:10〜14:40'],['試合時刻C級：第1パート(1)(2) 第2パート(1)','9:30〜10:30'],['試合時刻C級：第1パート(3) 第2パート(2)(3)','10:50〜11:50'],['試合時刻C級：第1パート(4)(5) 第2パート(4)','12:10〜13:10'],['試合時刻C級：第2パート(5)','13:30〜14:30'],
    ['催し：遠投','各チームの代表選手が、投げた距離を競います'],['催し：塁間走','各チームの代表選手が、塁の間を走る速さを競います。遠投とは別の選手でもかまいません'],['催し：始球式','各ブロック・パートの第1試合の前に行います'],['催し：スピードコンテスト','球速とスイングの速さを測ります。それぞれ学年ごとに順位を付け、1位に記念品を贈ります'],
    ['A級ルール：試合方式','4チームのトーナメント（5ブロック）'],['A級ルール：試合時間','90分'],['A級ルール：同点のとき','次の回からタイブレークで決めます。無死一・二塁から始めます'],['A級ルール：コールド','ドカベン香川杯に準じます'],['A級ルール：主審','協議会の審判が担当します'],
    ['C級ルール：試合方式','5チームのパートリンク（2パート）。隣同士で対戦し、どのチームも2試合できます'],['C級ルール：試合時間','60分'],['C級ルール：勝ち点','勝ち3点、引き分け1点、負け0点'],['C級ルール：順位','勝ち点の多い順。同じときは得失点差、得点の多い順で決めます。すべて同じときは抽選です'],['C級ルール：コールド','3回10点差、4回7点差'],['C級ルール：主審','東岐波クラブが担当します'],
    ['共通ルール：塁審','試合をしているチーム同士で担当します'],['共通ルール：次の回に入らない時間','調整中'],['共通ルール：投球数の上限','調整中']].map(x=>({key:x[0],val:x[1]}));
  const gscore=[['はると',2410,7,149],['さくら',1980,6,150],['',1720,6,141],['背番号10',1490,5,147],['OBおじさん',1210,5,138],['ゆい',960,4,126],['',740,3,133],['かんとく',520,2,118],['りお',310,1,109]].map((x,i)=>({id:'demo_g'+i,name:x[0],score:x[1],hr:x[2],max_m:x[3],created_at:day(i)}));
  for(let i=0;i<40;i++) gscore.push({id:'demo_h'+i,name:i%4===1?'':'みほん'+(i+1),score:300-i*6,hr:1,max_m:108,created_at:day(i%20)}); // 10位より下も見本で確かめられるように
  const FAKE={game_scores:gscore,donors,photos,messages,speed_records:speed,games:gamesAt(),game_comments:commentsAt(),tournament_blocks:blocksAt(),awards:[]}, NO={message:'見本の画面なので保存されません'};
  // どの順でつないでも最後に結果を返すだけの、読み取り専用の代用品
  function q(result){ const o=new Proxy({},{get(_,k){ if(k==='then') return (a,b)=>Promise.resolve(result).then(a,b); if(k==='catch'||k==='finally') return f=>Promise.resolve(result)[k](f); return ()=>o; }}); return o; }
  window.makeDemoClient=function(real){
    const ch={on(){return ch;},subscribe(f){ if(f) setTimeout(()=>f('SUBSCRIBED'),0); return ch; },unsubscribe(){}};
    return {
      from(t){
        const no=()=>q({data:null,error:NO});
        return {insert:no,update:no,upsert:no,delete:no,select(...a){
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
    let k=64; setInterval(()=>{ if(document.hidden||k>=110) return; speed.push(mkSpeed(k++,Date.now())); if(typeof loadSpeedFromSupabase==='function') loadSpeedFromSupabase(); },8000); // 速報が増えていく様子
    const acc=document.getElementById('adminLoginAcc');
    if(acc){ acc.open=true; acc.innerHTML='<summary>🔒 運営者ログイン</summary><p style="font-size:15px;line-height:1.8;margin:0 0 12px;">ここは見本の画面なので、ログインできません。<br>運営者ログインは、本番のサイトから行ってください。</p><a class="ubtn" style="display:block;text-align:center;text-decoration:none;" href="'+location.pathname+'">本番のサイトを開く</a>'; }
    document.body.appendChild(b); document.documentElement.classList.add('is-demo');
  });
})();

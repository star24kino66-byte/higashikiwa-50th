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
  const su=['みほん商店','みほん農園','みほん畳店','みほん理容'].map((n,i)=>({id:'demo_u'+i,name:n,contact:'',note:'',logo_url:null,photo_url:null,link_url:null,type:'sponsor',amount:5000,created_at:day(i)}));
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
  const FAKE={donors,photos,messages,speed_records:speed}, NO={message:'見本の画面なので保存されません'};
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
            const p=Promise.resolve(r).then(x=>({...x,data:Array.isArray(x.data)?x.data.filter(v=>!['best_shots','speed_status','speed_sponsor'].includes(v.key)).concat([{key:'speed_sponsor',value:JSON.stringify({name:'みほんスポーツ',label:'sponsor',logo:U('l7')})},{key:'speed_status',value:'live'},{key:'best_shots',value:JSON.stringify(best)}]):x.data}));
            return new Proxy(r,{get(o,k){ if(k==='then') return p.then.bind(p); const v=o[k]; return typeof v==='function'?v.bind(o):v; }});
          }
          return real.from(t).select(...a);
        }};
      },
      rpc(n){ return n==='get_donation_public'?q({data:{total:donors.reduce((s,d)=>s+d.amount,0),special_ids:donors.filter(d=>d.id.startsWith('demo_s')).map(d=>d.id),sponsor_ids:co.map(d=>d.id)},error:null}):q({data:null,error:NO}); },
      channel(){return ch;}, removeChannel(){}, removeAllChannels(){},
      storage:{from:()=>({remove:async()=>({data:[],error:null})})},
      auth:{getSession:async()=>({data:{session:null}}),signInWithPassword:async()=>({error:NO}),signOut:async()=>({error:null}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}
    };
  };
  const m=document.createElement('meta'); m.name='robots'; m.content='noindex'; document.head.appendChild(m);
  document.addEventListener('DOMContentLoaded',()=>{
    const b=document.createElement('div'); b.className='demo-bar';
    const sel=(k,l,o,v)=>'<label>'+l+'<select data-k="'+k+'">'+o.map(n=>'<option value="'+n+'"'+(n===v?' selected':'')+'>'+n+'社</option>').join('')+'</select></label>';
    b.innerHTML='<b>見本</b><span>架空の内容です</span>'+sel('n','特別',[1,2,3,4,5,6,8],N)+sel('c','協賛',[0,4,8,16,30],M);
    b.querySelectorAll('select').forEach(x=>x.onchange=()=>{ P.set(x.dataset.k,x.value); location.search=P.toString(); });
    let k=64; setInterval(()=>{ if(document.hidden||k>=110) return; speed.push(mkSpeed(k++,Date.now())); if(typeof loadSpeedFromSupabase==='function') loadSpeedFromSupabase(); },8000); // 速報が増えていく様子
    const acc=document.getElementById('adminLoginAcc');
    if(acc){ acc.open=true; acc.innerHTML='<summary>🔒 運営者ログイン</summary><p style="font-size:15px;line-height:1.8;margin:0 0 12px;">ここは見本の画面なので、ログインできません。<br>運営者ログインは、本番のサイトから行ってください。</p><a class="ubtn" style="display:block;text-align:center;text-decoration:none;" href="'+location.pathname+'">本番のサイトを開く</a>'; }
    document.body.appendChild(b); document.documentElement.classList.add('is-demo');
  });
})();

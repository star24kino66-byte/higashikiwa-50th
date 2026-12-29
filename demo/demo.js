/* 見本モード（?demo=1 を付けて開いたときだけ読み込む）
   ・協賛企業、写真、応援メッセージを架空のものに差し替えて表示する
   ・本番のデータは読むだけ。保存・投稿・削除・ログイン・いいねの記録はすべて止める */
(function(){
  const P=new URLSearchParams(location.search), N=Math.max(0,Math.min(8,parseInt(P.get('n')||'6',10)||0));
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
  const donors=S.slice(0,N).map((s,i)=>({id:'demo_s'+i,name:s[0],contact:s[1],note:s[2],logo_url:U(s[3]),photo_url:s[4]?U(s[4]):null,link_url:null,type:'sponsor',amount:10000,created_at:day(i)}))
    .concat(['見本 一郎','見本 三奈','OB一同'].map((n,i)=>({id:'demo_d'+i,name:n,note:['がんばれ東岐波クラブ！','50周年おめでとう！','後輩たちへ。野球を楽しめ！'][i],type:'donor',amount:3000,created_at:day(10+i)})));
  const T='東岐波クラブC', A='東岐波クラブA', ALL='（チーム全体）';
  const photos=[['fiftieth','夕焼けのグラウンド',T,'p1',18],['cute','最高の一球',A,'p2',22],['team','ハイタッチ！',T,'p3',31],['hard','相棒のグローブ',A,'p4',15],['smile','はじめての背番号10',T,'p7',27],['cheer','みんなでバンザイ',A,'p11',19],
    ['hard','6回裏の逆転',A,'p5',48],['fiftieth','優勝カップ',T,'p6',41],['cute','雨上がりの虹',T,'p10',36],['smile','お弁当の時間',T,'p8',12],['team','兄弟でキャッチボール',A,'p9',9]]
    .map((p,i)=>({id:'demo_p'+i,seq_no:i+1,cat:p[0],title:p[1],author:'見本 保護者',team:p[2],player:ALL,status:'approved',image_url:U(p[3]),thumb_url:U(p[3]),likes:p[4],created_at:day(i)}));
  const best={}; photos.slice(0,6).forEach(p=>{best[p.cat]=p.id;});
  const messages=[[T,ALL,'最後まであきらめない姿に、いつも元気をもらっています！','C級の保護者'],[A,ALL,'6年間の集大成。思いきり楽しんで！','A級の保護者'],[T,ALL,'大きな声、全力疾走。それだけで100点満点！','コーチ'],[A,ALL,'かっこいい先輩たちみたいになりたいです','2年生'],[T,ALL,'50周年おめでとう！グラウンドに会いに行くよ','OBより'],[A,ALL,'エラーしても下を向くな。次の一球！','OB一同'],[T,ALL,'毎週の早起き、がんばったね。見ているよ','おばあちゃん'],[A,ALL,'仲間を信じて、フルスイング！','応援団'],[T,ALL,'朝ごはんたくさん食べて、いってらっしゃい！','お母さん'],[A,ALL,'声を出したチームが勝つ！','お父さん']]
    .map((m,i)=>({id:'demo_m'+i,seq_no:i+1,team:m[0],name:m[1],msg:m[2],from_label:m[3],status:'approved',player_id:null,created_at:day(i)}));
  const FAKE={donors,photos,messages}, NO={message:'見本の画面なので保存されません'};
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
            const p=Promise.resolve(r).then(x=>({...x,data:Array.isArray(x.data)?x.data.filter(v=>v.key!=='best_shots').concat([{key:'best_shots',value:JSON.stringify(best)}]):x.data}));
            return new Proxy(r,{get(o,k){ if(k==='then') return p.then.bind(p); const v=o[k]; return typeof v==='function'?v.bind(o):v; }});
          }
          return real.from(t).select(...a);
        }};
      },
      rpc(n){ return n==='get_donation_public'?q({data:{total:donors.reduce((s,d)=>s+d.amount,0),special_ids:donors.filter(d=>d.type==='sponsor').map(d=>d.id)},error:null}):q({data:null,error:NO}); },
      channel(){return ch;}, removeChannel(){}, removeAllChannels(){},
      storage:{from:()=>({remove:async()=>({data:[],error:null})})},
      auth:{getSession:async()=>({data:{session:null}}),signInWithPassword:async()=>({error:NO}),signOut:async()=>({error:null}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}
    };
  };
  const m=document.createElement('meta'); m.name='robots'; m.content='noindex'; document.head.appendChild(m);
  document.addEventListener('DOMContentLoaded',()=>{
    const b=document.createElement('div'); b.className='demo-bar';
    b.innerHTML='<b>見本</b><span>企業・写真・メッセージは架空です</span><label>協賛<select>'+[1,2,3,4,6,8].map(n=>'<option value="'+n+'"'+(n===N?' selected':'')+'>'+n+'社</option>').join('')+'</select></label>';
    b.querySelector('select').onchange=e=>{ P.set('n',e.target.value); location.search=P.toString(); };
    document.body.appendChild(b); document.documentElement.classList.add('is-demo');
  });
})();

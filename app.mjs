import {genres,features,risks} from './guide-data.mjs';
import {products} from './products.mjs';
import {searchProducts,searchFeatures,searchRisks,mercariURL} from './search.mjs';
import {defaults,readSettings,saveSettings,backup,restore} from './storage.mjs';

const $ = selector=>document.querySelector(selector);
const main=$('#main-content');
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const genresById=new Map(genres.map(g=>[g.id,g]));
const featuresById=new Map(features.map(f=>[f.id,f]));
const risksById=new Map(risks.map(r=>[r.id,r]));
const levels=['低','中','高','見送り'];
const screens={
  products:['商品提案ナビ','商品を探す','▦'],features:['高値要素図鑑','高値要素','◇'],
  risks:['NG要素図鑑','NG要素','△'],store:['店舗攻略ガイド','店舗ガイド','⌂',2],
  research:['商品リサーチ','商品リサーチ','⌕',2],decision:['仕入れ判定','仕入れ判定','◎',2],
  favorites:['お気に入り','お気に入り','☆',3],history:['仕入れ実績','仕入れ実績','▤',3],
  settings:['設定・バックアップ','その他','⚙']
};
const planned={
  store:'店舗と売り場のチェックリスト、値札の確認方法、店頭モードを追加します。',
  research:'売却日と確認日を分けて記録し、販売中の競合と売却済みの実績を別々に集計する機能を追加します。',
  decision:'十分な売却実績から3つの価格シナリオを作り、仕入れ上限と判定を表示する機能を追加します。',
  favorites:'商品候補と高値要素を端末に保存する機能を追加します。',
  history:'仕入れの成功・失敗と、想定利益・実際の利益を記録する機能を追加します。'
};
let settings={...defaults}, warning='', screen='products', filter, toastTimer;
try { settings=readSettings(localStorage,genres); }
catch { warning='端末内の設定を読み込めませんでした。設定画面からバックアップを復元できます。'; }

function href(view,params={}) {
  const query=new URLSearchParams(Object.entries(params).filter(([,value])=>value)).toString();
  return '#'+view+(query?'?'+query:'');
}
const routeLink=(view,label,params={},className='button')=>'<a class="'+className+'" href="'+escape(href(view,params))+'">'+escape(label)+'</a>';
const hero=(title,desc,extra='')=>'<section class="hero"><div class="hero-copy"><h1>'+title+'</h1><p>'+desc+'</p>'+extra+'</div><div class="target" aria-hidden="true"><i></i></div></section>';
const option=(val,label,selected)=>'<option value="'+escape(val)+'"'+(selected?' selected':'')+'>'+escape(label)+'</option>';
function nav() {
  const navLink=(id,mobile=false)=>{
    const [title,short,icon,phase]=screens[id];
    return '<a href="'+href(id)+'"'+(screen===id?' aria-current="page"':'')+'><span class="nav-icon" aria-hidden="true">'+icon+'</span><span>'+ (mobile?short:title)+'</span>'+
      (!mobile&&phase?'<small>準備中</small>':'')+'</a>';
  };
  $('#side-nav').innerHTML=Object.keys(screens).map(id=>navLink(id)).join('');
  $('#bottom-nav').innerHTML=['products','features','risks','settings'].map(id=>navLink(id,true)).join('');
}
function genreSelect() {
  return '<select id="genre-filter">'+option('','すべてのジャンル',!filter.genre)+
    ['priority','extension'].map(group=>'<optgroup label="'+(group==='priority'?'優先ジャンル':'拡張ジャンル')+'">'+
      genres.filter(g=>g.group===group).map(g=>option(g.id,g.name,g.id===filter.genre)).join('')+'</optgroup>').join('')+'</select>';
}
function shortcut() {
  return '<details class="quick"><summary>機能一覧</summary><div class="quick-grid">'+Object.entries(screens).filter(([id])=>id!=='settings').map(([id,[title,,icon,phase]])=>
    '<a href="'+href(id)+'"><span aria-hidden="true">'+icon+'</span> '+title+(phase?'<small>準備中</small>':'')+'</a>').join('')+'</div></details>';
}
function searchLayout() {
  const texts={
    products:['商品提案ナビ','ジャンルから候補を探し、店頭で確認すべき特徴をチェック。','ブランド・商品名・型番・特徴で検索','例： α6000、限定カラー、万年筆'],
    features:['高値要素図鑑','素材や刻印から、調べる価値のある特徴を探せます。','特徴・素材・刻印で逆引き','例： 750、CANONICO、廃盤'],
    risks:['NG要素図鑑','仕入れ前に、状態や規約、利益を損なう条件を確認。','リスクや症状で検索','例： 18KGP、加水分解、液漏れ']
  };
  const [title,desc,label,placeholder]=texts[screen];
  main.innerHTML=hero(title,desc,screen==='products'?'<div class="hero-links">'+routeLink('features','高値要素から探す',{},'button light')+'</div>':'')+
    (screen==='products'?shortcut():'')+
    '<section class="panel filters" aria-label="検索と絞り込み"><label class="query"><span>'+label+'</span><span class="input-wrap"><span aria-hidden="true">⌕</span><input type="search" id="query" value="'+escape(filter.query)+'" placeholder="'+placeholder+'" autocomplete="off"></span></label>'+
    '<div class="filter-grid">'+(screen==='risks'?'<label>リスク区分<select id="level-filter">'+option('','すべて',!filter.level)+levels.map(level=>option(level,level,filter.level===level)).join('')+'</select></label>':
      '<label>ジャンル'+genreSelect()+'</label>')+
    (screen==='products'?'<label>カテゴリ<select id="category-filter"></select></label><label>ブランド<select id="brand-filter"></select></label>':'')+
    '</div><p id="linked-filter"></p></section>'+
    '<div class="list-head"><h2>'+({products:'商品候補',features:'高値要素',risks:'NG要素'}[screen])+'</h2><span id="count" aria-live="polite"></span></div><div id="results"></div>';
  updateProductOptions();
  showLinkedFilter();
  renderResults();
}
function updateProductOptions() {
  if (screen!=='products') return;
  const group=products.filter(p=>!filter.genre||p.genre===filter.genre);
  for (const key of ['category','brand']) {
    const values=[...new Set(group.map(p=>p[key]))].sort((a,b)=>a.localeCompare(b,'ja'));
    if (!values.includes(filter[key])) filter[key]='';
    $('#'+key+'-filter').innerHTML=option('','すべて',!filter[key])+values.map(v=>option(v,v,filter[key]===v)).join('');
  }
}
function showLinkedFilter() {
  const node=$('#linked-filter');
  const entry=filter.feature?featuresById.get(filter.feature):filter.id?(screen==='risks'?risksById:featuresById).get(filter.id):null;
  node.hidden=!entry;
  node.innerHTML=entry?'<span class="badge">'+escape(entry.name)+'</span> <button class="text-button" type="button" data-clear>指定を解除</button>':'';
}
const detail=(title,body)=>'<div><dt>'+title+'</dt><dd>'+body+'</dd></div>';
const textDetail=(title,body)=>detail(title,escape(body));
const external=(url,label,cls='inline-link')=>'<a class="'+cls+'" href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+'</a>';
function featureLinks(ids) {
  return ids.length?ids.map(id=>routeLink('features',featuresById.get(id).name,{id},'pill')).join(' '):'確認用の関連要素なし';
}
function riskLinks(ids) {
  return ids.map(id=>routeLink('risks',risksById.get(id).name,{id},'pill risk-pill')).join(' ');
}
function sourceMarkup(sources) {
  return sources.map(({name,kind,url})=>'<span class="source">'+(kind==='official'?'公式の参照先':'編集資料')+' · '+(url?external(url,name):escape(name))+'</span>').join('');
}
function productCard(p) {
  const feature=featuresById.get(p.featureIds[0]);
  const location=escape(p.location);
  return '<article class="card product"><div class="card-meta"><span class="category">'+escape(p.category)+'</span><span class="badge">参考候補</span></div>'+
    '<header><p class="product-brand">'+escape(p.brand)+'</p><h3>'+escape(p.name)+'</h3><p class="muted model">'+escape(p.model)+'</p></header>'+
    '<p class="reason">'+escape(feature?feature.identify+'。':'品番を照合し、同じ商品・状態の売却実績を探します。')+'</p>'+
    (feature?'<div class="feature-preview"><span class="muted">確認する要素</span>'+featureLinks([feature.id])+'</div>':'')+
    '<dl class="metrics">'+textDetail('直近売却相場','相場未確認')+textDetail('有効実績','0件')+textDetail('仕入れOK上限','未算定')+'</dl>'+
    '<details class="card-details"><summary>店頭のチェック項目</summary><dl>'+
    detail('確認する場所',location)+textDetail('状態チェック',p.checks)+
    (p.featureIds.length>1?detail('その他の関連要素',featureLinks(p.featureIds.slice(1))):'')+detail('関連リスク',riskLinks(p.riskIds))+
    textDetail('商品情報の更新日',p.revisedOn)+textDetail('情報源',p.source.name)+'</dl></details>'+
    external(mercariURL(p),'メルカリで売却済みを検索','button solid')+'</article>';
}
function featureCard(f) {
  const related=products.some(p=>p.featureIds.includes(f.id));
  return '<article class="card guide"><div class="card-meta"><span class="badge feature-badge">高値要素</span><span class="category">'+escape(genresById.get(f.genre).name)+'</span></div>'+
    '<h3>'+escape(f.name)+'</h3><p class="reason">'+escape(f.identify)+'。</p><dl>'+
    textDetail('確認する場所',f.location)+textDetail('価値につながる理由',f.value)+textDetail('注意点',f.caution)+
    detail('類似するNG要素',riskLinks(f.riskIds))+'</dl>'+
    '<details class="card-details"><summary>代表例・出典・検索語</summary><dl>'+textDetail('代表ブランド',f.brands)+
    textDetail('代表商品・型番',f.models)+textDetail('検索キーワード',f.keywords.join('、'))+
    (f.image?detail('参考画像',external(f.image,'参考画像を開く')):'')+
    textDetail('確認すべき販売データ',f.comparison)+detail('情報源',sourceMarkup(f.sources))+
    textDetail('更新日',f.revisedOn)+textDetail('信頼度',f.confidence)+'</dl></details>'+
    (related?routeLink('products','この要素の商品候補へ',{genre:f.genre,feature:f.id}):
      routeLink('products','このジャンルの商品候補へ',{genre:f.genre}))+'</article>';
}
function riskCard(r) {
  const linked=features.filter(f=>f.riskIds.includes(r.id));
  return '<article class="card guide risk"><div class="card-meta"><span class="badge risk-badge level-'+levels.indexOf(r.level)+'">リスク '+r.level+'</span></div>'+
    '<h3>'+escape(r.name)+'</h3><p class="reason">'+escape(r.problem)+'。</p><dl>'+
    textDetail('確認方法',r.location)+textDetail('想定損失',r.loss)+textDetail('回避方法',r.avoid)+
    textDetail('仕入れを再検討できる条件',r.condition)+'</dl><details class="card-details"><summary>関連要素・情報源</summary><dl>'+
    (linked.length?detail('関連する高値要素',featureLinks(linked.map(f=>f.id))):'')+
    detail('情報源',sourceMarkup(r.sources))+'</dl></details></article>';
}
function renderResults() {
  let items,renderer;
  if (screen==='products') {
    items=searchProducts(products,filter.query,filter,features);
    renderer=productCard;
  } else if (screen==='features') {
    items=searchFeatures(features,filter.query,filter.genre).filter(f=>!filter.id||f.id===filter.id);
    renderer=featureCard;
  } else {
    items=searchRisks(risks,filter.query,filter.level).filter(r=>!filter.id||r.id===filter.id);
    renderer=riskCard;
  }
  $('#count').textContent=items.length+'件';
  $('#results').innerHTML=items.length?'<div class="cards">'+items.map(renderer).join('')+'</div>':
    '<section class="panel empty"><h3>一致する候補がありません</h3><p>キーワードを短くするか、絞り込みを解除してください。</p><button class="button" type="button" data-reset>検索条件をリセット</button></section>';
}
function settingsPage() {
  const field=(label,key,max='')=>'<label>'+label+'<input type="number" name="'+key+'" value="'+settings[key]+'" required min="0" '+max+'></label>';
  main.innerHTML=hero('設定・バックアップ','図鑑の表示設定と、次フェーズで使う仕入れ条件を管理します。')+
    (warning?'<p class="error" role="alert">'+escape(warning)+'</p>':'')+
    '<section class="panel settings"><h2>初期設定</h2><form id="settings-form"><div class="filter-grid">'+
    field('販売手数料（%）','fee','max="100" step="any"')+field('仕入れ予算（円）','budget')+field('目標利益（円）','target')+
    '</div><p class="muted">現在は設定の保存に対応しています。利益計算は準備中です。</p><button class="button solid">設定を保存</button></form></section>'+
    '<section class="panel settings"><h2>JSON / CSV バックアップ</h2><p>Phase 1では設定と前回選択したジャンルを保存します。復元すると現在の設定が置き換わります。</p>'+
    '<div class="settings-actions"><button class="button" data-export="json">JSONを保存</button><button class="button" data-export="csv">CSVを保存</button></div>'+
    '<label class="restore">設定を復元<input type="file" id="restore" accept=".json,.csv"></label></section>'+
    '<section class="panel settings"><h2>ホーム画面に追加</h2><p>iPhoneのSafariでアプリを開き、共有メニューから「ホーム画面に追加」を選びます。初回の保存完了後は、オフラインで商品候補と図鑑を閲覧できます。</p><p class="muted">メルカリと公式情報のリンクにはインターネット接続が必要です。</p></section>'+shortcut();
}
const labels={store:'店舗攻略ガイド',research:'商品リサーチ',decision:'仕入れ判定',favorites:'お気に入り',history:'仕入れ実績'};
function navigate() {
  if (location.hash==='#main-content') return;
  const [view,params='']=location.hash.slice(1).split('?');
  screen=Object.hasOwn(screens,view)?view:'products';
  const p=new URLSearchParams(params), id=p.get('id');
  const specified=genresById.has(p.get('genre'))?p.get('genre'):'';
  filter={query:p.get('q')??'',genre:specified||(screen==='products'&&!p.has('genre')?settings.genre:''),
    category:'',brand:'',level:'',feature:featuresById.has(p.get('feature'))?p.get('feature'):'',
    id:(screen==='risks'?risksById:featuresById).has(id)?id:''};
  if (filter.id && screen==='features') filter.genre=featuresById.get(filter.id).genre;
  nav();
  if (screen==='settings') settingsPage();
  else if (planned[screen]) main.innerHTML=hero(labels[screen],'Phase '+screens[screen][3]+'で追加予定')+
    '<section class="panel settings"><h2>準備中</h2><p>'+planned[screen]+'</p>'+routeLink('products','商品提案ナビに戻る')+'</section>';
  else searchLayout();
  if (warning && screen!=='settings') main.insertAdjacentHTML('afterbegin','<p class="error" role="alert">'+escape(warning)+'</p>');
  window.scrollTo(0,0);
}
function toast(message) {
  $('#status').textContent=message;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$('#status').textContent='',4200);
}
function commit(next) {
  try { settings=saveSettings(localStorage,genres,next); warning=''; return true; }
  catch(error) { toast('保存できませんでした。'+error.message); return false; }
}
function download(format) {
  const csv=format==='csv';
  const text=(csv?'\uFEFF':'')+backup(settings,csv);
  const url=URL.createObjectURL(new Blob([text],{type:csv?'text/csv;charset=utf-8':'application/json'}));
  const anchor=document.createElement('a');
  anchor.href=url;
  anchor.download='resell-scout-settings.'+format;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
document.addEventListener('input',event=>{
  if(event.target.id!=='query') return;
  filter.query=event.target.value;
  renderResults();
});
document.addEventListener('change',async event=>{
  const control=event.target;
  if (control.id==='restore' && control.files.length) {
    const file=control.files[0];
    try {
      const next=restore(await file.text(),genres,/\.csv$/i.test(file.name));
      if (window.confirm('現在の設定をバックアップで置き換えますか？') && commit(next)) {
        settingsPage();
        toast('設定を復元しました。');
      }
    } catch(error) { toast(error.message); }
    finally { control.value=''; }
    return;
  }
  const name={'genre-filter':'genre','category-filter':'category','brand-filter':'brand','level-filter':'level'}[control.id];
  if (!name) return;
  filter[name]=control.value;
  if(name==='genre') {
    filter.id='';
    filter.feature='';
    updateProductOptions();
    if(screen==='products') commit({...settings,genre:filter.genre});
  }
  showLinkedFilter();
  renderResults();
});
document.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if (!button) return;
  if (button.dataset.export) download(button.dataset.export);
  if ('clear' in button.dataset || 'reset' in button.dataset) {
    const reset='reset' in button.dataset;
    Object.assign(filter,reset?{query:'',genre:'',category:'',brand:'',feature:'',id:'',level:''}:{feature:'',id:''});
    if(reset&&screen==='products') commit({...settings,genre:''});
    searchLayout();
    $('#query').focus();
  }
});
document.addEventListener('submit',event=>{
  if(event.target.id!=='settings-form') return;
  event.preventDefault();
  const fields=new FormData(event.target);
  const next={...settings,fee:Number(fields.get('fee')),budget:Number(fields.get('budget')),target:Number(fields.get('target'))};
  if(commit(next)) toast('設定を保存しました。');
});
window.addEventListener('hashchange',navigate);
navigate();

if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{ /* Online use remains available. */ });

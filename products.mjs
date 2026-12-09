const groups = {
beauty: `資生堂|アルティミューン パワライジング セラム|アルティミューン|美容液|discontinued
花王|ビオレUV アクアリッチ ウォータリーエッセンス|アクアリッチ|日焼け止め|discontinued
ロート製薬|メラノCC 薬用しみ集中対策プレミアム美容液|メラノCC|美容液|sealed
資生堂|アイラッシュカーラー|213|美容ツール|
無印良品|携帯用アイラッシュカーラー|携帯用|美容ツール|
CANMAKE|クリーミータッチライナー|01 ディープブラック|アイメイク|limited
KATE|リップモンスター|03 陽炎|リップ|limited
CEZANNE|パールグロウハイライト|01 シャンパンベージュ|ハイライト|limited
DHC|薬用リップクリーム|薬用リップクリーム|リップ|sealed
キュレル|潤浸保湿 フェイスクリーム|潤浸保湿|クリーム|sealed`,
camera: `Canon|EOS Kiss X7|EOS Kiss X7|デジタル一眼レフ|mount,accessory
Canon|EOS M100|EOS M100|ミラーレス|mount
Canon|EF 50mm F1.8 STM|EF 50mm F1.8 STM|単焦点レンズ|mount
Sony|Cyber-shot DSC-WX350|DSC-WX350|コンパクトカメラ|compact
Sony|α6000|ILCE-6000|ミラーレス|mount,accessory
Panasonic|LUMIX GF7|DMC-GF7|ミラーレス|mount
OLYMPUS|PEN Lite E-PL7|E-PL7|ミラーレス|mount
FUJIFILM|チェキ instax mini 12|instax mini 12|インスタントカメラ|accessory
Nikon|FM2|FM2|フィルムカメラ|film
RICOH|GR III|GR III|コンパクトカメラ|premium`,
appliance: `Panasonic|ヘアードライヤー ナノケア|EH-NA0J|ドライヤー|upper
Panasonic|エチケットカッター|ER-GN11|美容家電|unused
BRAUN|シェーバー シリーズ3|310s|美容家電|parts
PHILIPS|ソニッケアー 3100シリーズ|3100シリーズ|美容家電|parts
BALMUDA|The Pot|K07A|電気ケトル|upper
象印|電気ケトル|CK-DA08|電気ケトル|unused
T-fal|ジャスティン プラス|ジャスティン プラス|電気ケトル|unused
Iwatani|ミルサー|ミルサー|調理家電|parts
山善|サーキュレーター|サーキュレーター|空調家電|upper
アイリスオーヤマ|布団クリーナー|IC-FAC2|掃除家電|parts`,
stationery: `PILOT|万年筆 カクノ|カクノ|万年筆|edition
PILOT|万年筆 キャップレス|キャップレス|万年筆|nib
プラチナ万年筆|プレピー|プレピー|万年筆|edition
ぺんてる|グラフギア1000|PG1015|シャープペン|edition
ぺんてる|スマッシュ|Q1005|シャープペン|edition
三菱鉛筆|クルトガ ダイブ|クルトガ ダイブ|シャープペン|edition
LAMY|サファリ 万年筆|safari|万年筆|edition
ZEBRA|サラサグランド|サラサグランド|ボールペン|refill
キングジム|テプラ PRO|SR170|ラベルライター|edition
セーラー万年筆|プロフィット21|プロフィット21|万年筆|nib`,
home: `iwaki|パック＆レンジ|パック＆レンジ|保存容器|legacy
野田琺瑯|ホワイトシリーズ レクタングル深型|WRF-M|保存容器|material
OXO|クリアサラダスピナー 小|サラダスピナー|調理器具|legacy
HARIO|V60 透過ドリッパー 02|V60 02|コーヒー器具|material
Kalita|ウェーブドリッパー|185|コーヒー器具|material
THERMOS|真空断熱タンブラー|JDI-400|食器|legacy,material
iittala|ティーマ プレート 17cm|Teema|食器|tableware
ARABIA|パラティッシ プレート 21cm|Paratiisi|食器|tableware
柳宗理|ステンレスボール 19cm|ステンレスボール|調理器具|material
山崎実業|ポリ袋エコホルダー|tower 6787|収納用品|legacy`,
hobby: `タカラトミー|トミカ 日産 スカイライン GT-R（BNR34）パトロールカー|No.1|ミニカー|retired
タカラトミー|プラレール E5系新幹線はやぶさ|プラレール|鉄道玩具|sealed
BANDAI SPIRITS|HGUC RX-78-2 ガンダム|HGUC 191|プラモデル|sealed,edition
BANDAI SPIRITS|EG RX-78-2 ガンダム|ENTRY GRADE|プラモデル|character
LEGO|クラシック 黄色のアイデアボックス〈スペシャル〉|10698|ブロック|sealed
LEGO|クリエイター 3in1 深海生物|31088|ブロック|retired
エポック社|はじめてのシルバニアファミリー|DH-08|ドールハウス|sealed
任天堂|Nintendo Switch Proコントローラー|HAC-013|ゲーム周辺機器|sealed
KATO|Nゲージ 直線線路 248mm|20-000|鉄道模型|sealed
カワダ|ナノブロック 東京タワー|NBH_090|ブロック|retired`,
apparel: `Levi’s|501 オリジナルフィット ジーンズ|501|デニム|vintage
Champion|リバースウィーブ スウェット|Reverse Weave|スウェット|vintage
UNIQLO|カシミヤクルーネックセーター|カシミヤ|ニット|animal`,
bags: `COACH|ローグ|Rogue|バッグ|model,accessories
LONGCHAMP|ル プリアージュ|Le Pliage|バッグ|model
PORTER|タンカー|TANKER|バッグ|model,accessories`,
watch: `SEIKO|セイコー 5スポーツ|5 Sports|腕時計|movement,bracelet
CITIZEN|アテッサ|ATTESA|腕時計|titanium
ORIENT|オリエント バンビーノ|Bambino|腕時計|movement`
};
const notes = {
  beauty:['外箱と本体底面','使用期限、容量・色番、開封・保管状態、正規品、出品条件','terms,counterfeit'],
  camera:['底面銘板・電池室・レンズ表記','型番、撮影動作、曇り・カビ、液晶、電池・充電器','untested,leak'],
  appliance:['本体の銘板・電源部・付属品','製造年、動作、電源、付属品、バッテリー、リコール','untested,recall'],
  stationery:['軸の刻印・ペン先・箱ラベル','品番、芯径、限定仕様、固着、漏れ、欠品','appearance,leak'],
  home:['裏印・底面・ふた・箱ラベル','サイズ、素材、欠け、ひび、梱包後の重量','shipping,missing'],
  hobby:['箱の型番・版権表示・パーツ表','版、正規品、未開封、箱、部品、限定特典','counterfeit,missing'],
  apparel:['品質表示・内タグ・内側の縫い目','素材混率、実寸、虫食い、縮み、劣化、刺繍','cashmere-touch,hydrolysis'],
  bags:['内タグ・角・金具・ファスナー','型番、内装、ベタつき、擦れ、動作、付属品','counterfeit,hydrolysis'],
  watch:['裏ぶた・文字盤・留め具','型番、材質、稼働、整備歴、余りコマ、真贋','plated,untested']
};
export const products = Object.entries(groups).flatMap(([genre,block])=>block.split('\n').map((row,index)=>{
  const [brand,name,model,category,keys]=row.split('|');
  const [location,checks,riskIds]=notes[genre];
  return {id:genre+'-'+(index+1),genre,brand,name,model,category,location,checks,
    riskIds:riskIds.split(','),featureIds:keys.split(',').filter(Boolean).map(key=>genre+'-'+key),
    reference:true,revisedOn:'2026-12-06',source:{kind:'editorial',name:'Resell Scout 参考商品マスター'},
    identifiers:{jan:[],tags:[],aliases:[]}};
}));

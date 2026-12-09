export const genres = [
  ['beauty','化粧品・美容用品'], ['camera','カメラ・撮影用品'], ['appliance','小型家電'],
  ['stationery','文房具・事務用品'], ['home','キッチン・生活雑貨'], ['hobby','ホビー・おもちゃ'],
  ['apparel','古着・アパレル'], ['bags','バッグ・財布'], ['watch','腕時計']
].map(([id,name],index)=>({id,name,group:index<6?'priority':'extension'}));

const editorial = {kind:'editorial', name:'Resell Scout 編集チェックガイド'};
const mercari = {kind:'official', name:'メルカリの禁止出品物', url:'https://help.jp.mercari.com/guide/articles/259/'};
const sources = {
  fabric:{kind:'official',name:'Vitale Barberis Canonico 公式',url:'https://vitalebarberiscanonico.com/collection/suit/'},
  safety:{kind:'official',name:'消費者庁 リコール情報サイト',url:'https://www.recall.caa.go.jp/'},
  hallmark:{kind:'official',name:'松戸市 貴金属製品のホールマーク',url:'https://www.city.matsudo.chiba.jp/kurashi/syouhiseikatu/shouhiseikatsu_c/jyouhou/hallmark.html'},
  vintageColor:{kind:'official',name:'iittala 公式',url:'https://www.iittala.com/'}
};
const details = {
beauty: `limited|限定カラー・限定パッケージ|外箱・本体底面|色番・容量・限定版名を照合|同名の通常版と探している購入者が異なる場合がある|KATE、CANMAKE|リップモンスター、クリーミータッチライナー|限定色,限定パッケージ,limited edition|外箱だけの差や開封後の品質に注意|counterfeit|同じ色番・容量・開封状態
discontinued|廃盤・リニューアル前|外箱の品番と成分欄|公式カタログで旧版と現行版を照合|旧処方や容器を指定する需要が残る場合がある|資生堂、花王|アルティミューン、ビオレUV|廃盤,生産終了,旧版,discontinued|使用期限・保管状態・再販の有無を確認|terms|同じ世代・容量・期限・残量
sealed|未開封品|外箱の封・容器の密封部|元の封が残り、貼り直しや漏れがないかを見る|保存と使用状態を説明しやすい場合がある|DHC、キュレル|薬用リップクリーム、潤浸保湿 フェイスクリーム|未開封,未使用,sealed,NIB|封があっても期限や保管状態を確認|leak|同じ製品・容量・封の状態`,
camera: `mount|マウントと明るい単焦点|レンズ鏡筒・マウント|開放F値・焦点距離・マウント表記を読む|対応ボディを持つ購入者が特定の仕様を探すことがある|Canon、Nikon、Sony|Canon EF 50mm F1.8 STM|単焦点,prime,EF,F1.8,マウント,人気マウント|同名の別マウント、カビ、曇り、バルサム切れに注意|untested|同じマウント・レンズ状態・付属品
compact|生産終了のコンパクトカメラ|底面の銘板・電池室|型番末尾まで合わせて撮影とズームを確認|代替機の少ない機能を探す需要が残る場合がある|Sony、Nikon|DSC-WX350、COOLPIX A100|廃盤,生産終了,コンデジ,compact|電池室の腐食や液晶の不具合を確認|leak|同型番・動作状態・付属品
accessory|純正アクセサリー|充電器・バッテリーの銘板|型番と対応機種をメーカー資料で照合|指定機種の補修・予備を探す需要がある場合がある|Canon、Sony|Canon LC-E17|純正,OEM,充電器,バッテリー|模倣品や膨張に注意|missing|同品番・動作とセット内容
premium|高級コンパクト・オールドレンズ|銘板・鏡筒・レンズ内|型番と世代、開放F値、光学状態を照合|携帯性や描写の違いを理由に型番指定で探す人がいる場合がある|RICOH、Canon|GR III、FDレンズシリーズ|高級コンパクト,オールドレンズ,vintage lens,GR III|オールドレンズはカビ・曇り・バルサム切れに注意|untested|同型番・実写・光学状態・付属品
film|フィルムカメラ|巻き上げ部・電池室・ファインダー|型番を照合し、シャッターと巻き戻しを確認|操作性やレンズを指定する買い手がいる場合がある|Olympus、Nikon|OLYMPUS PEN EE-3、Nikon FM2|フィルム,film camera,オールド|空シャッターだけで実写の状態は判定できない|untested|同じ型番と露出・実写確認の範囲`,
appliance: `upper|上位・生産終了モデル|底面の銘板・説明書|製造年と型番を仕様表で比較|現行品と異なる機能や容量に需要が残る場合がある|Panasonic、BALMUDA|EH-NA0J、The Pot K07A|上位モデル,廃盤,生産終了,flagship|リコール、異音、バッテリー、電源コードを確認|recall|同型番・製造年・動作状態
parts|純正付属品・交換パーツ|部品の刻印・アダプターの銘板|部品番号と対応本体を照合|本体の修理や補充に合う部品を買いたい人がいる|Panasonic、BRAUN|BRAUN Series 3 32B|純正,交換用,部品,OEM|外見が似た非互換品に注意|missing|同じ部品番号・使用状態・同梱物
unused|未使用・限定色|箱ラベル・内袋|型番と色、封の状態、内容物を確認|使用感や色によって需要が分かれる場合がある|象印、Panasonic|CK-DA08、ナノケア|未使用,限定カラー,unused|未使用表示でも古いバッテリーや保証条件を確認|untested|同じ型番・色・動作確認と保証`,
stationery: `nib|金ペン先|ペン先・キャップ・軸|14K・18K等の表示と公式仕様を照合|書き味、ペン先の太さ、交換可能性で選ばれる場合がある|PILOT、セーラー万年筆|キャップレス、プロフィット21|金ペン,14K,18K,nib,高級筆記具|金色の鋼ペン先、刻印の偽装、先端の曲がりに注意|appearance|同じペン先仕様・字幅・動作
edition|廃盤モデル・限定カラー|軸の品番・付属箱|色名、発売時期、芯径を比較|指定色や旧型を収集する需要がある場合がある|ぺんてる、LAMY|スマッシュ Q1005、safari|廃盤,限定色,コラボ,discontinued|再販品や別色、名入れ、固着を確認|weak-sales|同じ型番・色・刻印・付属品
refill|生産終了の替芯・旧型|替芯の軸とパッケージ|替芯の品番と乾燥・固着を確認|特定の筆記具に適合する補充品を探す需要がある場合がある|PILOT、ZEBRA|フリクション替芯、サラサ替芯|替芯,旧型,廃盤,refill|例示のシリーズ全体が廃盤という意味ではない。使用可能性を確認|leak|同一替芯品番・セット本数・保存状態`,
home: `tableware|廃盤シリーズ・限定色・生産国|食器の裏印・箱|裏印、色番号、サイズ、生産国をメーカー資料と照合|揃いの食器を補充する指名需要がある場合がある|iittala、ARABIA|ティーマ、パラティッシ|廃盤,限定色,北欧,裏印,made in|ブランド名だけで産地を推測せず、欠けと送料を確認|shipping|同じ色・寸法・枚数・状態
material|材質とシリーズの一致|底面・刻印・説明書|素材とメーカー型番を確認|耐熱性・重さなどの機能を指定する需要がある場合がある|野田琺瑯、柳宗理|ホワイトシリーズ WRF-M、ステンレスボール|琺瑯,ホーロー,ステンレス,material|焦げ、剥離、ひび、食品に触れる部分の衛生に注意|appearance|同材質・サイズ・欠け・付属品
legacy|旧モデルと交換部品|本体底面・ふた・パッキン|本体と部品の品番、適合サイズを確認|同型を継続利用する購入者がいる場合がある|THERMOS、iwaki|真空断熱タンブラー JDI-400、パック＆レンジ|旧モデル,廃盤,パッキン,parts|後継品との互換性・洗浄状態に注意|missing|同じ型番・点数・部品の組み合わせ`,
hobby: `edition|初回・イベント限定版と特典|箱の識別番号・封入一覧|通常版のJANや特典内容と照合|版や特典を指定する収集需要がある場合がある|BANDAI SPIRITS、タカラトミー|HGUC、トミカ|初回限定,イベント限定,特典,exclusive,first edition|例示のシリーズ全体が限定という意味ではない。再販を確認|missing|同じ版・特典・未開封状態
retired|絶版・旧パッケージ|箱の品番・セット番号|型番、車種や成形色、箱の世代を照合|特定セットや旧箱に指名需要が残る場合がある|LEGO、タカラトミー|LEGO 31088、トミカ No.1 日産スカイライン GT-R パトロールカー|絶版,廃盤,旧箱,retired|同じシリーズ番号に別製品がある場合や再販に注意|weak-sales|同じセット番号・箱・部品の有無
sealed|未開封・パーツ未使用|箱の封・内袋・ランナー|封の状態とパーツ表を確認|内容物の欠品や使用感の不確実性が少ない場合がある|エポック社、BANDAI SPIRITS|はじめてのシルバニアファミリー DH-08、HGUC 191|未開封,未組立,ランナー,sealed|外箱だけで未開封や正規品を断定しない|counterfeit|同型番・封の状態・箱の損傷
character|キャラクター・限定成形色|版権表示・箱ラベル|キャラクター名、版権表示、カラー名を含めて検索|購入者が特定のキャラクターや配色で探す場合がある|BANDAI SPIRITS、タカラトミー|ENTRY GRADE RX-78-2 ガンダム、トミカ|キャラクター,限定カラー,成形色,character|版権表示だけで正規品を確定しない|counterfeit|同キャラクター・同版・色・部品`,
apparel: `animal|カシミヤ・モヘア・アルパカ|洗濯表示付近の品質表示|各素材の混率と部位を読む|触感や保温性を重視する購入者が素材で探す場合がある|UNIQLO、Loro Piana|カシミヤセーター|カシミヤ,カシミア,cashmere,モヘア,mohair,アルパカ,alpaca|混率・虫食い・縮みを確認|cashmere-touch|同素材混率・実寸・毛玉や穴の状態
textile|シルク・レーヨン|品質表示と裏地|表地と裏地の混率を分けて読む|落ち感や肌触りを重視する買い手が素材で探す場合がある|UNIQLO、無印良品|シルクスカーフ、レーヨンシャツ|シルク,silk,レーヨン,rayon,viscose|変色、縮み、洗濯表示を確認|appearance|同じ混率・品目・実寸・状態
fabric|高級生地メーカーのタグ|ジャケットの内胸・スーツの品質表示|織元ラベルと服のブランド・表地混率を別々に記録|織元や生地の手触りを指定する購入者がいる場合がある|Ermenegildo Zegna、VITALE BARBERIS CANONICO、Loro Piana、REDA、FRATELLI TALLIA DI DELFINO|ジャケット、スーツの生地ラベル|CANONICO,VBC,カノニコ,ゼニア,Zegna,ロロピアーナ,REDA,レダ,TALLIA DI DELFINO|織ネームだけで別注や服の製造元は断定できない。名入れと実寸を確認|appearance|服のブランド・生地・実寸・ネーム刺繍の有無
outdoor|GORE-TEXと防水仕様|内側の織ネーム・シーム|タグと品番を照合し、シームテープと裏地の剥離を確認|防水透湿仕様を指定する需要がある場合がある|THE NORTH FACE、mont-bell|クライムライトジャケット、ストームクルーザー|GORE-TEX,GORE TEX,ゴアテックス,GTX|モデル年による素材の違い、加水分解、補修を確認|hydrolysis|同型番・素材世代・サイズ・シーム状態
vintage|USA製・旧タグ・別注・希少ディテール|内タグ・縫い目・裏面の刻印|製造国、タグ、品番と縫製仕様を組み合わせて確認|同型の特定年代や限定仕様を選ぶ需要がある場合がある|Levi’s、Champion|501、Reverse Weave|USA製,made in USA,旧タグ,vintage,別注,コラボ|タグひとつで年代や別注を確定しない。復刻・補修・実寸に注意|counterfeit|同年代・型・サイズ・状態・復刻の区別`,
bags: `leather|本革と素材の状態|内側の品質表示・端部|素材表記と製品情報を照合し、角と内装を確認|素材や手入れのしやすさを重視する購入者がいる|genten、土屋鞄製造所|genten トスカ、土屋鞄 トーンオイルヌメ|本革,革,leather,レザー,牛革|本革や金色金具だけで高額とは限らない|appearance|同じ型・素材・角擦れ・内装状態
model|モデル固有の金具・型番・廃盤色|内タグ・ファスナー引手・裏面|型番、縫製、金具位置と公式の商品画像を比較|同じモデルの特定色や廃盤仕様を探す場合がある|COACH、PORTER|COACH Rogue、PORTER TANKER|金具,特殊金具,人気モデル,型番,製造番号,ラウンドファスナー,限定色,廃盤,hardware|製造番号の有無だけで正規品を判断しない。ベタつきに注意|counterfeit|同型番・サイズ・色・ストラップ仕様
accessories|純正付属品・モデル固有の意匠|内ポケット・留め具・付属袋|ショルダー、チャーム、タッセル等の有無を照合|本来の使い方や外観を重視する購入者が比較する場合がある|COACH、LONGCHAMP|COACH Rogue、ル プリアージュ|付属品,ストラップ,タッセル,ロゴ,accessories|保存袋の有無だけで真贋や相場を判断しない|missing|同型の付属品・ファスナーの動作・内側の状態`,
watch: `hallmark|18K・750などの品位刻印|裏ぶた・ケース内側・留め具|750は金含有比率75％を示す品位表示の可能性。刻印の部位とケース全体の仕様を照合|確認済みの貴金属素材は比較条件に影響する|OMEGA、SEIKO|金無垢ケースの仕様を公式資料で確認できるモデル|750,18K,K18,18金,金無垢,hallmark|刻印だけで本物や金含有量を確定しない。GPは金メッキ、GFは金張りを示す表記|plated|同型番・ケース材質・ムーブメント・稼働状態
movement|機械式ムーブメント|裏ぶたの型番・型番資料|型番から自動巻き・手巻き・クォーツを区別|ムーブメントや整備性を指定する需要がある場合がある|SEIKO、ORIENT|セイコー 5スポーツ、オリエント バンビーノ|機械式,自動巻き,手巻き,mechanical,automatic|不動・日差・修理費・部品交換歴を確認。店頭で無断で開けない|untested|同型番・稼働状態・整備履歴
titanium|チタンケース・限定文字盤|裏ぶたの刻印・文字盤・保証書|材質、文字盤色、限定番号、型番を資料と照合|重量や色を理由に特定仕様を探す場合がある|CITIZEN、CASIO|アテッサ、OCEANUS|チタン,titanium,限定,廃盤,dial|シリーズ全体の材質を推定しない。文字盤の交換歴にも注意|counterfeit|同じ型番・材質・文字盤・付属品
bracelet|純正ブレスレット・余りコマ|クラスプ内側・付属箱|ブレスの品番とラグ・コマの寸法、腕周りを確認|サイズ調整や純正状態を求める購入者がいる|SEIKO、OMEGA|セイコー 5スポーツ、シーマスター|純正ブレス,余りコマ,bracelet,box papers|純正表記は刻印と資料を照合し、伸びや留め具の状態を確認|missing|同型の純正ブレス、余りコマ数、箱・保証書`
};

const extraSources = {
  'beauty-sealed':[mercari],'beauty-discontinued':[mercari],
  'appliance-upper':[sources.safety],
  'apparel-fabric':[sources.fabric],'watch-hallmark':[sources.hallmark],
  'home-tableware':[sources.vintageColor]
};
export const features = Object.entries(details).flatMap(([genre,text])=>text.split('\n').map(row=>{
  const [key,name,location,identify,value,brands,models,keywords,caution,riskId,comparison]=row.split('|');
  const id=genre+'-'+key;
  return {id,genre,name,location,identify,value,brands,models,keywords:keywords.split(','),
    caution,riskIds:[riskId],comparison:comparison+'が一致する最近の売却実績と販売中の競合',
    sources:[editorial,...(extraSources[id]??[])],revisedOn:'2026-12-06',
    confidence:'目視確認の手掛かり・相場未検証',image:null};
}));

const riskRows = `appearance|高級素材に見えるだけ|中|素材と外観が一致しないことがある|品質表示、型番、メーカー資料|安価な素材を割高に買う|見た目を理由に価格を上乗せしない|素材と型番を照合し、同じ仕様の実績が揃う|金色,見た目,合皮,imitation
cashmere-touch|カシミヤタッチ|中|触感の表現だけでカシミヤ混率は分からない|洗濯タグの混率表示|カシミヤ製品の実績を当てはめてしまう|実際の素材名で相場を検索|素材と状態が一致する商品の価格でも利益が出る|カシミヤ風,cashmere touch,カシミアタッチ
plated|18KGP・18KGF|中|GPは金メッキ、GFは金張りの表記で金無垢と区別する|刻印の末尾、刻印がある部位、型番資料|金無垢の実績で上限を過大評価する|同じ表面処理と型番の実績を確認|材質の表示が確認でき、同じ仕様の実績で利益が出る|GP,GF,18KGP,18KGF,金メッキ,金張り,gold plated,gold filled
counterfeit|偽物・出所不明|見送り|見た目やシリアルだけで正規品と判断できない|公式仕様、刻印、由来、付属書類|返品・出品削除・資金の損失|確証が持てない間は候補から外す|正規品である根拠を確認し、出品条件を満たす|偽物,模倣品,真贋,counterfeit
untested|動作未確認・ジャンク|高|動作範囲と故障箇所が不明|通電だけか、主要機能まで試験したか|修理費や返品で赤字になる|動作を確認できる商品を優先|同じ動作状態の実績と修理費を把握し、販売可能性を確認|ジャンク,不動品,未確認,junk,untested
hydrolysis|加水分解・内装のベタつき|高|素材や接着部が劣化している場合がある|裏地、靴底、シーム、コーティング|使用中の破損と返品|触感・粉吹き・剥離を確認|劣化が確認されず、同じ状態の実績が揃う|ベタベタ,粉吹き,剥離,hydrolysis
leak|液漏れ・腐食・インク漏れ|高|内部を傷めている可能性がある|電池室、キャップ、インク部、液体容器の封|通電不能、周辺汚損、返品|腐食と漏れの範囲を確認し、疑わしい物は避ける|漏れ・腐食がなく安全性と動作を確認できる|腐食,インク漏れ,leak,corrosion
missing|重大な付属品の欠品|高|使用できない、またはセットとして売れない|公式の同梱一覧と現物|買い足し費用や販売価格下落|代替部品の価格と入手性を先に確認|必要品を揃える費用を引いて利益が出る|付属品欠品,パーツ欠品,missing parts
shipping|送料が利益を圧迫|中|梱包後の寸法と重さが送料を決める|緩衝材を含む箱の寸法、重量、発送条件|想定以上の送料・破損対応|仕入れ前に発送サイズと梱包費を見積もる|発送と梱包費を入れて目標利益を確保できる|送料,サイズ,重量,shipping
weak-sales|売却実績が少ない|高|観測した件数が少なく価格や需要を判断しにくい|日付が確認できる同条件の売却記録|価格のブレ、長期在庫|別仕様を混ぜず実績の対象期間と件数を確認|直近の同条件実績が足り、価格と競合を比較できる|販売件数,売れない,薄商い,low demand
oversupply|販売中の出品が多い|中|同条件の供給が多いと価格競争が起こりうる|確認日時を揃えた同仕様の販売中出品と価格幅|値下げ・保管期間の長期化|売却実績と販売中の出品を別々に数える|直近実績と競合価格を確認し、保守的な価格でも利益が出る|競合,供給過多,在庫,competition
recall|リコール・安全性未確認|見送り|安全上の問題や販売できない条件があり得る|銘板の品番・製造番号、メーカーと消費者庁の案内|事故、販売停止、返品|対象製品は公式の対応を確認する|公式案内から対象外または適切な対応済みと確認でき、出品条件を満たす|リコール,安全,発火,recall
terms|出品規約・表示の問題|見送り|状態や表示によって出品条件を満たさないことがある|外箱・表示ラベルと公式ルール|出品削除、利用制限、返品|販売前に適用されるルールを確認|出品可否と表示条件を確認できる|規約,禁止,化粧品,期限,policy
minor-wear|軽い擦れ・箱傷|低|使用に支障がなくても相場が変わる場合がある|斜めから光を当てて商品表面と箱を確認|軽微な値下げ、説明不足による返品|写真と説明に傷を残し、同状態で比較する|機能と状態を確認し、傷ありの価格でも目標利益を確保できる|箱傷,擦れ,wear`;
export const risks = riskRows.split('\n').map(row=>{
  const [id,name,level,problem,location,loss,avoid,condition,keywords]=row.split('|');
  return {id,name,level,problem,location,loss,avoid,condition,keywords:keywords.split(','),
    sources:[editorial,...(id==='recall'?[sources.safety]:['counterfeit','terms'].includes(id)?[mercari]:[])]};
});

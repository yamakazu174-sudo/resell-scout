export const storageKey='resell-scout.phase1.settings';
export const defaults={version:1,genre:'',fee:10,budget:3000,target:2000};
const integer = n => Number.isSafeInteger(n)&&n>=0;
export function validate(value,genres) {
  if (value?.version!==1 || typeof value.genre!=='string' ||
    (value.genre && !genres.some(g=>g.id===value.genre)) ||
    typeof value.fee!=='number' || !Number.isFinite(value.fee) || value.fee<0 || value.fee>100 ||
    !integer(value.budget) || !integer(value.target)) throw new Error('バックアップの形式または数値を確認してください。');
  return {version:1,genre:value.genre,fee:value.fee,budget:value.budget,target:value.target};
}
export function readSettings(storage,genres) {
  const saved=storage.getItem(storageKey);
  return saved ? validate(JSON.parse(saved),genres) : {...defaults};
}
export function saveSettings(storage,genres,value) {
  const valid=validate(value,genres);
  storage.setItem(storageKey,JSON.stringify(valid));
  return valid;
}
export function backup(value,csv=false) {
  if (!csv) return JSON.stringify(value,null,2);
  return 'version,genre,fee,budget,target\r\n'+[value.version,value.genre,value.fee,value.budget,value.target].join(',')+'\r\n';
}
export function restore(text,genres,csv=false) {
  text=text.replace(/^\uFEFF/,'');
  if (!csv) return validate(JSON.parse(text),genres);
  const [header,row,...extra]=text.trimEnd().split(/\r?\n/);
  if (header!=='version,genre,fee,budget,target'||!row||extra.length) throw new Error('アプリから保存したCSVを選択してください。');
  const cells=row.split(',').map(cell=>cell.replace(/^"([^"]*)"$/,'$1'));
  if(cells.length!==5||[0,2,3,4].some(i=>!/^\d+(?:\.\d+)?$/.test(cells[i]))) throw new Error('CSVの数値を確認してください。');
  const [version,genre,fee,budget,target]=cells;
  return validate({version:Number(version),genre,fee:Number(fee),budget:Number(budget),target:Number(target)},genres);
}

export const normalize = value => String(value??'').normalize('NFKC').toLocaleLowerCase('ja')
  .replaceAll('廃番','廃盤').replace(/[‐‑‒–—−]/g,'-').replace(/[’‘]/g,"'").trim();

function matches(query, fields) {
  const haystack = normalize(fields.flat().join(' '));
  return normalize(query).split(/[\s,、]+/u).filter(Boolean).every(token=>haystack.includes(token));
}

export function searchProducts(products, query='', filter={}, features=[]) {
  return products.filter(p=>(!filter.genre || p.genre===filter.genre) &&
    (!filter.category || p.category===filter.category) &&
    (!filter.brand || p.brand===filter.brand) &&
    (!filter.feature || p.featureIds.includes(filter.feature)) &&
    matches(query,[p.brand,p.name,p.model,p.category,p.identifiers.aliases,
      ...features.filter(feature=>p.featureIds.includes(feature.id)).map(feature=>[feature.name,...feature.keywords])]));
}
export function searchFeatures(features,query='',genre='') {
  return features.filter(f=>(!genre||f.genre===genre) &&
    matches(query,[f.name,f.keywords,f.brands,f.models,f.location,f.identify]));
}
export function searchRisks(risks,query='',level='') {
  return risks.filter(r=>(!level||r.level===level) && matches(query,[r.name,r.keywords,r.problem,r.location]));
}

export function mercariURL(product) {
  const keywords=[product.brand,product.name];
  if (product.model && !normalize(product.name).includes(normalize(product.model))) keywords.push(product.model);
  return 'https://jp.mercari.com/search?'+new URLSearchParams({status:'sold_out',keyword:keywords.join(' ')});
}

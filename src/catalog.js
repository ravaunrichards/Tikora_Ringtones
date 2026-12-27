import catalog from '../catalog/catalog.json' with { type: 'json' };
export const ringtones=catalog.items;
export function filterRingtones({query='',favorites=[],favoriteOnly=false}={}){const q=query.trim().toLowerCase();return ringtones.filter(x=>(!q||(x.name+' '+x.category+' '+x.id).toLowerCase().includes(q))&&(!favoriteOnly||favorites.includes(x.id)))}

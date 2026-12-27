import catalog from '../catalog/catalog.json' with { type: 'json' };
export const ringtones = catalog.items;
export const ringtoneCatalogVersion = catalog.version;
export function getRingtone(id) { return ringtones.find(item => item.id === id) ?? null; }
export function filterRingtones({ query = '', category = 'All', favorites = [], favoriteOnly = false } = {}) {
 const q = query.trim().toLocaleLowerCase();
 return ringtones.filter(item => (!q || (item.name + ' ' + item.category + ' ' + item.id).toLocaleLowerCase().includes(q)) && (category === 'All' || item.category === category) && (!favoriteOnly || favorites.includes(item.id)));
}

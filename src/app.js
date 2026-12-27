import {filterRingtones,getRingtone} from './catalog.js';
import {previewRingtone,stopRingtone,setPreviewVolume} from './player.js';
import {readPreferences,savePreferences} from './preferences.js';
const $=selector=>document.querySelector(selector);
const list=$('#ringtone-list'),search=$('#search'),favoritesButton=$('#favorites-toggle'),volume=$('#volume'),volumeValue=$('#volume-value'),empty=$('#empty-state');
let preferences=readPreferences(),playingId=null,favoritesOnly=false,playToken=0;
volume.value=String(preferences.volume);volumeValue.value=Math.round(preferences.volume*100)+'%';
function render(){
 const items=filterRingtones({query:search.value,favorites:preferences.favorites,favoriteOnly:favoritesOnly});list.replaceChildren();empty.hidden=items.length!==0;
 for(const item of items){
  const row=document.createElement('article');row.className='tone-card'+(playingId===item.id?' is-playing':'');
  const play=document.createElement('button');play.className='play-button';play.type='button';play.textContent=playingId===item.id?'Ⅱ':'▶';play.setAttribute('aria-label',(playingId===item.id?'Stop ':'Preview ')+item.name);play.addEventListener('click',()=>togglePlayback(item.id));
  const info=document.createElement('div');info.className='tone-info';const name=document.createElement('strong');name.textContent=item.name;const meta=document.createElement('span');meta.textContent=item.category+' · '+item.durationSeconds.toFixed(1)+' sec';info.append(name,meta);
  const wave=document.createElement('div');wave.className='waveform';wave.setAttribute('aria-hidden','true');for(let i=0;i<18;i++){const bar=document.createElement('i');bar.style.setProperty('--h',(18+((i*17+item.id.length*11)%34))+'px');wave.append(bar)}
  const favorite=document.createElement('button');favorite.className='favorite-button';favorite.type='button';const isFav=preferences.favorites.includes(item.id);favorite.textContent=isFav?'♥':'♡';favorite.setAttribute('aria-label',(isFav?'Remove ':'Add ')+item.name+(isFav?' from':' to')+' favorites');favorite.setAttribute('aria-pressed',String(isFav));favorite.addEventListener('click',()=>{const set=new Set(preferences.favorites);if(set.has(item.id))set.delete(item.id);else set.add(item.id);preferences=savePreferences({...preferences,favorites:[...set]});render()});
  const choose=document.createElement('button');choose.className='select-button'+(preferences.selectedId===item.id?' selected':'');choose.type='button';choose.textContent=preferences.selectedId===item.id?'Selected':'Select';choose.addEventListener('click',()=>{preferences=savePreferences({...preferences,selectedId:item.id});render()});
  row.append(play,info,wave,favorite,choose);list.append(row);
 }
 favoritesButton.setAttribute('aria-pressed',String(favoritesOnly));favoritesButton.textContent=favoritesOnly?'♥ Showing favorites':'♡ Favorites only';
}
async function togglePlayback(id){
 if(playingId===id){playToken++;stopRingtone();playingId=null;render();return}
 stopRingtone();playingId=id;const token=++playToken;render();
 try{await previewRingtone(getRingtone(id),{volume:preferences.volume});window.setTimeout(()=>{if(token===playToken&&playingId===id){playingId=null;render()}},getRingtone(id).durationSeconds*1000+100)}
 catch(error){if(token===playToken){playingId=null;render();window.alert(error.message)}}
}
search.addEventListener('input',render);favoritesButton.addEventListener('click',()=>{favoritesOnly=!favoritesOnly;render()});volume.addEventListener('input',()=>{preferences=savePreferences({...preferences,volume:Number(volume.value)});setPreviewVolume(preferences.volume);volumeValue.value=Math.round(preferences.volume*100)+'%'});window.addEventListener('pagehide',stopRingtone);render();

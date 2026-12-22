/* Account-backed favorites with guest storage kept separate. */
(function(){
'use strict';
const A=window.LNBEAuth;
function connect(type,readLocal,writeLocal,render,notice){
 let ids=[], state=A.snapshot(), busy=false;
 function sync(s){
  state=s;
  if(s.mode==='signed-in')ids=s.saved.filter(x=>x.item_type===type).map(x=>x.item_id);
  else if(s.ready&&['guest','unconfigured'].includes(s.mode))ids=readLocal();
  else ids=[];
  render([...ids],s);
 }
 A.subscribe(sync);
 return {
  async toggle(id){
   if(busy)return;
   if(!state.ready||state.pending||state.mode==='loading'||state.mode==='recovery'||state.mode==='error'||(state.mode==='signed-in'&&state.issue)){notice('Account connection unavailable. Try again or reload.');return;}
   busy=true;
   const wanted=!ids.includes(id);
   try{
    if(state.mode==='signed-in'){await A.setSaved(type,id,wanted);notice(wanted?'Saved to your account.':'Removed from your account.');}
    else if(['guest','unconfigured'].includes(state.mode)){const next=wanted?[...ids,id]:ids.filter(x=>x!==id);if(writeLocal(next)){ids=next;render([...ids],state);notice(wanted?'Saved on this device.':'Removed from this device.');}else notice('Unable to save on this device.');}
   }catch(e){notice('Could not save the change. Try again.');}
   finally{busy=false}
  },
  refreshGuest(){if(['guest','unconfigured'].includes(state.mode))sync(state)}
 }
}
window.LNBEFavorites={connect};
})();

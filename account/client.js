/* Shared LnBe account client. Credentials are validated by Supabase; permissions by RLS. */
(function(){
'use strict';
const config=window.LNBE_SUPABASE_CONFIG||{};
let client=null, issue='', user=null, saved=[], ready=false, mode='loading', recovery=false, revision=0, pending=false;
const listeners=new Set();
const snapshot=()=>({client,user,saved:[...saved],ready,mode,issue,recovery,pending});
function emit(){for(const fn of listeners){try{fn(snapshot())}catch(e){console.error('Account UI update failed.')}}}
function validConfig(){try{const url=new URL(config.url);return url.protocol==='https:'&&/^[a-z0-9-]+\.supabase\.co$/.test(url.hostname)&&url.pathname==='/'&&!url.search&&!url.hash&&!url.username&&!url.password&&/^sb_publishable_[A-Za-z0-9_-]+$/.test(config.publishableKey)}catch{return false}}
const unwrap=async p=>{const {data,error}=await p;if(error)throw error;return data};
function clear(){user=null;saved=[]}
async function refresh(){
 if(!client)return snapshot();
 if(pending)return snapshot();
 const current=++revision;
 try {
  const {session}=await unwrap(client.auth.getSession());
  if(current!==revision)return snapshot();
  if(!session){clear();mode='guest';issue='';return snapshot()}
  const result=await unwrap(client.auth.getUser());
  if(current!==revision)return snapshot();
  if(!result.user||result.user.is_anonymous)throw new Error('Account validation failed.');
  if(user?.id!==result.user.id)saved=[];
  user=result.user;mode=recovery?'recovery':'signed-in';
  if(recovery)return snapshot();
  await unwrap(client.rpc('initialize_my_account'));
  const rows=await unwrap(client.from('saved_items').select('item_type,item_id').eq('user_id',user.id));
  if(current===revision){saved=rows||[];issue='';}
 }catch(e){if(current===revision){if(!user){clear();mode='error'}else mode='signed-in';issue='Account data could not be loaded. Retry before saving.';}}
 finally{if(current===revision){ready=true;emit()}}
 return snapshot();
}
const init=(async()=>{
 if(!validConfig()){mode='unconfigured';issue='Account service is not configured yet.';ready=true;emit();return snapshot();}
 if(!window.supabase?.createClient){mode='error';issue='Account service could not load. Check your connection and reload.';ready=true;emit();return snapshot();}
 try{
  client=window.supabase.createClient(config.url,config.publishableKey,{auth:{flowType:'pkce',detectSessionInUrl:true,autoRefreshToken:true,persistSession:true,storageKey:'lnbe-auth-v1'}});
  client.auth.onAuthStateChange((event,session)=>{
   if(event==='PASSWORD_RECOVERY'){recovery=true;mode='recovery';}
   if(event==='SIGNED_OUT'){++revision;clear();recovery=false;issue='';mode='guest';ready=true;emit();return;}
   if(session?.user?.id&&user&&session.user.id!==user.id){++revision;clear();mode='loading';ready=false;issue='';emit();}
   if(['INITIAL_SESSION','SIGNED_IN','USER_UPDATED','PASSWORD_RECOVERY','MFA_CHALLENGE_VERIFIED'].includes(event)){setTimeout(refresh,0);}
  });
  return await refresh();
 }catch(e){clear();mode='error';issue='Account service unavailable.';ready=true;emit();return snapshot();}
})();
async function setSaved(type,id,wanted){
 await init;
 if(mode!=='signed-in'||!user||issue||pending)throw new Error('Account saves are unavailable.');
 if(!['track','album','merchandise'].includes(type)||typeof id!=='string'||!id||id.length>150)throw new Error('Invalid item.');
 const uid=user.id;++revision;pending=true;emit();
 try{
  if(wanted)await unwrap(client.from('saved_items').upsert({user_id:uid,item_type:type,item_id:id},{onConflict:'user_id,item_type,item_id',ignoreDuplicates:true}));
  else await unwrap(client.from('saved_items').delete().eq('user_id',uid).eq('item_type',type).eq('item_id',id));
  if(user?.id!==uid)throw new Error('Session changed.');
  saved=saved.filter(x=>x.item_type!==type||x.item_id!==id);
  if(wanted)saved.push({item_type:type,item_id:id});
 }finally{pending=false;emit()}
}
window.LNBEAuth={init,snapshot,subscribe(fn){listeners.add(fn);fn(snapshot());return()=>listeners.delete(fn)},refresh,setSaved,unwrap,endRecovery(){recovery=false;return refresh()}};
window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
})();

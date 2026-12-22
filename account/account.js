(function(){
'use strict';
const A=window.LNBEAuth, screen=document.getElementById('screen'), status=document.getElementById('status'), page=document.body.dataset.page;
const params=new URLSearchParams(location.search), fragment=new URLSearchParams(location.hash.slice(1));
const callbackError=params.has('error')||params.has('error_code')||fragment.has('error')||fragment.has('error_code');
const hadCode=params.has('code');
let busy=false, view='login', tab='profile', activeUser=null, accountVersion=0, enrollment=null, renderedKey='', lastState;
const fields=['music_updates','tour_updates','merchandise_updates','community_updates'];
const captions=['Music and release updates','Tour updates','Merchandise updates','Echo Nation updates'];
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined&&text!==null)n.textContent=text;if(cls)n.className=cls;return n}
function msg(text='',error=false){status.textContent=text;status.className=error?'error':''}
function button(text,fn,cls='secondary'){const b=el('button',text,cls);b.type='button';b.onclick=()=>run(fn);return b}
function link(text,url,cls='secondary'){const a=el('a',text,cls);a.href=url;return a}
function section(title,copy){screen.replaceChildren(el('h2',title));if(copy)screen.append(el('p',copy,'lead'))}
function box(title,copy){const b=el('section',null,'box');b.append(el('h3',title));if(copy)b.append(el('p',copy));return b}
function field(label,name,type='text',options={}){
 const l=el('label',label,'field'),i=el('input');i.name=name;i.type=type;Object.assign(i,{required:options.required!==false,...options});l.append(i);return l
}
const inputValue=(form,name)=>form.elements[name].value;
function form(parent,items,label,fn){
 const f=el('form',null,'form');f.append(...items);const submit=el('button',label,'primary');submit.type='submit';f.append(submit);f.addEventListener('submit',e=>{e.preventDefault();run(()=>fn(f))});parent.append(f);return f
}
function actions(parent,...nodes){const row=el('div',null,'actions');row.append(...nodes);parent.append(row);return row}
const get=async p=>A.unwrap(p);
const client=()=>A.snapshot().client;
const loginRedirect=new URL('index.html',location.href).href;
const resetRedirect=new URL('reset.html',location.href).href;
function redirect(url){const u=new URL(url);u.search='';u.hash='';return u.href}
function switchView(next){view=next;msg();renderedKey='';draw()}
function publicError(e){const code=e?.code||'';if(code==='invalid_credentials')return 'Email or password is incorrect.';if(code==='email_not_confirmed')return 'Verify your email before signing in.';if(code==='over_email_send_rate_limit'||code==='over_request_rate_limit')return 'Too many requests. Wait a few minutes and try again.';if(code==='weak_password')return 'Choose a stronger password.';if(code==='mfa_verification_failed'||code==='mfa_challenge_expired')return 'Invalid or expired authenticator code. Try a fresh code.';if(code==='reauthentication_needed')return 'Use the password reset email to verify your identity before changing your password.';if(code==='user_already_exists'||code==='email_exists')return 'Unable to create account. If you already registered, try logging in or resetting your password.';return 'The request could not be completed. Try again or check the account configuration.'}
async function run(fn){
 if(busy)return;busy=true;screen.querySelectorAll('button').forEach(b=>b.disabled=true);msg();
 try{await fn()}catch(e){msg(publicError(e),true)}finally{busy=false;screen.querySelectorAll('button').forEach(b=>b.disabled=false);if(lastState&&(lastState.user?.id||null)!==activeUser)draw(true)}
}
function guest(){
 if(page==='staff'){section('Staff access','Sign in with your authorized account, then verify your authenticator.');actions(screen,link('Sign in','index.html','primary'));return}
 if(page==='reset'){section('Reset link required','Return to sign in and request a new password-reset email. Open the link in the same browser where you requested it.');actions(screen,link('Request reset','index.html?view=forgot','primary'));return}
 if(view==='signup'){
  section('Create account','Use an email address you can access. Verify it before accessing the account.');
  form(screen,[field('Email','email','email',{autocomplete:'email',maxLength:254}),field('Password','password','password',{autocomplete:'new-password',minLength:12,maxLength:128}),field('Confirm password','confirm','password',{autocomplete:'new-password',minLength:12,maxLength:128})],'Create account',async f=>{
   const pass=inputValue(f,'password');if(pass!==inputValue(f,'confirm')){msg('Passwords do not match.',true);return}
   await get(client().auth.signUp({email:inputValue(f,'email').trim(),password:pass,options:{emailRedirectTo:redirect(loginRedirect)}}));f.reset();switchView('login');msg('If registration was accepted, check your email for the verification link. Open it in this browser.');
  });actions(screen,button('Already registered? Sign in',()=>switchView('login'),'text-btn'));return
 }
 if(view==='forgot'){
  section('Recover access','Request a password-reset email. Keep this browser open for verification.');
  form(screen,[field('Email','email','email',{autocomplete:'email',maxLength:254})],'Send reset email',async f=>{
   await get(client().auth.resetPasswordForEmail(inputValue(f,'email').trim(),{redirectTo:redirect(resetRedirect)}));f.reset();msg('If this email can receive a reset message, check your inbox. Open the link in this browser.');
  });actions(screen,button('Back to sign in',()=>switchView('login'),'text-btn'));return
 }
 section('Sign in','Access your saved music, wishlist and account settings.');
 form(screen,[field('Email','email','email',{autocomplete:'email',maxLength:254}),field('Password','password','password',{autocomplete:'current-password',maxLength:128})],'Sign in',async f=>{
  await get(client().auth.signInWithPassword({email:inputValue(f,'email').trim(),password:inputValue(f,'password')}));f.reset();await A.refresh();await draw(true);
 });
 actions(screen,button('Forgot password?',()=>switchView('forgot'),'text-btn'),button('Create account',()=>switchView('signup'),'text-btn'));
 screen.append(el('div',null,'rule'));actions(screen,link('Continue browsing','../index.html'));
}
async function signOut(){enrollment=null;await get(client().auth.signOut({scope:'local'}));location.replace('index.html')}
async function dashboard(user){
 const v=++accountVersion;
 section('Your account');screen.append(el('p',user.email||'Verified account','identity'));
 const nav=el('nav',null,'account-nav');nav.setAttribute('aria-label','Account sections');
 for(const [id,title] of [['profile','Profile'],['saved','Saved items'],['security','Security']]){
  const b=button(title,()=>{tab=id;return draw(true)});b.setAttribute('aria-current',String(tab===id));nav.append(b);
 }screen.append(nav);const body=el('div');screen.append(body);
 actions(screen,button('Sign out',signOut),link('Band website','../index.html'));
 const state=A.snapshot();
 if(state.issue){body.append(el('p',state.issue,'lead'),button('Retry',async()=>{await A.refresh();await draw(true)}));return}
 try{
  const [aal,role]=await Promise.all([get(client().auth.mfa.getAuthenticatorAssuranceLevel()),get(client().rpc('get_my_staff_role'))]);
  if(v!==accountVersion||A.snapshot().user?.id!==user.id)return;
  if(aal.currentLevel!=='aal2'&&aal.nextLevel==='aal2'){await challenge(user);return}
  if(role){actions(body,link('Staff access','staff.html','secondary'));}
  if(tab==='profile'){
   const [profile,pref]=await Promise.all([
    get(client().from('profiles').select('display_name').eq('user_id',user.id).maybeSingle()),
    get(client().from('user_preferences').select(fields.join(',')).eq('user_id',user.id).maybeSingle())]);
   if(v!==accountVersion||A.snapshot().user?.id!==user.id)return;
   if(!profile||!pref)throw new Error('Missing account rows');
   const p=box('Profile');body.append(p);
   form(p,[field('Display name','display_name','text',{value:profile.display_name||'',maxLength:50,required:false,autocomplete:'nickname'})],'Save profile',async f=>{
     const name=inputValue(f,'display_name').trim()||null;await get(client().from('profiles').update({display_name:name}).eq('user_id',user.id));msg('Profile saved.');
   });
   const prefs=box('Update preferences','Choose which updates interest you. This stores your preferences; mailing is not connected yet.');body.append(prefs);
   const checks=fields.map((key,i)=>{const l=el('label',null,'check'),c=el('input');c.type='checkbox';c.name=key;c.checked=pref[key]===true;l.append(c,el('span',captions[i]));return l});
   form(prefs,checks,'Save preferences',async f=>{const values=Object.fromEntries(fields.map(k=>[k,f.elements[k].checked]));await get(client().from('user_preferences').update(values).eq('user_id',user.id));msg('Preferences saved.');});
  }else if(tab==='saved'){renderSaved(body,state)}
  else await security(body,user,aal,v);
 }catch(e){if(v===accountVersion){msg(publicError(e),true);body.append(button('Retry',()=>draw(true)));}}
}
function itemName(item){
 const albums=window.LNBE_DISCOGRAPHY||[];
 if(item.item_type==='track'){for(const a of albums){const t=a.tracks.find(t=>a.id+':'+t.id===item.item_id);if(t)return t.title}}
 if(item.item_type==='album')return albums.find(a=>a.id===item.item_id)?.title||item.item_id;
 if(item.item_type==='merchandise')return window.LNBE_SHOP?.byId(item.item_id)?.name||item.item_id;
 return item.item_id
}
function renderSaved(body,state){
 const b=box('Saved collection','Saved tracks, albums and merchandise follow your account across devices. Guest saves stay on this browser.');body.append(b);
 if(!state.saved.length)b.append(el('p','Nothing saved yet.'));
 for(const item of state.saved){const row=el('div',null,'item'),name=el('span',itemName(item));name.append(el('small',item.item_type));row.append(name,button('Remove',async()=>{await A.setSaved(item.item_type,item.item_id,false);await draw(true)}));b.append(row)}
 const albumBox=box('Albums');body.append(albumBox);
 for(const a of window.LNBE_DISCOGRAPHY||[]){const row=el('div',null,'item'),yes=state.saved.some(x=>x.item_type==='album'&&x.item_id===a.id);row.append(el('span',a.title),button(yes?'Remove':'Save album',async()=>{await A.setSaved('album',a.id,!yes);await draw(true)}));albumBox.append(row)}
 actions(body,link('Explore music','../index.html#music'),link('Explore merchandise','../shop/index.html'));
}
async function security(body,user,aal,version){
 const email=box('Email address','Changing your email may require confirmation from both addresses.');body.append(email);
 form(email,[field('New email','email','email',{autocomplete:'email',maxLength:254})],'Request email change',async f=>{await get(client().auth.updateUser({email:inputValue(f,'email').trim()},{emailRedirectTo:redirect(loginRedirect)}));f.reset();msg('Check your email for confirmation instructions.')});
 const pwd=box('Password','For security, use a password-reset link to change your password.');body.append(pwd);
 actions(pwd,button('Send password reset email',async()=>{await get(client().auth.resetPasswordForEmail(user.email,{redirectTo:redirect(resetRedirect)}));msg('Check your email. Open the link in this browser.');}));
 const factors=await get(client().auth.mfa.listFactors());if(version!==accountVersion||A.snapshot().user?.id!==user.id)return;
 const verified=(factors.totp||[]).filter(f=>f.status==='verified');
 const m=box('Two-step verification',verified.length?'Authenticator is enabled. Staff access requires a verified second factor.':'Add a TOTP authenticator for stronger account security.');body.append(m);
 for(const factor of verified){
  const row=el('div',null,'item');row.append(el('span',factor.friendly_name||'Authenticator'),button('Remove',async()=>{if(!confirm('Remove this authenticator?'))return;await get(client().auth.mfa.unenroll({factorId:factor.id}));await A.refresh();await draw(true)}));m.append(row);
 }
 if(!verified.length){actions(m,button('Set up authenticator',async()=>{for(const f of factors.all||[]){if(f.factor_type==='totp'&&f.status==='unverified')await get(client().auth.mfa.unenroll({factorId:f.id}));}
  enrollment=await get(client().auth.mfa.enroll({factorType:'totp',friendlyName:'LNBE Authenticator'}));enrollmentScreen();
 },'primary'))}
}
function enrollmentScreen(){
 if(!enrollment)return;
 section('Set up authenticator','Scan the QR with your authenticator app, or enter the setup key manually. Keep this key private.');
 const qr=enrollment.totp?.qr_code;if(typeof qr==='string'&&/^data:image\/svg\+xml[;,]/.test(qr)){const img=el('img',null,'qr');img.src=qr;img.alt='Authenticator setup QR code';screen.append(img)}
 screen.append(el('p',enrollment.totp?.secret||'','secret'));
 form(screen,[field('6-digit code','code','text',{inputMode:'numeric',autocomplete:'one-time-code',pattern:'[0-9]{6}',maxLength:6})],'Verify authenticator',async f=>{await get(client().auth.mfa.challengeAndVerify({factorId:enrollment.id,code:inputValue(f,'code')}));enrollment=null;f.reset();await A.refresh();await draw(true);msg('Authenticator verified.');});
 actions(screen,button('Cancel setup',async()=>{await get(client().auth.mfa.unenroll({factorId:enrollment.id}));enrollment=null;await draw(true)}));
}
async function challenge(user){
 section('Verify your identity','Enter the current code from your authenticator.');
 const factors=await get(client().auth.mfa.listFactors());if(A.snapshot().user?.id!==user.id)return;
 const verified=(factors.totp||[]).filter(f=>f.status==='verified');if(!verified.length){screen.append(el('p','No supported authenticator found. Contact account support.'));actions(screen,button('Sign out',signOut));return}
 const select=el('select');select.name='factor';for(const f of verified){const o=el('option',f.friendly_name||'Authenticator');o.value=f.id;select.append(o)}const l=el('label','Authenticator','field');l.append(select);
 form(screen,[l,field('6-digit code','code','text',{inputMode:'numeric',autocomplete:'one-time-code',pattern:'[0-9]{6}',maxLength:6})],'Verify',async f=>{await get(client().auth.mfa.challengeAndVerify({factorId:f.elements.factor.value,code:inputValue(f,'code')}));f.reset();await A.refresh();await draw(true);});
 actions(screen,button('Sign out',signOut));
}
async function staff(user){
 const v=++accountVersion;section('Staff access','Checking server-authorized role and authentication level…');
 try{
  const [role,secure,aal]=await Promise.all([get(client().rpc('get_my_staff_role')),get(client().rpc('has_secure_staff_access')),get(client().auth.mfa.getAuthenticatorAssuranceLevel())]);
  if(v!==accountVersion||A.snapshot().user?.id!==user.id)return;
  if(role&&aal.currentLevel!=='aal2'&&aal.nextLevel==='aal2'){await challenge(user);return}
  if(secure!==true){section('Access restricted','A server-assigned active staff role and verified MFA are required.');actions(screen,link('Account security','index.html?view=security','primary'),button('Sign out',signOut));return}
  section('Staff console','Your staff access has been verified by Supabase. Publishing and order-management tools have not been connected.');
  screen.append(el('p','Role: '+String(role||'staff').replaceAll('_',' '),'identity'));const b=box('Website management');screen.append(b);actions(b,link('Newsroom','../news.html'),link('Discography','../index.html#music'),link('Merchandise','../shop/index.html'));actions(screen,link('My account','index.html'),button('Sign out',signOut));
 }catch(e){section('Access restricted','Server authorization could not be verified.');actions(screen,link('My account','index.html'),button('Retry',()=>draw(true)))}
}
function recoveryScreen(){
 section('New password','Choose a new password of at least 12 characters.');
 form(screen,[field('New password','password','password',{minLength:12,maxLength:128,autocomplete:'new-password'}),field('Confirm password','confirm','password',{minLength:12,maxLength:128,autocomplete:'new-password'})],'Update password',async f=>{
  if(inputValue(f,'password')!==inputValue(f,'confirm')){msg('Passwords do not match.',true);return}
  await get(client().auth.updateUser({password:inputValue(f,'password')}));f.reset();await get(client().auth.signOut({scope:'local'}));location.replace('index.html?view=updated')
 });actions(screen,button('Cancel and sign out',signOut));
}
async function draw(force=false){
 const state=A.snapshot();lastState=state;
 if(!state.ready){section('Connecting','Checking account session…');return}
 const key=[state.mode,state.user?.id,Boolean(state.issue),state.recovery,view,tab].join('|');
 if(!force&&key===renderedKey)return;renderedKey=key;activeUser=state.user?.id||null;++accountVersion;
 if(state.mode==='unconfigured'||!state.client||state.mode==='error'){section('Account unavailable',state.issue||'Account service could not connect.');actions(screen,button('Retry',()=>location.reload()),link('Back to website','../index.html'));return}
 if(callbackError){section('Link could not be verified','Request a fresh email link and open it in the browser you used for the request.');actions(screen,link('Return to sign in','index.html','primary'));return}
 if(state.recovery&&state.user){try{const aal=await get(client().auth.mfa.getAuthenticatorAssuranceLevel());if(A.snapshot().user?.id!==state.user.id)return;if(aal.nextLevel==='aal2'&&aal.currentLevel!=='aal2'){await challenge(state.user);return}}catch(e){section('Recovery verification unavailable','Retry verification or request a new recovery link.');actions(screen,button('Retry',()=>draw(true)),link('Return to sign in','index.html'));return}recoveryScreen();return}
 if(page==='reset'){guest();return}
 if(!state.user){guest();return}
 if(enrollment){enrollmentScreen();return}
 if(page==='staff')await staff(state.user);else await dashboard(state.user);
}
if(params.get('view')==='forgot')view='forgot';if(params.get('view')==='security')tab='security';if(params.get('view')==='updated')msg('Password updated. Sign in with your new password.');
A.subscribe(s=>{lastState=s;if(!busy)draw().catch(()=>msg('Account could not be loaded.',true))});
A.init.then(async()=>{await draw();if(callbackError||hadCode){const u=new URL(location.href);u.searchParams.delete('code');for(const k of ['error','error_code','error_description'])u.searchParams.delete(k);u.hash='';history.replaceState(null,'',u.pathname+u.search)}});
})();

(function(){
  'use strict';

  var PROFILE_KEY='lf_profile_v1';
  var AUTO_IDS=['f-contact','c-by','fr-by'];
  /* true = 每次登录都强制弹填写窗（已填内容仅作预填）；符合「登录成功第一步必须弹窗」 */
  var FORCE_PROFILE_EVERY_LOGIN=true;

  var PHASE='login';                 /* login | profile | ready */
  var BANNER_KEY='';
  window.__CURRENT_USER__=null;

  /* ---------- 双语词条（中英成对，缺项 t() 会告警） ---------- */
  var Z={
    'who.signed':'当前登录人','who.source':'本人填写','who.name':'姓名','who.dept':'班级',
    'who.tip':'班级与姓名由登录人自行填写，仅保存在本机，不会上传；页面不获取手机号、头像、工号等信息。',
    'who.autofill':'已按登录信息自动带入，可修改','who.refresh':'重新填写 / 切换登录人',
    'who.state.ok':'已登录','who.state.wait':'待填写',
    'gate.title':'登录失物招领','gate.sub':'钉钉、微信或普通浏览器均可直接使用，无需后台授权。',
    'gate.note':'登录后需先填写班级与姓名，两项均为必填；提交后才能使用主页、菜单和其他功能。',
    'gate.btn':'登录并继续','gate.foot':'本应用不连接服务器，登录信息仅保存在当前设备。',
    'gate.apps':'适用于 钉钉 · 微信 · 浏览器',
    'pf.title':'请填写班级和姓名','pf.sub':'两项均为必填，提交后才能进入应用',
    'pf.class':'班级','pf.classPh':'请选择班级','pf.classChoose':'请选择班级','pf.name':'姓名','pf.namePh':'请输入本人姓名',
    'pf.submit':'提交并进入','pf.privacy':'仅保存在本机，不上传、不共享；不获取手机号、头像、工号等信息。',
    'pf.locked':'未完成填写并提交前，无法使用主页、菜单及其他功能。',
    'pf.errBoth':'班级和姓名均为必填，请填写完整','pf.errClass':'请选择班级','pf.errName':'请填写姓名',
    'pf.errTooLong':'输入过长，请精简后再提交','pf.saved':'登录信息已保存'
  };
  var E={
    'who.signed':'Signed in as','who.source':'Self-reported','who.name':'Name','who.dept':'Class',
    'who.tip':'Class and name are entered by the user and stored on this device only. No phone, avatar or staff ID is collected.',
    'who.autofill':'Filled from your sign-in info, editable','who.refresh':'Edit / switch user',
    'who.state.ok':'Signed in','who.state.wait':'Not completed',
    'gate.title':'Sign in','gate.sub':'Works in DingTalk, WeChat or any browser. No backend permission required.',
    'gate.note':'After signing in you must enter your class and name. Both are required before you can use any page, menu or action.',
    'gate.btn':'Sign in & continue','gate.foot':'No server connection. Sign-in info stays on this device.',
    'gate.apps':'DingTalk · WeChat · Browser',
    'pf.title':'Enter your class and name','pf.sub':'Both fields are required before you can continue',
    'pf.class':'Class','pf.classPh':'Select your class','pf.classChoose':'Select your class','pf.name':'Name','pf.namePh':'Your name',
    'pf.submit':'Submit & continue','pf.privacy':'Stored on this device only. No phone, avatar or staff ID is collected.',
    'pf.locked':'Pages, menus and other actions are locked until you submit this form.',
    'pf.errBoth':'Class and name are both required','pf.errClass':'Please select your class','pf.errName':'Name is required',
    'pf.errTooLong':'Input is too long, please shorten it','pf.saved':'Sign-in info saved'
  };
  Object.keys(Z).forEach(function(k){I18N.zh[k]=Z[k];I18N.en[k]=E[k];});

  /* ---------- 样式 ---------- */
  var css=''
   +'.whobar{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #dbe3df;border-left:3px solid #0F6E56;border-radius:12px;padding:10px 12px;margin-bottom:12px}'
   +'.whobar .whotxt{flex:1;min-width:0}'
   +'.whohi{font-size:11px;color:#9aa8a2}'
   +'.whoname{font-size:14px;font-weight:600;color:#1c2b26;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
   +'.whobadge{font-size:10px;border-radius:9px;padding:2px 7px;white-space:nowrap;flex-shrink:0;color:#0F6E56;background:#E1F5EE;border:1px solid #9FE1CB}'
   +'.whobadge.st-wait{color:#BA7517;background:#FFF6E8;border-color:#F2DDB0}'
   +'.mecard{background:#fff;border:1px solid #dbe3df;border-radius:14px;padding:14px;margin-bottom:12px}'
   +'.who-row{display:flex;align-items:center;gap:10px;margin-bottom:10px}'
   +'.who-lg{font-size:16px}'
   +'.who-kv{display:flex;font-size:13px;padding:7px 2px;border-top:1px solid #eef2f0}'
   +'.who-kv b{width:76px;color:#7d8a84;font-weight:400;flex-shrink:0}'
   +'.who-kv span{color:#1c2b26}'
   +'.who-tip{font-size:11px;color:#9aa8a2;margin-top:10px;line-height:1.6}'
   +'.autofill{font-size:11px;color:#0F6E56;margin-top:5px}'
   +'#lf-gate{position:absolute;top:0;left:0;right:0;bottom:0;z-index:2147483647;background:#F2F8F5;display:-webkit-box;display:flex;-webkit-box-align:center;align-items:center;-webkit-box-pack:center;justify-content:center;padding:22px;overflow-y:auto}'
   +'#lf-gate.lf-hidden{display:none}'
   +'.lf-card{width:100%;max-width:360px;background:#fff;border:1px solid #dbe3df;border-radius:20px;padding:24px 20px;box-shadow:0 18px 46px rgba(15,110,86,.16)}'
   +'.lf-logo{width:56px;height:56px;border-radius:18px;background:#0F6E56;color:#fff;font-size:28px;display:flex;align-items:center;justify-content:center;margin-bottom:16px}'
   +'.lf-title{font-size:20px;font-weight:700;color:#1c2b26;margin-bottom:6px}'
   +'.lf-sub{font-size:13px;color:#7d8a84;line-height:1.65;margin-bottom:12px}'
   +'.lf-note{font-size:12px;color:#8a5d0f;background:#FFF6E8;border:1px solid #F2DDB0;border-radius:10px;padding:10px 12px;line-height:1.6;margin-bottom:12px}'
   +'.lf-apps{text-align:center;margin-bottom:6px}'
   +'.lf-apps span{display:inline-block;font-size:11px;color:#0F6E56;background:#E1F5EE;border:1px solid #9FE1CB;border-radius:12px;padding:5px 12px}'
   +'.lf-lockbar{font-size:12px;color:#A32D2D;background:#FCEBEB;border:1px solid #F7C1C1;border-radius:10px;padding:9px 12px;line-height:1.55;margin-bottom:12px}'
   +'.lf-banner{display:none;font-size:12px;color:#A32D2D;background:#FCEBEB;border:1px solid #F7C1C1;border-radius:10px;padding:9px 12px;line-height:1.55;margin-bottom:12px}'
   +'.lf-banner.on{display:block}'
   +'.lf-field{margin-bottom:10px}'
   +'.lf-field label{display:block;font-size:13px;font-weight:600;color:#42544d;margin-bottom:6px}'
   +'.lf-field label em{font-style:normal;color:#c0392b}'
   +'.lf-field input,.lf-field select{width:100%;box-sizing:border-box;border:1.5px solid #dbe3df;border-radius:12px;padding:12px;font-size:15px;color:#1c2b26;background:#fff;outline:none;font-family:inherit;-webkit-appearance:none}'
   +'.lf-field input:focus,.lf-field select:focus{border-color:#0F6E56;box-shadow:0 0 0 3px rgba(15,110,86,.12)}'
   +'.lf-field input.lf-bad,.lf-field select.lf-bad{border-color:#c0392b;background:#FFF7F7}'
   +'.lf-field select{padding-right:36px;background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22%3E%3Cpath fill=%22%235c8377%22 d=%22M0.8 1.2 L11.2 1.2 L6 7.4 Z%22/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;background-size:12px 8px;cursor:pointer;text-overflow:ellipsis}'
   +'.lf-field select:invalid{color:#9aa8a2}'
   +'.lf-err{min-height:16px;font-size:12px;color:#c0392b;margin-top:5px}'
   +'.lf-btn{display:block;width:100%;border:none;border-radius:24px;padding:14px;font-size:16px;font-weight:600;background:#0F6E56;color:#fff;cursor:pointer;font-family:inherit;margin-top:8px}'
   +'.lf-btn:active{opacity:.86}'
   +'.lf-btn:focus{outline:none;box-shadow:0 0 0 3px rgba(15,110,86,.18)}'
   +'.lf-lang{display:flex;gap:8px;justify-content:center;margin-top:12px}'
   +'.lf-lang button{border:1px solid #dbe3df;background:#fff;color:#5c8377;border-radius:14px;padding:4px 12px;font-size:12px;cursor:pointer;font-family:inherit}'
   +'.lf-lang button.on{background:#0F6E56;color:#fff;border-color:#0F6E56}'
   +'.lf-foot{font-size:11px;color:#9aa8a2;line-height:1.6;text-align:center;margin-top:12px}'
   +'.lf-sec{display:none}'
   +'.lf-sec.on{display:block}'
   +'html.lf-lock,body.lf-lock{overflow:hidden}'
   +'html.lf-lock .tabbar,html.lf-lock .fab{pointer-events:none}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  /* ---------- 注入展示位（沿用 V0.4 位置） ---------- */
  var home=document.getElementById('pg-home');
  if(home)home.insertAdjacentHTML('afterbegin',
    '<div class="whobar"><div class="whotxt"><div class="whohi" id="who-hi"></div>'+
    '<div class="whoname" id="who-name"></div></div><span class="whobadge" id="who-badge"></span></div>');
  var me=document.getElementById('pg-me');
  if(me)me.insertAdjacentHTML('afterbegin','<div class="mecard" id="who-me"></div>');
  var cf=document.getElementById('f-contact');
  if(cf)cf.insertAdjacentHTML('afterend','<div class="autofill" id="who-autofill"></div>');

  /* ---------- 门禁 DOM（不透明遮罩，覆盖语言首屏 / 页面 / 菜单 / 弹层） ---------- */
  var phone=document.getElementById('phone');
  var gate=document.createElement('div');
  gate.id='lf-gate';
  gate.innerHTML=
    '<div class="lf-card">'
   +'<div class="lf-sec on" id="lf-sec-login">'
   +'<div class="lf-logo">&#129517;</div>'
   +'<div class="lf-title" id="lf-login-title"></div>'
   +'<div class="lf-sub" id="lf-login-sub"></div>'
   +'<div class="lf-note" id="lf-login-note"></div>'
   +'<div class="lf-apps"><span id="lf-apps"></span></div>'
   +'<button type="button" class="lf-btn" id="lf-login-btn"></button>'
   +'<div class="lf-lang"><button type="button" class="lf-langbtn" data-lang="zh">&#20013;&#25991;</button><button type="button" class="lf-langbtn" data-lang="en">EN</button></div>'
   +'<div class="lf-foot" id="lf-login-foot"></div>'
   +'</div>'
   +'<form class="lf-sec" id="lf-sec-profile" novalidate autocomplete="off">'
   +'<div class="lf-title" id="lf-pf-title"></div>'
   +'<div class="lf-sub" id="lf-pf-sub"></div>'
   +'<div class="lf-lockbar" id="lf-lockbar"></div>'
   +'<div class="lf-banner" id="lf-banner"></div>'
   +'<div class="lf-field"><label for="lfp-class"><span id="lf-lb-class"></span> <em>*</em></label>'
   +'<select id="lfp-class" required autocomplete="off">'
   +'<option value="" id="lfp-class-ph" selected></option>'
   +'<option value="114">114</option><option value="113">113</option><option value="112">112</option>'
   +'<option value="111A">111A</option><option value="111B">111B</option>'
   +'<option value="211">211</option><option value="212">212</option><option value="213">213</option><option value="214">214</option>'
   +'<option value="311">311</option><option value="312">312</option><option value="313">313</option><option value="314">314</option>'
   +'</select>'
   +'<div class="lf-err" id="lf-err-class"></div></div>'
   +'<div class="lf-field"><label for="lfp-name"><span id="lf-lb-name"></span> <em>*</em></label>'
   +'<input id="lfp-name" type="text" maxlength="20" required autocomplete="off">'
   +'<div class="lf-err" id="lf-err-name"></div></div>'
   +'<button type="submit" class="lf-btn" id="lf-submit"></button>'
   +'<div class="lf-lang"><button type="button" class="lf-langbtn" data-lang="zh">&#20013;&#25991;</button><button type="button" class="lf-langbtn" data-lang="en">EN</button></div>'
   +'<div class="lf-foot" id="lf-pf-foot"></div>'
   +'</form>'
   +'</div>';
  phone.appendChild(gate);

  var secLogin=document.getElementById('lf-sec-login');
  var secProfile=document.getElementById('lf-sec-profile');
  var cInput=document.getElementById('lfp-class');
  var nInput=document.getElementById('lfp-name');
  var banner=document.getElementById('lf-banner');

  /* ---------- 班级下拉（固定选项） ---------- */
  function hasClassOption(v){
    for(var i=0;i<cInput.options.length;i++){if(cInput.options[i].value===v)return true;}
    return false;
  }
  function ensureClassOption(v){
    if(!v)return;
    if(!hasClassOption(v)){try{cInput.appendChild(new Option(v,v));}catch(e){}}
    cInput.value=v;
  }

  /* ---------- 工具 ---------- */
  function set(id,v){var el=document.getElementById(id);if(el)el.textContent=v;}
  function cu(){return window.__CURRENT_USER__||{userId:'',name:'',dept:''};}
  function lab(){var u=cu();return u.name||u.dept?((u.dept?u.dept+' ':'')+(u.name||'')):'';}
  function esc2(s){return (typeof esc==='function')?esc(s):String(s||'');}
  function isAuto(el){return el.getAttribute('data-lf-auto')==='1';}
  function makeId(s){var h=5381;for(var i=0;i<s.length;i++){h=((h<<5)+h+s.charCodeAt(i))|0;}return 'u_'+(h>>>0).toString(36);}
  function readProfile(){
    try{var raw=__lsGet(PROFILE_KEY);if(!raw)return null;var o=JSON.parse(raw);
      if(o&&typeof o.name==='string'&&typeof o.dept==='string'&&o.name.trim()&&o.dept.trim())
        return {userId:o.userId||makeId(o.dept+'|'+o.name),name:o.name,dept:o.dept};
    }catch(e){}
    return null;
  }
  function saveProfile(p){try{__lsSet(PROFILE_KEY,JSON.stringify(p));}catch(e){}}

  /* ---------- 门禁渲染 ---------- */
  function renderGate(){
    set('lf-login-title',t('gate.title'));set('lf-login-sub',t('gate.sub'));
    set('lf-login-note',t('gate.note'));set('lf-login-btn',t('gate.btn'));
    set('lf-login-foot',t('gate.foot'));set('lf-apps',t('gate.apps'));
    set('lf-pf-title',t('pf.title'));set('lf-pf-sub',t('pf.sub'));
    set('lf-lockbar',t('pf.locked'));
    set('lf-lb-class',t('pf.class'));set('lf-lb-name',t('pf.name'));
    set('lf-submit',t('pf.submit'));set('lf-pf-foot',t('pf.privacy'));
    set('lfp-class-ph',t('pf.classChoose'));
    nInput.placeholder=t('pf.namePh');
    cInput.setAttribute('aria-label',t('pf.class'));nInput.setAttribute('aria-label',t('pf.name'));
    if(BANNER_KEY)set('lf-banner',t(BANNER_KEY));
    var lang=window.LANG||'zh';
    document.querySelectorAll('.lf-langbtn').forEach(function(b){
      if(b.getAttribute('data-lang')===lang)b.classList.add('on');else b.classList.remove('on');
    });
  }
  function renderWho(){
    var u=cu(),v=lab();
    set('who-hi',t('who.signed'));
    set('who-name',v||'—');
    set('who-autofill',t('who.autofill'));
    var bg=document.getElementById('who-badge');
    if(bg){var ok=PHASE==='ready';bg.textContent=t(ok?'who.state.ok':'who.state.wait');
      bg.className='whobadge'+(ok?'':' st-wait');}
    var card=document.getElementById('who-me');
    if(card)card.innerHTML=
      '<div class="who-row"><div class="whotxt"><div class="whohi">'+esc2(t('who.signed'))+'</div>'+
      '<div class="whoname who-lg">'+esc2(v||'—')+'</div></div>'+
      '<span class="whobadge">'+esc2(t('who.source'))+'</span></div>'+
      '<div class="who-kv"><b>'+esc2(t('who.name'))+'</b><span>'+esc2(u.name||'—')+'</span></div>'+
      '<div class="who-kv"><b>'+esc2(t('who.dept'))+'</b><span>'+esc2(u.dept||'—')+'</span></div>'+
      '<div class="who-tip">'+esc2(t('who.tip'))+'</div>'+
      '<button class="btn sm ghost" style="margin-top:10px;width:100%" onclick="lfReLogin()">'+esc2(t('who.refresh'))+'</button>';
  }
  function fillForms(){
    var v=lab();if(!v)return;
    AUTO_IDS.forEach(function(id){
      var el=document.getElementById(id);
      if(el&&(!el.value||isAuto(el))){el.value=v;el.setAttribute('data-lf-auto','1');}
    });
  }
  function applyUser(p){
    window.__CURRENT_USER__={userId:p.userId,name:p.name,dept:p.dept};
    renderWho();fillForms();
  }

  /* ---------- 阶段切换 / 锁 ---------- */
  function clearBanner(){BANNER_KEY='';banner.textContent='';banner.classList.remove('on');}
  function clearErrs(){
    cInput.classList.remove('lf-bad');nInput.classList.remove('lf-bad');
    set('lf-err-class','');set('lf-err-name','');clearBanner();
  }
  function showBanner(key){BANNER_KEY=key;banner.textContent=t(key);banner.classList.add('on');}
  function focusGate(){
    var el=document.getElementById(PHASE==='profile'?'lfp-class':'lf-login-btn');
    if(el&&document.activeElement!==el){try{el.focus();}catch(e){}}
  }
  function showLogin(){
    PHASE='login';secLogin.classList.add('on');secProfile.classList.remove('on');
    clearErrs();renderGate();renderWho();
    setTimeout(focusGate,30);
  }
  function showProfile(){
    PHASE='profile';secProfile.classList.add('on');secLogin.classList.remove('on');
    clearErrs();renderGate();renderWho();
    setTimeout(focusGate,30);
  }
  function lock(){
    gate.classList.remove('lf-hidden');
    document.documentElement.classList.add('lf-lock');
    document.body.classList.add('lf-lock');
  }
  function unlock(){
    PHASE='ready';
    gate.classList.add('lf-hidden');
    document.documentElement.classList.remove('lf-lock');
    document.body.classList.remove('lf-lock');
    renderWho();
  }
  function syncLangScreen(){
    /* 门禁内已提供中/EN 切换，提交后不再插入语言选择首屏，钉钉与微信流程一致 */
    var ls=document.getElementById('langscreen');
    if(ls)ls.classList.add('off');
    if(typeof applyI18n==='function')applyI18n();
    if(typeof refreshCurrent==='function')refreshCurrent();
  }

  /* ---------- 提交校验（两项必填） ---------- */
  function submitProfile(){
    var cls=cInput.value.trim(),nm=nInput.value.trim();
    clearErrs();
    var missC=!cls,missN=!nm;
    if(missC){cInput.classList.add('lf-bad');set('lf-err-class',t('pf.errClass'));}
    if(missN){nInput.classList.add('lf-bad');set('lf-err-name',t('pf.errName'));}
    if(missC||missN){
      showBanner(missC&&missN?'pf.errBoth':(missC?'pf.errClass':'pf.errName'));
      try{(missC?cInput:nInput).focus();}catch(e){}
      return;
    }
    if(cls.length>30||nm.length>20){showBanner('pf.errTooLong');return;}
    var p={userId:makeId(cls+'|'+nm),name:nm,dept:cls};
    saveProfile(p);applyUser(p);unlock();syncLangScreen();fillForms();
    if(typeof toast==='function')toast(t('pf.saved'));
  }

  /* ---------- 三层限制之二：document 捕获阶段硬拦截 ---------- */
  function insideGate(n){return !!(gate&&n&&(gate===n||gate.contains(n)));}
  var EV=['click','mousedown','mouseup','pointerdown','pointerup','dblclick','contextmenu',
          'touchstart','touchmove','touchend','wheel','keydown','keyup','keypress',
          'submit','input','change','focusin'];
  function block(e){
    if(PHASE==='ready'){
      if(e.type==='input'&&e.target&&AUTO_IDS.indexOf(e.target.id)>=0)
        e.target.setAttribute('data-lf-auto','');   /* 用户手改后不再被自动覆盖 */
      return;
    }
    if(insideGate(e.target))return;
    if(e.cancelable)e.preventDefault();
    e.stopImmediatePropagation();
    if(e.type==='focusin')focusGate();
  }
  EV.forEach(function(type){document.addEventListener(type,block,true);});

  /* ---------- 绑定门禁内交互 ---------- */
  document.getElementById('lf-login-btn').addEventListener('click',function(){showProfile();});
  secProfile.addEventListener('submit',function(e){e.preventDefault();submitProfile();});
  document.querySelectorAll('.lf-langbtn').forEach(function(b){
    b.addEventListener('click',function(){
      window.LANG=b.getAttribute('data-lang');
      try{__lsSet('lf_lang',window.LANG);}catch(e){}
      if(typeof applyI18n==='function')applyI18n();
      renderGate();renderWho();
    });
  });
  [cInput,nInput].forEach(function(el){
    el.addEventListener('input',function(){
      el.classList.remove('lf-bad');
      set(el===cInput?'lf-err-class':'lf-err-name','');
      if(BANNER_KEY){clearBanner();}
    });
  });
  window.lfReLogin=function(){
    var p=cu();ensureClassOption(p.dept||'');nInput.value=p.name||'';
    showProfile();lock();clearErrs();renderGate();
  };
  window.lfRetry=window.lfReLogin;   /* 兼容旧调用名 */

  /* ---------- 三层限制之三：入口函数守卫 + 原函数包装 ---------- */
  function wrap(name,fn){
    var orig=window[name];
    if(typeof orig!=='function')return;
    window[name]=function(){
      if(PHASE!=='ready')return;                 /* 未提交前一律不放行 */
      return fn.call(this,orig,arguments);
    };
  }
  wrap('go',function(orig,a){var r=orig.apply(this,a);fillForms();return r;});
  wrap('openSheet',function(orig,a){var r=orig.apply(this,a);fillForms();return r;});
  wrap('closeSheet',function(orig,a){return orig.apply(this,a);});
  wrap('startApp',function(orig,a){return orig.apply(this,a);});
  wrap('setLang',function(orig,a){return orig.apply(this,a);});
  wrap('pickLang',function(orig,a){return orig.apply(this,a);});
  wrap('showLang',function(orig,a){return orig.apply(this,a);});
  wrap('adminLogin',function(orig,a){return orig.apply(this,a);});
  wrap('doLogin',function(orig,a){return orig.apply(this,a);});
  wrap('resetAll',function(orig,a){return orig.apply(this,a);});
  wrap('delItem',function(orig,a){return orig.apply(this,a);});
  wrap('resetPwd',function(orig,a){return orig.apply(this,a);});
  wrap('openDetail',function(orig,a){return orig.apply(this,a);});
  wrap('submitPub',function(orig,a){
    var before=items().length,r=orig.apply(this,a),arr=items(),uid=cu().userId;
    if(arr.length>before&&uid){arr[arr.length-1].ownerId=uid;saveItems(arr);}
    return r;
  });
  function tagLastClaim(before){
    var c=L('lf_claims'),uid=cu().userId;
    if(c.length>before&&uid){c[c.length-1].ownerId=uid;S('lf_claims',c);}
  }
  wrap('submitClaim',function(orig,a){var b=L('lf_claims').length,r=orig.apply(this,a);tagLastClaim(b);return r;});
  wrap('submitFoundReport',function(orig,a){var b=L('lf_claims').length,r=orig.apply(this,a);tagLastClaim(b);return r;});

  /* 渲染函数不加守卫：门禁层自身与语言切换都要用到 */
  var _applyI18n=window.applyI18n;
  window.applyI18n=function(){var r=_applyI18n.apply(this,arguments);renderWho();renderGate();return r;};
  var _refresh=window.refreshCurrent;
  window.refreshCurrent=function(){var r=_refresh.apply(this,arguments);renderWho();fillForms();return r;};

  /* 「我的」页按登录人自报 userId 归属过滤；原型样本无 ownerId，兼容显示 */
  window.renderMe=function(){
    var arr=items(),claims=L('lf_claims'),uid=cu().userId;
    var mine=arr.filter(function(x){return !x.ownerId?!!x.mine:(!!uid&&x.ownerId===uid);});
    document.getElementById('me-pub').innerHTML=mine.length?mine.map(function(it){
      return '<div class="msg" style="margin-bottom:8px"><b>'+esc2(tr(it.name))+'</b> · '+esc2(tr(it.status))+
        '<div class="t">'+esc2(tr(it.loc))+' · '+ago(it.ts)+' · <a href="javascript:void(0)" style="color:#c0392b" onclick="delItem(\''+it.id+'\')">'+esc2(t('me.del'))+'</a></div></div>';
    }).join(''):'<div style="color:#9aa8a2;font-size:13px">'+esc2(t('me.nopub'))+'</div>';
    var mc=claims.filter(function(c){return !c.ownerId||(!!uid&&c.ownerId===uid);});
    document.getElementById('me-claim').innerHTML=mc.length?mc.map(function(c){
      return '<div class="msg" style="margin-bottom:8px"><b>'+esc2(tr(c.itemName))+'</b> · '+esc2(tr(c.status))+
        (c.code?' · '+esc2(t('me.code'))+' <b>'+c.code+'</b>':'')+
        '<div class="t">'+esc2(tr(c.desc))+'</div></div>';
    }).join(''):'<div style="color:#9aa8a2;font-size:13px">'+esc2(t('me.noclaim'))+'</div>';
    var _b=getPoints(),_l=getLog();
    document.getElementById('pt-bal').textContent=_b;
    document.getElementById('pt-log').innerHTML=_l.length?_l.slice(0,6).map(function(x){
      return '<div style="display:flex;font-size:12px;color:#7d8a84;padding:5px 0;border-bottom:1px solid #f1f4f2"><span style="flex:1">'+esc2(tr(x.reason))+'</span><span style="color:'+(x.delta>=0?'#0F6E56':'#BA7517')+';font-weight:600">'+(x.delta>=0?'+':'')+x.delta+' ✨</span></div>';
    }).join(''):'<div style="font-size:12px;color:#9aa8a2;margin-top:4px">'+(LANG==='en'?'No points yet':'暂未获得闪光点')+'</div>';
  };

  /* ---------- 启动 ---------- */
  if(!window.LANG){window.LANG='zh';try{__lsSet('lf_lang','zh');}catch(e){}}
  var saved=readProfile();
  if(saved&&!FORCE_PROFILE_EVERY_LOGIN){
    applyUser(saved);unlock();syncLangScreen();fillForms();
    return;
  }
  if(saved){ensureClassOption(saved.dept);nInput.value=saved.name;}
  showLogin();          /* 先设 PHASE，立即生效拦截 */
  lock();               /* 再显示不透明遮罩 */
  renderWho();
})();
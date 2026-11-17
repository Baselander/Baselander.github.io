/* ============================================================
   i18n —— 语言字典。所有界面文字都必须在这里定义两种语言，
   缺哪一项都会在控制台报警（见checkI18n）。
   ============================================================ */
var I18N={
zh:{
'app':'失物回家','appsub':'深外高中部 · 失物招领小程序原型 V0.2',
'lg.t':'选择语言','lg.s':'请选择你习惯的语言<br>You can change it later in the top-right corner',
'lg.zh':'简体中文','lg.zhs':'Simplified Chinese','lg.en':'English','lg.ens':'英语',
'lg.go':'开始使用 →','lg.f':'深外高中部 · 失物招领<br>Shenzhen Foreign Languages School',
'ph.search':'描述你捡到或丢失的物品',
'tab.home':'首页','tab.msg':'通知','tab.me':'我的',
'pub.found':'我捡到了（招领）','pub.lost':'我丢了（寻物）',
'pub.privacy':'📷 隐私提醒：照片不要拍到人脸；证件请遮住号码再拍。',
'pub.photoLbl':'照片（自动识别主体颜色与形状）','pub.photoTip':'点击这里，或使用下方按钮添加照片',
'pub.cam':'📷 拍照','pub.lib':'🖼 从图库选择',
'pub.quickLbl':'快速选择物品（一键填名称和分类）',
'pub.nameLbl':'物品名称 *','pub.namePh':'如：蓝色保温杯',
'pub.catLbl':'分类 *','pub.locLbl':'拾获 / 丢失地点 *','pub.locPh':'如：食堂二楼',
'pub.timeLbl':'时间','pub.descLbl':'描述',
'pub.descPh':'识别结果会填在这里，请再补 1-2 个特征（贴纸、挂件、磨损等）',
'pub.contactLbl':'联系方式 *','pub.contactPh':'班级 + 姓名，如：高一3班 李明',
'pub.submit':'提交发布',
'cat.all':'全部','cat.id':'证件类','cat.el':'电子设备','cat.daily':'生活用品',
'cat.book':'书籍文具','cat.other':'其他',
'p.item':'物品','p.color':'颜色','p.place':'地点','p.cat':'分类','p.kw':'关键词',
'p.found':'识别到','p.clear':'清除','p.n':'条结果',
'home.empty':'没有找到匹配的失物<br>换个说法试试，或点上方分类浏览',
'tag.claimed':'已认领','tag.lost':'寻物','tag.found':'招领','tag.back':'物归原主 🎉',
'ago.now':'刚刚','ago.min':'分钟前','ago.hr':'小时前','ago.day':'天前',
'msg.none':'暂无通知',
'me.total':'累计登记','me.done':'已找回','me.rate':'找回率',
'me.myPub':'我的发布','me.myClaim':'我发出的认领',
'me.reload':'📦 重新载入演示样本（14 条）','me.admin':'🔧 管理后台（需口令）',
'me.nopub':'还没有发布过','me.noclaim':'还没有认领记录','me.del':'删除',
'me.recv':'收到','me.claimN':'条认领申请','me.apply':'申请人：','me.pass':'通过认领',
'me.code':'交接码',
'd.back':'‹ 返回','d.cat':'分类','d.floc':'拾获地点','d.lloc':'丢失地点',
'd.time':'时间','d.desc':'描述','d.status':'状态','d.store':'交存位置',
'd.claimBtn':'这是我的，申请认领','d.contactBtn':'我捡到了，联系TA',
'd.solved':'🎉 该物品已认领，物归原主','d.mark':'标记为已解决','d.storeVal':'失物招领驿站 / 德育处（贵重物品）',
'cl.title':'申请认领 · 请描述物品特征',
'cl.note':'为防冒领，请写出<b>只有失主才知道的特征</b>（颜色、内容物、贴纸等）',
'cl.descLbl':'特征描述 *','cl.descPh':'如：蓝色杯身上有一只熊猫贴纸，杯底有划痕',
'cl.byLbl':'你的班级姓名 *','cl.byPh':'如：高一3班 王小红','cl.submit':'提交申请',
'cl.need':'请填写完整','cl.done':'已提交 ✓',
'toast.filled':'已填：','toast.cand':'已按候选填好：','toast.recog':'识别完成：',
'toast.saved':'已填入描述','toast.pub':'发布成功 ✓','toast.need':'请填写名称、地点和联系方式',
'toast.del':'已删除','toast.done':'已标记为解决','toast.seeded':'已载入 14 条演示样本',
'toast.exp':'已导出 JSON','toast.pwd':'口令已更新','toast.pass':'已通过，交接码 ',
'toast.reject':'已驳回','toast.down':'已下架','toast.login':'已进入管理后台',
'toast.logout':'已退出后台','toast.wrongPwd':'口令错误',
'ad.login':'🔧 管理后台登录','ad.loginNote':'仅项目组成员可进入。当前口令已由项目组设定，进入后可在后台修改。',
'ad.pwdLbl':'管理口令','ad.pwdPh':'请输入口令','ad.enter':'进入后台',
'ad.title':'🔧 管理后台','ad.out':'退出',
'ad.all':'全部登记','ad.pend':'待认领','ad.got':'已找回','ad.catDist':'分类分布',
'ad.nodata':'暂无数据','ad.review':'认领审核（待处理','ad.unit':'条）',
'ad.noclaim':'暂无认领申请','ad.pass':'通过认领','ad.rej':'驳回',
'ad.mng':'信息管理（下架 / 删除）','ad.down':'下架（违规）','ad.del':'删除',
'ad.data':'数据与设置','ad.export':'导出数据','ad.chpwd':'修改口令',
'ad.foot':'正式小程序中，后台权限将改为管理员 openid 白名单，口令仅用于原型演示。',
'ch.title':'修改管理口令','ch.p1':'新口令','ch.p1ph':'至少 4 位','ch.p2':'确认新口令','ch.save':'保存',
'ch.short':'口令至少 4 位','ch.diff':'两次不一致',
'rc.color':'主体颜色','rc.bright':'亮度','rc.shape':'主体形状','rc.cands':'类型候选',
'rc.ratio':'构图','rc.size':'尺寸','rc.cover':'占画面约','rc.fill':'把识别结果填入描述',
'rc.mini':'识别基于照片的形状与颜色计算；类型候选仅供参考，请点击确认或从下方完整列表选择。',
'rc.ver':'竖版','rc.hor':'横版','rc.portrait':'（已压缩上传）',
'rc.bright1':'偏亮','rc.bright2':'正常','rc.bright3':'偏暗',
'rc.tip1':'照片光线偏暗，颜色识别可能略有偏差，可在描述里写清实际颜色',
'rc.tip2':'画面色调较素净，可在描述里补充特征细节','rc.tip3':'照片各要素正常',
'sh.nosub':'未识别出明显主体','sh.h':'横向长条状','sh.v':'竖向长条状',
'sh.sq':'近方形 / 圆形','sh.ir':'中等不规则形状',
'sug':'建议补充：',
'mp.sub':'已提交，等待发布者核验（','mp.ok':'你的招领「','mp.ok2':'」已被申请认领并通过，交接码已生成',
'mp.rej':'你提交的认领申请未通过核验（',
'mg.new':'你的招领「白色计算器」有一条新的认领申请，请到后台核验',
'mg.ok':'你发布的寻物「英语词典」已发布成功，有匹配会通知你',
'mg.tip':'提示：证件类与贵重物品请交德育处保管，平台只做登记',
'ch2.code':'交接码','items':'件',
'st.pend':'待审核','st.pass':'已通过','st.rej':'已驳回',
'pt.balLbl':'闪光点余额','pt.balSub':'归还越多，积累越快','pt.exchange':'✨ 闪光点兑换',
'pt.cur':'闪光点余额','pt.title':'闪光点兑换','pt.desc':'用闪光点兑换奖励，激励更多同学归还失物。不做公开排名，只积累、只兑换。',
'pt.redeem':'兑换','pt.notenough':'闪光点不足','pt.ok':'兑换成功 ✓',
'pt.rules':'规则设置（积分分值）','pt.saveRule':'保存规则',
'pt.rdeposit':'发布招领并递交存储柜','pt.rfind':'找到失物并归还','pt.rvolunteer':'志愿者整理','pt.rclue':'提供线索','pub.deposit':'已递交到存储柜（德育处 / 失物招领驿站）','d.foundBtn':'我找到了这件失物','fr.title':'提交「我找到了」','fr.note':'填写你捡到这件失物的信息，提交后由失主 / 管理员确认，确认通过才加分（防刷分）。','fr.byLbl':'你的姓名班级','fr.byPh':'如：高一3班 李明','fr.descLbl':'说明','fr.descPh':'例如：在食堂二楼捡到，已交德育处','fr.submit':'提交','fr.done':'已提交，等待确认 ✓','fr.pend':'待确认','pt.shop':'商品上架管理','pt.addProd':'上架商品','pt.prodName':'商品名称','pt.prodCost':'所需闪光点','pt.prodAdd':'上架','pt.delProd':'下架','pt.noProd':'暂无上架商品，敬请期待','toast.foundOk':'已确认，闪光点已发放 ✨',
'pt.manualAdd':'手工添加闪光点','pt.addVal':'分值（+/-）','pt.addReason':'原因（如：志愿者整理柜子）',
'pt.edeposit':'发布招领并递交存储柜','pt.efind':'找到失物并归还','pt.eVol':'志愿者整理','pt.eClue':'提供线索',
 'del':'删除','pass':'通过认领','reject':'驳回','code':'交接码','ad.edit':'编辑物品','ad.save':'保存','ad.view':'查看/编辑','ad.aeName':'物品名称','ad.aeCat':'类别','ad.aeLoc':'地点','ad.aeDesc':'描述','ad.aeContact':'联系方式','ad.aeStatus':'状态','ad.ledger':'闪光点账本','ad.ledgerLog':'积分明细','ad.clearMsg':'清空通知','ad.msgTitle':'通知消息','ad.noMsg':'暂无通知','ad.ledgerEmpty':'暂无积分记录','toast.saved':'已保存'
},
en:{
'app':'Lost & Found','appsub':'SFS High School · Mini Program V0.2',
'lg.t':'Choose your language','lg.s':'请选择你习惯的语言<br>You can change it later in the top-right corner',
'lg.zh':'简体中文','lg.zhs':'Simplified Chinese','lg.en':'English','lg.ens':'英语',
'lg.go':'Get started →','lg.f':'深外高中部 · 失物招领<br>Shenzhen Foreign Languages School',
'ph.search':'Describe what you found or lost',
'tab.home':'Home','tab.msg':'Alerts','tab.me':'Me',
'pub.found':'I found it','pub.lost':'I lost it',
'pub.privacy':'📷 Privacy: do not photograph faces. Cover ID numbers before you shoot.',
'pub.photoLbl':'Photo (shape and colour are detected automatically)','pub.photoTip':'Tap here, or use the buttons below',
'pub.cam':'📷 Camera','pub.lib':'🖼 Photo library',
'pub.quickLbl':'Quick pick (fills name and category)',
'pub.nameLbl':'Item name *','pub.namePh':'e.g. Blue thermos',
'pub.catLbl':'Category *','pub.locLbl':'Where / when','pub.locPh':'e.g. Canteen, 2nd floor',
'pub.timeLbl':'Time','pub.descLbl':'Description',
'pub.descPh':'The detection result is filled in here. Add one or two features (stickers, keychains, scratches).',
'pub.contactLbl':'Contact *','pub.contactPh':'Class + name, e.g. G10-3 Li Ming',
'pub.submit':'Post',
'cat.all':'All','cat.id':'ID & cards','cat.el':'Electronics','cat.daily':'Daily items',
'cat.book':'Books & stationery','cat.other':'Other',
'p.item':'Item','p.color':'Colour','p.place':'Place','p.cat':'Category','p.kw':'Keywords',
'p.found':'Understood','p.clear':'Clear','p.n':'results',
'home.empty':'No matching item found.<br>Try another wording, or browse by category above.',
'tag.claimed':'Claimed','tag.lost':'Looking for owner','tag.found':'Found','tag.back':'returned 🎉',
'ago.now':'just now','ago.min':'min ago','ago.hr':'hr ago','ago.day':'days ago',
'msg.none':'No alerts yet',
'me.total':'Posted','me.done':'Returned','me.rate':'Return rate',
'me.myPub':'My posts','me.myClaim':'My claims',
'me.reload':'📦 Reload the 14 sample items','me.admin':'🔧 Admin (password)',
'me.nopub':'You have not posted anything yet','me.noclaim':'No claim records yet','me.del':'Delete',
'me.recv':'Received','me.claimN':'claim(s)','me.apply':'Applicant: ','me.pass':'Approve',
'me.code':'Handover code',
'd.back':'‹ Back','d.cat':'Category','d.floc':'Found at','d.lloc':'Lost at',
'd.time':'Time','d.desc':'Description','d.status':'Status','d.store':'Storage',
'd.claimBtn':'This is mine, I want to claim it','d.contactBtn':'I found it, contact the owner',
'd.solved':'🎉 This item has been returned','d.mark':'Mark as resolved','d.storeVal':'Lost & found point / Moral office (valuables)',
'cl.title':'Claim · describe the item',
'cl.note':'To prevent false claims, write down <b>features only the owner would know</b> (colour, contents, stickers).',
'cl.descLbl':'Feature description *','cl.descPh':'e.g. A panda sticker on the blue body, a scratch on the base',
'cl.byLbl':'Your class and name *','cl.byPh':'e.g. G10-3 Wang Xiaohong','cl.submit':'Submit',
'cl.need':'Please fill in everything','cl.done':'Submitted ✓',
'toast.filled':'Filled: ','toast.cand':'Filled from suggestion: ','toast.recog':'Detected: ',
'toast.saved':'Added to description','toast.pub':'Posted ✓','toast.need':'Please fill in name, place and contact',
'toast.del':'Deleted','toast.done':'Marked as resolved','toast.seeded':'14 sample items loaded',
'toast.exp':'JSON exported','toast.pwd':'Password updated','toast.pass':'Approved, code ',
'toast.reject':'Rejected','toast.down':'Taken down','toast.login':'Signed in',
'toast.logout':'Signed out','toast.wrongPwd':'Wrong password',
'ad.login':'🔧 Admin sign-in','ad.loginNote':'Project members only. The password is set by the team and can be changed after you enter.',
'ad.pwdLbl':'Admin password','ad.pwdPh':'Enter password','ad.enter':'Sign in',
'ad.title':'🔧 Admin','ad.out':'Sign out',
'ad.all':'Total','ad.pend':'Open','ad.got':'Returned','ad.catDist':'By category',
'ad.nodata':'No data yet','ad.review':'Claim review (','ad.unit':' open)',
'ad.noclaim':'No claim requests','ad.pass':'Approve','ad.rej':'Reject',
'ad.mng':'Manage items (take down / delete)','ad.down':'Take down','ad.del':'Delete',
'ad.data':'Data & settings','ad.export':'Export','ad.chpwd':'Change password',
'ad.foot':'In the real mini program, admin access is limited to a whitelist of openids. The password is for the prototype only.',
'ch.title':'Change password','ch.p1':'New password','ch.p1ph':'At least 4 characters','ch.p2':'Confirm new password','ch.save':'Save',
'ch.short':'At least 4 characters','ch.diff':'The two do not match',
'rc.color':'Main colour','rc.bright':'Brightness','rc.shape':'Main shape','rc.cands':'Likely items',
'rc.ratio':'Framing','rc.size':'Size','rc.cover':'covers about','rc.fill':'Use the result as description',
'rc.mini':'Detection is based on shape and colour only. Suggestions are a guide; tap one to confirm, or pick from the full list below.',
'rc.ver':'Portrait','rc.hor':'Landscape','rc.portrait':'(compressed)',
'rc.bright1':'Bright','rc.bright2':'Normal','rc.bright3':'Dark',
'rc.tip1':'The photo is dark, so the colour may be off. Write the real colour in the description.',
'rc.tip2':'The photo is plain. Add more features in the description.',
'rc.tip3':'The photo looks good',
'sh.nosub':'No clear subject found','sh.h':'Wide and long','sh.v':'Tall and narrow',
'sh.sq':'Square or round','sh.ir':'Irregular',
'sug':'Suggest adding: ',
'mp.sub':'Your claim was submitted and is waiting for the owner (','mp.ok':'Your found item "','mp.ok2':'" was claimed and approved. The handover code is ready.',
'mp.rej':'Your claim was not approved (',
'mg.new':'Your found item "White calculator" has a new claim. Check it in the admin page.',
'mg.ok':'Your post "English Dictionary" is live. We will alert you on a match.',
'mg.tip':'Note: ID cards and valuables should go to the Moral Office. This platform only records them.',
'ch2.code':'Handover code','items':' item(s)',
'st.pend':'Pending','st.pass':'Approved','st.rej':'Rejected',
'pt.balLbl':'Shining Points','pt.balSub':'The more you return, the faster they add up','pt.exchange':'✨ Redeem points',
'pt.cur':'Your points','pt.title':'Redeem points','pt.desc':'Use Shining Points to redeem rewards. No public ranking — just earn and redeem.',
'pt.redeem':'Redeem','pt.notenough':'Not enough points','pt.ok':'Redeemed ✓',
'pt.rules':'Point rules (values)','pt.saveRule':'Save rules',
'pt.rdeposit':'Post found & handed to cabinet','pt.rfind':'Found a lost item & returned','pt.rvolunteer':'Volunteer sorting','pt.rclue':'Provide a clue','pub.deposit':'Handed to the storage cabinet (Moral Office / Lost&Found desk)','d.foundBtn':"I found this lost item",'fr.title':'Submit "I found it"','fr.note':'Fill in info about the item you found. It will be confirmed by the owner / admin before points are awarded (anti-farming).','fr.byLbl':'Your name & class','fr.byPh':'e.g. Class 3 Gr10 Li Ming','fr.descLbl':'Note','fr.descPh':'e.g. found at cafeteria 2F, handed to office','fr.submit':'Submit','fr.done':'Submitted, awaiting confirmation ✓','fr.pend':'Pending','pt.shop':'Product listing','pt.addProd':'List a product','pt.prodName':'Product name','pt.prodCost':'Shining Points required','pt.prodAdd':'List','pt.delProd':'Remove','pt.noProd':'No products listed yet','toast.foundOk':'Confirmed, Shining Points awarded ✨',
'pt.manualAdd':'Manually add points','pt.addVal':'Value (+/-)','pt.addReason':'Reason (e.g. sorted the cabinet)',
'pt.edeposit':'Posted found & handed to cabinet','pt.efind':'Found a lost item & returned','pt.eVol':'Volunteer sorting','pt.eClue':'Provided a clue',
 'del':'Delete','pass':'Approve','reject':'Reject','code':'code','ad.edit':'Edit item','ad.save':'Save','ad.view':'View/Edit','ad.aeName':'Item name','ad.aeCat':'Category','ad.aeLoc':'Location','ad.aeDesc':'Description','ad.aeContact':'Contact','ad.aeStatus':'Status','ad.ledger':'Points ledger','ad.ledgerLog':'Point history','ad.clearMsg':'Clear messages','ad.msgTitle':'Notifications','ad.noMsg':'No messages','ad.ledgerEmpty':'No records','toast.saved':'Saved'
}
};
/* ===== 安全存储：浏览器禁用 localStorage 时自动退化为内存存储 ===== */
var __MEM={},__SS={};
function __lsGet(k){try{return localStorage.getItem(k)}catch(e){return (typeof __MEM!=='undefined'&&k in __MEM)?__MEM[k]:null}}
function __lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){__MEM[k]=v}}
function __lsDel(k){try{localStorage.removeItem(k)}catch(e){delete __MEM[k]}}
function __ssGet(k){try{return sessionStorage.getItem(k)}catch(e){return (k in __SS)?__SS[k]:null}}
function __ssSet(k,v){try{sessionStorage.setItem(k,v)}catch(e){__SS[k]=v}}
function __ssDel(k){try{sessionStorage.removeItem(k)}catch(e){delete __SS[k]}}
function L(k){try{return JSON.parse(__lsGet(k)||'[]')}catch(e){return[]}}
function S(k,v){__lsSet(k,JSON.stringify(v))}

window.addEventListener('error',function(e){try{var t0=document.getElementById('toast');if(t0){t0.textContent='出错了：'+((e&&e.message)||'未知错误');t0.style.display='block';setTimeout(function(){t0.style.display='none'},2600);}}catch(_){}});
var LANG=(function(){try{return __lsGet('lf_lang')||''}catch(e){return ''}})();
var PENDING=null;
function t(k){
 var z=I18N.zh[k],e=I18N.en[k];
 if(z==null||e==null)console.warn('缺翻译: '+k);
 return LANG==='en'?(e!=null?e:k):(z!=null?z:k);}

/* ===== 语言选择首屏 ===== */
function pickLang(l){
  PENDING=l;
  document.getElementById('opt-zh').classList.toggle('sel',l==='zh');
  document.getElementById('opt-en').classList.toggle('sel',l==='en');
  document.getElementById('lgbtn').textContent=LANG===l?t('lg.go'):(l==='zh'?'开始使用 →':'Get started →');}
function startApp(){
  if(PENDING){LANG=PENDING;try{__lsSet('lf_lang',LANG)}catch(e){}}
  document.getElementById('langscreen').classList.add('off');
  applyI18n();refreshCurrent();}
function setLang(l){LANG=l;try{__lsSet('lf_lang',l)}catch(e){}applyI18n();refreshCurrent();}
/* 语言切换后重绘当前所在页，否则列表里还是旧语言的文字 */
function refreshCurrent(){
  renderItemGrid();/* 快速选择物品网格在所有页都可能可见，始终重绘 */
  var on=document.querySelector('.page.on');
  var id=on?on.id:'';
  if(id==='pg-home')renderHome();
  else if(id==='pg-pub')renderItemGrid();
  else if(id==='pg-msg')renderMsg();
  else if(id==='pg-me')renderMe();
  else if(id==='pg-admin')renderAdmin();
  else if(id==='pg-exchange')renderExchange();
  else if(id==='pg-detail'&&CUR_ID)openDetail(CUR_ID);
  renderChips();}
function showLang(){document.getElementById('langscreen').classList.remove('off');pickLang(LANG||'zh');}

/* 把字典套用到所有带data-i18n / data-i18n-ph 的节点 */
function applyI18n(){
  document.getElementById('t-appname').textContent=t('app');
  document.getElementById('t-appsub').textContent=t('appsub');
  document.getElementById('lgt').textContent=t('lg.t');
  document.getElementById('lgs').innerHTML=t('lg.s');
  document.getElementById('lgbtn').textContent=t('lg.go');
  document.getElementById('lgf').innerHTML=t('lg.f');
  document.querySelector('#opt-zh .nm').textContent=t('lg.zh');
  document.querySelector('#opt-zh .sm').textContent=t('lg.zhs');
  document.querySelector('#opt-en .nm').textContent=t('lg.en');
  document.querySelector('#opt-en .sm').textContent=t('lg.ens');
  document.getElementById('lz').classList.toggle('on',LANG==='zh');
  document.getElementById('le').classList.toggle('on',LANG==='en');
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var v=t(el.getAttribute('data-i18n'));
    if(el.tagName==='INPUT'||el.tagName==='TEXTAREA')el.placeholder=v;else el.innerHTML=v;});
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){
    el.placeholder=t(el.getAttribute('data-i18n-ph'));});
  buildCatSelect();applyDataI18n();}

/* ---------- 数据层的中文词条 → 目标语言 ---------- */
var MAP=null;
function buildMap(){
  return{
   '证件类':'cat.id','电子设备':'cat.el','生活用品':'cat.daily','书籍文具':'cat.book','其他':'cat.other','全部':'cat.all',
   '待认领':'ad.pend','已认领':'tag.claimed','已下架':'toast.down',
   '待审核':'st.pend','已通过':'st.pass','已驳回':'st.rej'
  };}
var REPL=[
 /* —— 完整物品名（含括号/型号，必须最先匹配）—— */
 ['学生卡（王小红）','Student card (Wang Xiaohong)'],['学生卡（李明）','Student card (Li Ming)'],
 ['钥匙串（3 把钥匙 + 小熊挂件）','Keyring (3 keys + bear charm)'],
 ['充电宝（10000mAh）','Power bank (10000mAh)'],
 ['英语词典（牛津中阶）','English dictionary (Oxford Intermediate)'],
 ['校服外套（秋季款）','School jacket (autumn)'],
 ['数学课本（必修一）','Math textbook (Compulsory 1)'],
 ['蓝色保温杯','Blue thermos'],['黑框近视眼镜','Black-ramed glasses'],
 ['运动手表','Sports watch'],['黑色 AirPods 耳机盒','Black AirPods case'],
 ['粉色水杯','Pink water bottle'],['透明格子雨伞','Clear checkered umbrella'],
 ['白色计算器','White calculator'],
 /* —— 地点（长 → 短，避免被短词截断）—— */
 ['宿舍楼 B 座洗漱间','Dormitory B, washroom'],['宿舍楼 A 座','Dormitory A'],
 ['图书馆三楼','Library 3F'],['图书馆自习区','Library study area'],
 ['教学楼 A 座 302','Teaching building A, room 302'],
 ['高三教学楼 405','Senior 3 teaching building, room 405'],
 ['体育馆看台','Gymnasium stands'],['游泳馆更衣室','Swimming pool changing room'],
 ['操场跑道旁','Beside the track'],['食堂二楼','Canteen 2F'],['食堂一楼','Canteen 1F'],
 ['操场看台','Playground stands'],['校门口保安室','Security office at the gate'],
 ['物理实验室','Physics lab'],['图书馆自习区','Library study area'],
 ['宿舍楼','Dormitory'],['教学楼','Teaching building'],['体育馆','Gymnasium'],
 ['游泳馆','Swimming pool'],['实验室','Laboratory'],['图书馆','Library'],
 ['保安室','Security office'],['校门口','School gate'],['操场','Playground'],
 ['更衣室','Changing room'],['自习区','Study area'],['食堂','Canteen'],
 ['宿舍','Dormitory'],['教学楼 405','Teaching building 405'],
 ['A 座',' Building A'],['B 座',' Building B'],[' 座',' Building'],
 ['305','305'],['405','405'],['302','302'],
 /* —— 班级 —— */
 ['高三年级','Senior 3'],['高二年级','Senior 2'],['高一年级','Senior 1'],
 ['三年级','Senior 3'],['二年级','Senior 2'],['一年级','Senior 1'],
 ['高三','Senior 3'],['高二','Senior 2'],['高一','Senior 1'],
 ['班',' Class '],
 /* —— 描述片段 —— */
 ['蓝色杯身，有一只熊猫贴纸，杯底有轻微划痕','Blue body with a panda sticker, slight scratches on the base'],
 ['蓝色杯身有一只熊猫贴纸，杯底有划痕，里面原来装的是温水','Blue body with a panda sticker, scratches on the base, used to hold warm water'],
 ['镜腿有轻微变形，装在灰色眼镜盒里','One temple is slightly bent, comes in a grey case'],
 ['白色卡面完好，姓名王小红，号码照片已遮挡，已交德育处','White card, name Wang Xiaohong, number and photo covered, handed to the Moral Office'],
 ['黑色表带，屏幕有轻微划痕，贵重物品已交德育处保管','Black strap, light scratches on the screen, valuables kept at the Moral Office'],
 ['深蓝色 S 码，左袖口有一小块墨迹','Dark blue, size S, a small ink stain on the left cuff'],
 ['扉页写着名字，外包装有蓝色书皮','Name written on the first page, blue cover'],
 ['黑色盒盖内侧贴有姓名贴，已交德育处','A name sticker inside the lid, handed to the Moral Office'],
 ['白色机身，贴有一张科比贴纸','White body with a Kobe sticker'],
 ['杯盖是粉色，带吸管','Pink lid with a straw'],
 ['透明伞面，伞柄有一个棕色小恐龙挂件','Clear canopy, a small dinosaur charm on the handle'],
 ['白色 CASIO fx-991，背面写着学号后四位','White CASIO fx-991, last four ID digits on the back'],
 ['银色钥匙三把，挂件为棕色小熊，其中一把是宿舍钥匙','Three silver keys with a brown bear charm, one of them is a dorm key'],
 ['绿色卡套，已归还本人','Green card holder, already returned'],
 ['蓝色封面，扉页有名字，里面夹着错题便签','Blue cover, a name on the first page, loose notes inside'],
 ['名字是王小红，照片是扎马尾，卡套是紫色','Name is Wang Xiaohong, hair in a ponytail, purple card holder'],
 ['S 码但我记错了，其实是 M 码','Size S, but I remembered wrong, it is actually M'],
 ['CASIO fx-991，背面学号后四位是 0713','CASIO fx-991, the last four digits on the back are 0713'],
 /* —— 零散 —— */
 ['李明','Li Ming'],['陈嘉','Chen Jia'],['陈晨','Chen Chen'],['吴凡','Wu Fan'],
 ['刘洋','Liu Yang'],['张小雨','Zhang Xiaoyu'],['周天','Zhou Tian'],['赵蕾','Zhao Lei'],
 ['王小红','Wang Xiaohong'],['林一','Lin Yi'],['郑好','Zheng Hao'],['孙越','Sun Yue'],
 ['【已下架】','[Taken down] '],['已下架','Taken down']
];
function tr(s){
 if(LANG!=='en'||!s)return s;
 if(MAP&&MAP[s])return t(MAP[s]);
 var r=String(s);
 /* 联系人「高一3班 李明」：先处理年级+班号，再逐词替换 */
 r=r.replace(/(高一|高二|高三|一年级|二年级|三年级)(\d)班\s*/g,function(_,g,d){return (g==='高一'?'Senior 1':g==='高二'?'Senior 2':'Senior 3')+', Class '+d+' ';});
 r=r.replace(/(\d)班\s*/g,'Class $1 ');
 r=r.replace(/, Class (\d+) (\S)/g,', Class $1 $2');
 for(var i=0;i<REPL.length;i++){if(r===REPL[i][0])return REPL[i][1];}
 for(var j=0;j<REPL.length;j++){if(r.indexOf(REPL[j][0])>=0)r=r.split(REPL[j][0]).join(REPL[j][1]);}
 return r;}

/* ---------- 数据相关的中文常量 ---------- */
var CATS=['全部','证件类','电子设备','生活用品','书籍文具','其他'];
var CUR_CAT='全部', PUB_TYPE='found', PUB_IMG=null, CUR_ID=null;
/* ===== 搜索意图识别：把一句话拆成「物品 / 颜色 / 地点 / 分类」，各自带同义词 ===== */
var ITEM_SYN=[
 ['水杯',['水杯','杯子','保温杯','水壶','水瓶','随行杯','马克杯','茶杯','保温壶','瓶']],
 ['雨伞',['雨伞','伞','遮阳伞','折叠伞','长柄伞','太阳伞','雨具']],
 ['学生卡',['学生卡','校卡','校园卡','饭卡','一卡通','学生证','身份证','卡证','卡套','卡']],
 ['眼镜',['眼镜','墨镜','镜框','近视镜','眼镜盒','太阳镜']],
 ['耳机',['耳机','蓝牙耳机','无线耳机','耳塞','airpods','earpods','耳机盒']],
 ['钥匙',['钥匙','钥匙串','宿舍钥匙','门钥匙','锁匙']],
 ['校服外套',['校服外套','校服','外套','衣服','上衣','冲锋衣','运动服','卫衣','夹克']],
 ['书本',['书本','书','课本','教材','笔记本','词典','字典','练习册','作业本','书本文具']],
 ['充电宝',['充电宝','移动电源','充电器','充电头','数据线','电池','电源']],
 ['手表',['手表','手环','运动手表','电子表','腕表','表']],
 ['计算器',['计算器','卡西欧','casio','计数器']],
 ['钱包',['钱包','卡包','钱夹','皮夹']]
];
var COLOR_SYN=[
 ['黑色',['黑色','黑','深色','暗色']],['白色',['白色','白','浅色','米白']],
 ['灰色',['灰色','灰','银灰','浅灰','深灰']],['蓝色',['蓝色','蓝','天蓝','深蓝','浅蓝','藏青']],
 ['红色',['红色','红','大红']],['绿色',['绿色','绿','墨绿']],['黄色',['黄色','黄','米黄']],
 ['粉色',['粉色','粉','桃粉']],['橙色',['橙色','橙','橘色']],['紫色',['紫色','紫']],
 ['棕色',['棕色','棕','咖啡色','褐色']],['米色',['米色','杏色','卡其色']],['银色',['银色','银','金属色']]
];
var PLACE_SYN=[
 ['食堂',['食堂','饭堂','餐厅']],['宿舍',['宿舍','寝室','住宿楼']],
 ['教学楼',['教学楼','教室','课室']],['操场',['操场','运动场','跑道']],
 ['体育馆',['体育馆','球馆']],['图书馆',['图书馆','图书室','自习室','自习区']],
 ['校门',['校门','保安室','门口']],['实验室',['实验室']],['游泳馆',['游泳馆','泳池']],['食堂',['食堂二楼','食堂一楼']]
];
var CAT_SYN=[
 ['证件类',['证件','卡证类']],['电子设备',['电子','电子产品','电子设备']],
 ['生活用品',['生活用品','日用品']],['书籍文具',['书籍文具','文具']]
];
var STOP=['我','的','了','着','一','一个','个','丢','丢了','丢失','找','找到','寻找','在','是','这','那','这个','那个','谁','有没有','有人','看到','看见','捡','捡到','拾到','请','帮','帮忙','地方','东西','物品','今天','昨天','刚刚','那时','好像','记得','可能','大概','我的','一个的','请问','麻烦','谢谢','在哪里','哪里'];
function buildDict(){
 var D=[];
 function add(list,type){list.forEach(function(g){g[1].forEach(function(w){D.push({t:w,type:type,canon:g[0]})})})}
 add(ITEM_SYN,'item');add(COLOR_SYN,'color');add(PLACE_SYN,'place');add(CAT_SYN,'cat');
 D.sort(function(a,b){return b.t.length-a.t.length});
 return D;}
var DICT=buildDict();
function parseQuery(q){
 var s=(q||'').toLowerCase().replace(/\s+/g,'');
 var used=new Array(s.length),R={item:[],color:[],place:[],cat:[],text:[]};
 function has(v,arr){return arr.indexOf(v)>=0}
 for(var i=0;i<DICT.length;i++){
  var e=DICT[i],p=s.indexOf(e.t);
  if(p<0)continue;
  var blocked=false;
  for(var k=p;k<p+e.t.length;k++){if(used[k]){blocked=true;break}}
  if(blocked)continue;
  for(var k2=p;k2<p+e.t.length;k2++)used[k2]=true;
  if(!has(e.canon,R[e.type]))R[e.type].push(e.canon);}
 var rest='',i2;
 for(i2=0;i2<s.length;i2++){rest+=used[i2]?' ':(s[i2])}
 var NOISE='我的了在是有丢找到捡拾谁吗呢个本一这条那想帮请问谢看很就要和与或把被还在从对给让都也还你我他她它';
 rest.split(/\s+/).forEach(function(w){
  if(!w||w.length<2)return;                        /* 单字碎片丢弃 */
  if(STOP.indexOf(w)>=0)return;                    /* 整词停用丢弃 */
  for(var q=0;q<w.length;q++){if(NOISE.indexOf(w[q])>=0)return;}  /* 含口语字（我/的/了/在…）的碎片丢弃 */
  if(R.text.indexOf(w)<0)R.text.push(w);});
 return R;}
function parsedEmpty(R){return !R.item.length&&!R.color.length&&!R.place.length&&!R.cat.length&&!R.text.length}
function hitAny(hay,list){
 for(var i=0;i<list.length;i++){
  var g=null;
  ITEM_SYN.concat(COLOR_SYN,PLACE_SYN,CAT_SYN).forEach(function(x){if(x[0]===list[i]&&!g)g=x[1]});
  var words=g||[list[i]];
  for(var j=0;j<words.length;j++){if(hay.indexOf(words[j])>=0)return true}}
 return false;}
function groupOf(v,lists){var g=null;lists.forEach(function(x){if(x[0]===v)g=x[1]});return g||[v]}
function anyIn(hay,words){for(var i=0;i<words.length;i++){if(hay.indexOf(words[i])>=0)return true}return false}
function scoreItem(it,R){
 var nm=(it.name||'').toLowerCase(),ds=(it.desc||'').toLowerCase(),lc=(it.loc||'').toLowerCase();
 var hay=nm+' '+ds+' '+lc+' '+it.cat.toLowerCase();
 var sc=0;
 R.item.forEach(function(v){var ws=groupOf(v,[ITEM_SYN]);
  if(anyIn(nm,ws))sc+=5;else if(anyIn(ds,ws))sc+=3;else if(anyIn(hay,ws))sc+=1;});
 R.color.forEach(function(v){var ws=groupOf(v,[COLOR_SYN]);if(anyIn(hay,ws))sc+=3;});
 R.place.forEach(function(v){var ws=groupOf(v,[PLACE_SYN]);
  if(anyIn(lc,ws))sc+=4;else if(anyIn(hay,ws))sc+=1;});
 R.cat.forEach(function(v){var ws=groupOf(v,[CAT_SYN]);if(it.cat===v||anyIn(hay,ws))sc+=2;});
 R.text.forEach(function(w){if(anyIn(hay,[w]))sc+=2;});
 return sc;}

function items(){return L('lf_items')}
function saveItems(a){S('lf_items',a)}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function esc(s){return (s||'').replace(/[<>&"]/g,function(c){return{'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]})}
function ago(ts){var d=Date.now()-ts;
 if(d<6e4)return t('ago.now');
 if(d<36e5)return Math.floor(d/6e4)+' '+t('ago.min');
 if(d<864e5)return Math.floor(d/36e5)+' '+t('ago.hr');
 return Math.floor(d/864e5)+' '+t('ago.day');}
function toast(m){var t0=document.getElementById('toast');t0.textContent=m;t0.style.display='block';setTimeout(function(){t0.style.display='none'},1600)}
function go(p){document.querySelectorAll('.page').forEach(function(e){e.classList.remove('on')});
 var map={home:'pg-home',pub:'pg-pub',msg:'pg-msg',me:'pg-me',admin:'pg-admin',detail:'pg-detail',exchange:'pg-exchange'};
 document.getElementById(map[p]).classList.add('on');
 document.querySelectorAll('.tabbar button').forEach(function(b){b.classList.remove('on')});
 var tb={home:'tb-home',msg:'tb-msg',me:'tb-me'}[p];if(tb)document.getElementById(tb).classList.add('on');
 document.querySelector('.fab').style.display=(p==='admin'||p==='detail'||p==='exchange')?'none':'block';
 document.getElementById('pages').scrollTop=0;
 if(p==='home')renderHome();if(p==='msg')renderMsg();if(p==='me')renderMe();if(p==='admin')renderAdmin();
 if(p==='pub')renderItemGrid();if(p==='exchange')renderExchange();}
function openSheet(html){document.getElementById('sheet').innerHTML=html;document.getElementById('mask').classList.add('on')}
function closeSheet(){document.getElementById('mask').classList.remove('on')}

function renderChips(){document.getElementById('chips').innerHTML=CATS.map(function(c){
 var lab=tr(c);
 return '<div class="chip'+(c===CUR_CAT?' on':'')+'" onclick="CUR_CAT=\''+c+'\';renderChips();renderHome()">'+esc(lab)+'</div>'}).join('')}
function buildCatSelect(){var el=document.getElementById('f-cat');if(!el)return;
 var cur=el.value;
 el.innerHTML=CATS.slice(1).map(function(c){return '<option>'+esc(c==='证件类'?t('cat.id'):c==='电子设备'?t('cat.el'):c==='生活用品'?t('cat.daily'):c==='书籍文具'?t('cat.book'):t('cat.other'))+'</option>'}).join('');}
function renderParseBar(R,n){
 var bar=document.getElementById('parsebar');if(!bar)return;
 var parts=[];
 if(R.item.length)parts.push('<span class="pchip"><i>'+t('p.item')+'</i>'+R.item.join('、')+'</span>');
 if(R.color.length)parts.push('<span class="pchip"><i>'+t('p.color')+'</i>'+R.color.join('、')+'</span>');
 if(R.place.length)parts.push('<span class="pchip"><i>'+t('p.place')+'</i>'+R.place.join('、')+'</span>');
 if(R.cat.length)parts.push('<span class="pchip"><i>'+t('p.cat')+'</i>'+R.cat.join('、')+'</span>');
 if(R.text.length)parts.push('<span class="pchip"><i>'+t('p.kw')+'</i>'+R.text.join('、')+'</span>');
 if(!parts.length){bar.className='parsebar';bar.innerHTML='';return;}
 bar.className='parsebar on';
 bar.innerHTML='<span style="font-size:12px;color:#5c8377">'+esc(t('p.found'))+'</span>'+parts.join('')+'<span class="pclear" onclick="clearKw()">'+esc(t('p.clear'))+'</span><span class="pcount">'+n+' '+esc(t('p.n'))+'</span>';}
function clearKw(){document.getElementById('kw').value='';renderHome();}
function catIcon(c){return {'证件类':'🪪','电子设备':'🎧','生活用品':'🥤','书籍文具':'📚','其他':'📦'}[c]||'📦'}
function renderHome(){
 var kw=(document.getElementById('kw').value||'').trim();
 var R=parseQuery(kw),has=false;
 [R.item,R.color,R.place,R.cat,R.text].forEach(function(a){if(a.length)has=true});
 var list=items().filter(function(it){
  if(it.status==='已下架')return false;
  if(CUR_CAT!=='全部'&&it.cat!==CUR_CAT)return false;
  if(has&&scoreItem(it,R)<=0)return false;
  return true;});
 if(has){list.sort(function(a,b){return scoreItem(b,R)-scoreItem(a,R)||(a.status==='已认领')-(b.status==='已认领')||b.ts-a.ts});}
 else{list.sort(function(a,b){return (a.status==='已认领')-(b.status==='已认领')||b.ts-a.ts});}
 renderParseBar(R,list.length);
 var h=list.length?'':'<div class="empty">'+t('home.empty')+'</div>';
 list.forEach(function(it){
  var img=it.img?'<img class="thumb" src="'+it.img+'">':'<div class="thumb ph">'+catIcon(it.cat)+'</div>';
  var st=tr(it.status);
  var tag=it.status==='已认领'?'<span class="tag done">'+esc(t('tag.claimed'))+'</span>':(it.type==='lost'?'<span class="tag lost">'+esc(t('tag.lost'))+'</span>':'<span class="tag found">'+esc(t('tag.found'))+'</span>');
  h+='<div class="card" onclick="openDetail(\''+it.id+'\')">'+img+'<div class="cinfo"><div class="crow"><span class="cname">'+esc(tr(it.name))+'</span>'+tag+'</div><div class="cmeta">'+esc(tr(it.cat))+' · '+esc(tr(it.loc))+'</div><div class="ctime">'+ago(it.ts)+(it.status==='已认领'?' · '+esc(t('tag.back')):'')+'</div></div></div>';});
 document.getElementById('home-list').innerHTML=h;}

function setPubType(t){PUB_TYPE=t;document.getElementById('seg-found').classList.toggle('on',t==='found');document.getElementById('seg-lost').classList.toggle('on',t==='lost');var dw=document.getElementById('f-depwrap');if(dw){dw.style.display=t==='found'?'flex':'none';var cb=document.getElementById('f-deposit');if(cb)cb.checked=false;}}
/* ===== 拍照识别：压缩 + 主色识别 + 亮度检查 + 建议 ===== */
var COMMON=[
 {n:'水杯',c:'生活用品',hint:'杯身颜色、有无贴纸或挂件、杯盖样式',en:'Water bottle',ec:'生活用品',eh:'Body colour, stickers or a keychain, the type of lid'},
 {n:'雨伞',c:'生活用品',hint:'伞面颜色、伞柄挂件、折叠伞或长柄',en:'Umbrella',ec:'生活用品',eh:'Canopy colour, a charm on the handle, folding or long-handled'},
 {n:'校服外套',c:'生活用品',hint:'尺码、颜色、有无名字标记',en:'School jacket',ec:'生活用品',eh:'Size, colour, any name tag inside'},
 {n:'学生卡',c:'证件类',hint:'姓名（可只写姓氏）、卡套颜色、学号后四位',en:'Student card',ec:'证件类',eh:'Name (surname is enough), card holder colour, last four digits of the ID'},
 {n:'身份证/校园卡包',c:'证件类',hint:'外观颜色、内装证件数量',en:'ID / card holder',ec:'证件类',eh:'Outer colour, how many cards inside'},
 {n:'眼镜',c:'其他',hint:'镜框颜色与材质、是否带眼镜盒',en:'Glasses',ec:'其他',eh:'Frame colour and material, whether a case came with it'},
 {n:'钥匙',c:'其他',hint:'钥匙数量、挂件样式、有无宿舍钥匙',en:'Keys',ec:'其他',eh:'How many keys, the charm, whether a dorm key is included'},
 {n:'耳机',c:'电子设备',hint:'品牌、颜色、耳机盒有无姓名贴',en:'Earphones',ec:'电子设备',eh:'Brand, colour, a name sticker on the case'},
 {n:'充电宝',c:'电子设备',hint:'容量、颜色、表面贴纸',en:'Power bank',ec:'电子设备',eh:'Capacity, colour, stickers on the surface'},
 {n:'手表/手环',c:'电子设备',hint:'表带颜色与材质、表盘样式',en:'Watch / band',ec:'电子设备',eh:'Strap colour and material, the dial style'},
 {n:'书本/课本',c:'书籍文具',hint:'书名、扉页姓名、有无笔记本夹页',en:'Textbook',ec:'书籍文具',eh:'Title, the name on the first page, loose notes inside'},
 {n:'计算器',c:'书籍文具',hint:'型号、背面学号后四位',en:'Calculator',ec:'书籍文具',eh:'Model, last four digits of the ID on the back'}
];
var COLOR_NAMES=[
 {n:'黑色',r:30,g:30,b:30},{n:'白色',r:245,g:245,b:245},{n:'浅灰色',r:190,g:195,b:195},
 {n:'深灰色',r:85,g:90,b:92},{n:'银色',r:205,g:210,b:215},{n:'红色',r:200,g:50,b:45},
 {n:'橙色',r:230,g:130,b:40},{n:'黄色',r:235,g:200,b:60},{n:'绿色',r:60,g:150,b:80},
 {n:'青色',r:40,g:170,b:165},{n:'蓝色',r:50,g:110,b:200},{n:'紫色',r:130,g:90,b:180},
 {n:'粉色',r:235,g:150,b:180},{n:'棕色',r:130,g:90,b:60},{n:'米色',r:225,g:215,b:190}];
var COLOR_EN={'黑色':'Black','白色':'White','浅灰色':'Light grey','深灰色':'Dark grey','银色':'Silver',
 '红色':'Red','橙色':'Orange','黄色':'Yellow','绿色':'Green','青色':'Teal','蓝色':'Blue',
 '紫色':'Purple','粉色':'Pink','棕色':'Brown','米色':'Beige'};
function ct_(n){return LANG==='en'?(COLOR_EN[n]||n):n;}
var RECOG=null;
function nearestColor(r,g,b){var best=COLOR_NAMES[0],bd=1e9;
 COLOR_NAMES.forEach(function(c){var d=(c.r-r)*(c.r-r)+(c.g-g)*(c.g-g)+(c.b-b)*(c.b-b);if(d<bd){bd=d;best=c}});
 return best.n;}
function hexOf(r,g,b){return '#'+[r,g,b].map(function(v){return('0'+Math.max(0,Math.min(255,Math.round(v))).toString(16)).slice(-2)}).join('')}

/* 主体提取：以四角为背景色，找与背景差异大的像素作为主体，再算主体颜色与外形比例 */
function subjectAnalyze(img){
 var S=64,sc=document.createElement('canvas');sc.width=S;sc.height=S;
 var ctx=sc.getContext('2d');ctx.drawImage(img,0,0,S,S);
 var d=ctx.getImageData(0,0,S,S).data;
 function px(x,y){var i=(y*S+x)*4;return [d[i],d[i+1],d[i+2]];}
 var corners=[[0,0],[S-7,0],[0,S-7],[S-7,S-7]],br=0,bg=0,bb=0,bn=0;
 corners.forEach(function(p){for(var x=p[0];x<p[0]+7;x++)for(var y=p[1];y<p[1]+7;y++){var c=px(x,y);br+=c[0];bg+=c[1];bb+=c[2];bn++;}});
 br/=bn;bg/=bn;bb/=bn;
 function dist(c){return Math.abs(c[0]-br)+Math.abs(c[1]-bg)+Math.abs(c[2]-bb);}
 var maxd=0,x,y,c;
 for(y=0;y<S;y++)for(x=0;x<S;x++){var v=dist(px(x,y));if(v>maxd)maxd=v;}
 var th=Math.max(58,maxd*0.32);
 var minx=S,miny=S,maxx=0,maxy=0,cnt=0,fr=0,fg=0,fb=0,lum=0;
 for(y=0;y<S;y++)for(x=0;x<S;x++){c=px(x,y);var L=0.299*c[0]+0.587*c[1]+0.114*c[2];lum+=L;
  if(dist(c)>th){cnt++;if(x<minx)minx=x;if(x>maxx)maxx=x;if(y<miny)miny=y;if(y>maxy)maxy=y;fr+=c[0];fg+=c[1];fb+=c[2];}}
 lum=lum/(S*S);
 var fullR=0,fullG=0,fullB=0;
 for(y=0;y<S;y++)for(x=0;x<S;x++){c=px(x,y);fullR+=c[0];fullG+=c[1];fullB+=c[2];}
 fullR/=S*S;fullG/=S*S;fullB/=S*S;
 var isSubject=cnt>=S*S*0.06 && cnt<=S*S*0.94;
 var sr=0,sg=0,sb=0;
 if(isSubject){sr=fr/cnt;sg=fg/cnt;sb=fb/cnt;}
 else{sr=fullR;sg=fullG;sb=fullB;}
 var bw=(maxx-minx+1),bh=(maxy-maxy+1),aspect=bh?bw/bh:1,fill=isSubject?cnt/(bw*bh):0;
 var shape;
 if(!isSubject)shape=t('sh.nosub');
 else if(aspect>=1.7)shape=t('sh.h');
 else if(aspect<=0.6)shape=t('sh.v');
 else if(fill>=0.62)shape=t('sh.sq');
 else shape=t('sh.ir');
 return {color:nearestColor(sr,sg,sb),hex:hexOf(sr,sg,sb),shape:shape,aspect:aspect,fill:fill,
         hasSubject:isSubject,coverage:Math.round(cnt/(S*S)*100),lum:lum};}

/* 由形状 + 颜色推导类型候选（仅作推荐，需用户确认） */
function guessTypes(sub){
 var light=['白色','浅灰色','米色','银色','黄色'];
 var dark=['黑色','深灰色','棕色','紫色','蓝色'];
 var shape=sub.shape,out=[];
 if(shape.indexOf('竖向')>=0)out=['水杯','雨伞','书本/课本'];
 else if(shape.indexOf('横向')>=0)out=['眼镜','书本/课本','计算器'];
 else if(shape.indexOf('近方形')>=0)out=['学生卡','充电宝','耳机'];
 else if(shape.indexOf('中等')>=0)out=['钥匙','手表/手环','校服外套'];
 else out=['水杯','钥匙','耳机'];
 /* 颜色微调：浅色更可能是卡/书，深色更可能是电子设备 */
 if(light.indexOf(sub.color)>=0){out=out.filter(function(v){return v!=='校服外套'});out.push('书本/课本');}
 if(dark.indexOf(sub.color)>=0){out=out.filter(function(v){return v!=='学生卡'});}
 var seen={},res=[];
 out.forEach(function(v){if(!seen[v]){seen[v]=1;res.push(v)}});
 return res.slice(0,3);}

function analyzeCanvas(c,img){
 var ctx=c.getContext('2d'),w=c.width,h=c.height,d=ctx.getImageData(0,0,w,h).data;
 var R=0,G=0,B=0,n=0,lum=0,mn=255,mx=0;
 for(var i=0;i<d.length;i+=40){var r=d[i],g=d[i+1],b=d[i+2];
  R+=r;G+=g;B+=b;n++;var L=0.299*r+0.587*g+0.114*b;lum+=L;if(L<mn)mn=L;if(L>mx)mx=L;}
 R=Math.round(R/n);G=Math.round(G/n);B=Math.round(B/n);lum=Math.round(lum/n);
 var bright=lum>150?'rc.bright1':lum>70?'rc.bright2':'rc.bright3';
 var tip=bright==='rc.bright3'?t('rc.tip1')
         :(mx-mn<25?t('rc.tip2'):t('rc.tip3'));
 var sub=null;
 try{sub=subjectAnalyze(img);}catch(e){sub=null;}
 return {allName:nearestColor(R,G,B),allHex:hexOf(R,G,B),bright:bright,tip:tip,
         ratio:(c.height>=c.width?t('rc.ver'):t('rc.hor')),size:(c.width+'×'+c.height),sub:sub,
         cands:sub?guessTypes(sub):[]};}

function itemName(zh,en){return LANG==='en'?en:zh;}

function renderRecog(){
 var box=document.getElementById('recog');if(!RECOG){box.className='recog';return;}
 box.className='recog on';
 var sub=RECOG.sub;
 var h='<div class="recog-row"><span class="swatch" style="background:'+(sub?sub.hex:RECOG.allHex)+'"></span>'+esc(t('rc.color'))+'：<b>'+ct_(sub?sub.color:RECOG.allName)+'</b>　'+esc(t('rc.bright'))+'：<b>'+esc(RECOG.bright)+'</b></div>';
 if(sub){
  h+='<div class="recog-row">'+esc(t('rc.shape'))+'：<b>'+esc(sub.shape)+'</b>'+(sub.hasSubject?'（'+esc(t('rc.cover'))+' '+sub.coverage+'%）':'')+'</div>';
  if(COMMON.length&&RECOG.cands.length){
   h+='<div class="recog-row" style="flex-wrap:wrap;align-items:flex-start">'+esc(t('rc.cands'))+'：'+
      RECOG.cands.map(function(name,i){
        var idx=COMMON.findIndex(function(x){return x.n===name});
        return idx>=0?'<button class="btn sm ghost" style="margin-left:6px" onclick="pickItem('+idx+',1)">'+esc(itemName(COMMON[idx].n,COMMON[idx].en))+'</button>':'';
      }).join('')+'</div>';
  }
 }
 h+='<div class="recog-row">'+esc(t('rc.ratio'))+'：'+esc(RECOG.ratio)+'　'+esc(t('rc.size'))+'：'+esc(RECOG.size)+' '+esc(t('rc.portrait'))+'</div>';
 h+='<div class="recog-row" style="color:#7d8a84">· '+esc(RECOG.tip)+'</div>';
 h+='<button class="btn sm" style="margin-top:6px" onclick="fillDesc()">'+esc(t('rc.fill'))+'</button>';
 h+='<div class="mini">'+esc(t('rc.mini'))+'</div>';
 box.innerHTML=h;}
function fillDesc(){
 if(!RECOG)return;
 var sub=RECOG.sub;
 var zh='外观主色为'+(sub?sub.color:RECOG.allName)+'（'+(sub?sub.hex:RECOG.allHex)+'）。请补充：贴纸/挂件/磨损/内装物品等特征。';
 var en='The main colour is '+(COLOR_EN[sub?sub.color:RECOG.allName]||'?')+' ('+(sub?sub.hex:RECOG.allHex)+'). Please add: stickers, keychains, scratches, or what is inside.';
 var base=LANG==='en'?en:zh;
 var ta=document.getElementById('f-desc');
 var key=LANG==='en'?'The main colour':'外观主色为';
 ta.value=ta.value?(ta.value.indexOf(key)<0?ta.value+' '+base:ta.value):base;
 toast(t('toast.saved'));}
function renderItemGrid(){
 document.getElementById('itemgrid').innerHTML=COMMON.map(function(it,i){
  return '<button id="ig'+i+'" onclick="pickItem('+i+')">'+esc(itemName(it.n,it.en))+'</button>';}).join('');}
function pickItem(i,silent){
 var it=COMMON[i];
 document.getElementById('f-name').value=itemName(it.n,it.en);
 document.getElementById('f-cat').value=it.c;
 var ta=document.getElementById('f-desc');
 var cur=ta.value.replace(/建议补充[^。]*。/,'').replace(/Suggest adding[^.]*\./,'');
 ta.value=(cur?cur+' ':'')+t('sug')+itemName(it.hint,it.eh)+'。';
 document.querySelectorAll('#itemgrid button').forEach(function(b){b.classList.remove('on')});
 document.getElementById('ig'+i).classList.add('on');
 toast((silent?t('toast.cand'):t('toast.filled'))+itemName(it.n,it.en));}
function pickImg(inp){var f=inp.files[0];if(!f)return;var r=new FileReader();
 r.onload=function(e){var im=new Image();im.onload=function(){
   var c=document.createElement('canvas');var s=Math.min(1,640/Math.max(im.width,im.height));
   c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
   c.getContext('2d').drawImage(im,0,0,c.width,c.height);
   PUB_IMG=c.toDataURL('image/jpeg',.7);
   document.getElementById('f-imgpick').innerHTML='<img src="'+PUB_IMG+'">';
   RECOG=analyzeCanvas(c,im);renderRecog();toast(t('toast.recog')+ct_(RECOG.sub?RECOG.sub.color:RECOG.allName)+' · '+(RECOG.sub?RECOG.sub.shape:''));
   /* 正式小程序升级口：此处可改为调用云端视觉识别（如腾讯云/大模型多模态接口），
      返回物品类别与名称建议，前端只需把结果写入 f-name / f-cat 即可，表结构不变。 */
 };im.src=e.target.result;};r.readAsDataURL(f);}
function submitPub(){
 var n=document.getElementById('f-name').value.trim(),l=document.getElementById('f-loc').value.trim(),ct=document.getElementById('f-contact').value.trim();
 if(!n||!l||!ct){toast(t('toast.need'));return;}
 var arr=items();
 var dep=PUB_TYPE==='found'&&!!document.getElementById('f-deposit')&&document.getElementById('f-deposit').checked;
 arr.push({id:uid(),type:PUB_TYPE,name:n,cat:document.getElementById('f-cat').value,loc:l,desc:document.getElementById('f-desc').value.trim(),img:PUB_IMG,contact:ct,ts:document.getElementById('f-time').value?new Date(document.getElementById('f-time').value).getTime():Date.now(),status:'待认领',mine:true,deposited:dep});
 saveItems(arr);PUB_IMG=null;RECOG=null;
 ['f-name','f-loc','f-desc','f-contact','f-time'].forEach(function(i){document.getElementById(i).value=''});
 document.getElementById('f-imgpick').innerHTML=t('pub.photoTip');
 document.getElementById('f-img-cam').value='';document.getElementById('f-img-lib').value='';
 document.getElementById('recog').className='recog';
 document.querySelectorAll('#itemgrid button').forEach(function(b){b.classList.remove('on')});
 var dw=document.getElementById('f-depwrap');if(dw)dw.style.display='none';var cb=document.getElementById('f-deposit');if(cb)cb.checked=false;
 if(dep){addPoints(getRules().deposit,t('pt.edeposit'));}
 toast(t('toast.pub'));go('home');}

function openDetail(id){CUR_ID=id;var it=items().find(function(x){return x.id===id});if(!it)return;
 var img=it.img?'<img class="detail-img" src="'+it.img+'">':'<div class="detail-img" style="display:flex;align-items:center;justify-content:center;font-size:52px">'+catIcon(it.cat)+'</div>';
 var act='';
 if(it.status!=='已认领'){act='<button class="btn" style="margin-top:14px" onclick="claimSheet()">'+esc(it.type==='found'?t('d.claimBtn'):t('d.contactBtn'))+'</button>';}
 if(it.type==='lost'&&!it.mine&&it.status!=='已认领'){act+='<button class="btn ghost" style="margin-top:10px" onclick="foundSheet()">'+esc(t('d.foundBtn'))+'</button>';}
 else{act='<div class="note" style="margin-top:14px">'+esc(t('d.solved'))+'</div>';}
 if(it.mine&&it.status!=='已认领'){act+='<button class="btn ghost" style="margin-top:10px" onclick="markDone(\''+id+'\')">'+esc(t('d.mark'))+'</button>';}
 var claims=L('lf_claims').filter(function(c){return c.item===id});
 if(it.mine&&claims.length){act+='<div style="margin-top:12px;font-size:13px;color:#7d8a84">'+esc(t('me.recv'))+' '+claims.length+' '+esc(t('me.claimN'))+'</div>';
  claims.forEach(function(c){act+='<div class="msg">'+esc(tr(c.desc))+'<div class="t">'+esc(t('me.apply'))+esc(tr(c.by))+' · '+ago(c.ts)+(c.status==='已通过'?' · '+esc(t('me.code'))+' <b>'+c.code+'</b>':' · <a href="javascript:void(0)" onclick="approve(\''+c.id+'\')" style="color:#0F6E56">'+esc(t('me.pass'))+'</a>')+'</div></div>';});}
 document.getElementById('pg-detail').innerHTML='<div style="margin-bottom:10px"><button class="btn sm ghost" onclick="go(\'home\')">'+esc(t('d.back'))+'</button></div>'+img+
 '<div class="crow" style="margin-bottom:8px"><span style="font-size:20px;font-weight:700;color:#1c2b26;flex:1">'+esc(tr(it.name))+'</span><span class="tag '+(it.type==='lost'?'lost':'found')+'">'+esc(it.type==='lost'?t('tag.lost'):t('tag.found'))+'</span></div>'+
 '<div class="panel"><div class="kv"><b>'+esc(t('d.cat'))+'</b><span>'+esc(tr(it.cat))+'</span></div><div class="kv"><b>'+esc(it.type==='lost'?t('d.lloc'):t('d.floc'))+'</b><span>'+esc(tr(it.loc))+'</span></div><div class="kv"><b>'+esc(t('d.time'))+'</b><span>'+ago(it.ts)+'</span></div><div class="kv"><b>'+esc(t('d.desc'))+'</b><span>'+esc(tr(it.desc)||'—')+'</span></div><div class="kv"><b>'+esc(t('d.status'))+'</b><span>'+esc(tr(it.status))+'</span></div><div class="kv"><b>'+esc(t('d.store'))+'</b><span>'+esc(it.type==='found'?t('d.storeVal'):'—')+'</span></div></div>'+act;
 go('detail');}

function claimSheet(){openSheet('<h3>'+esc(t('cl.title'))+'</h3><div class="note">'+t('cl.note')+'</div><div class="field"><label>'+esc(t('cl.descLbl'))+'</label><textarea id="c-desc" placeholder="'+esc(t('cl.descPh'))+'"></textarea></div><div class="field"><label>'+esc(t('cl.byLbl'))+'</label><input id="c-by" placeholder="'+esc(t('cl.byPh'))+'"></div><button class="btn" onclick="submitClaim()">'+esc(t('cl.submit'))+'</button>')}
function submitClaim(){var d=document.getElementById('c-desc').value.trim(),b=document.getElementById('c-by').value.trim();
 if(!d||!b){toast(t('cl.need'));return;}
 var it=items().find(function(x){return x.id===CUR_ID});
 var claims=L('lf_claims');claims.push({id:uid(),item:CUR_ID,itemName:it.name,desc:d,by:b,ts:Date.now(),status:'待审核',code:''});S('lf_claims',claims);
 pushMsg(t('mp.sub')+tr(it.name)+')');closeSheet();toast(t('cl.done'));openDetail(CUR_ID);}
function approve(cid){var claims=L('lf_claims');var c=claims.find(function(x){return x.id===cid});if(!c)return;
 c.status='已通过';if(c.kind!=='found-report')c.code=(''+Math.floor(1000+Math.random()*9000));S('lf_claims',claims);
 var arr=items();var it=arr.find(function(x){return x.id===c.item});if(it)it.status='已认领';saveItems(arr);
 if(c.kind==='found-report'){addPoints(getRules().find,t('pt.efind'));pushMsg(t('mp.ok')+tr(c.itemName)+t('mp.ok2'));toast(t('toast.foundOk'));}
 else{pushMsg(t('mp.ok')+tr(c.itemName)+t('mp.ok2'));toast(t('toast.pass')+c.code);}
 openDetail(c.item);}
function markDone(id){var arr=items();var it=arr.find(function(x){return x.id===id});if(it){it.status='已认领';saveItems(arr);toast(t('toast.done'));openDetail(id);}}
function foundSheet(){openSheet('<h3>'+esc(t('fr.title'))+'</h3><div class="note">'+t('fr.note')+'</div><div class="field"><label>'+esc(t('fr.byLbl'))+'</label><input id="fr-by" placeholder="'+esc(t('fr.byPh'))+'"></div><div class="field"><label>'+esc(t('fr.descLbl'))+'</label><textarea id="fr-desc" placeholder="'+esc(t('fr.descPh'))+'"></textarea></div><button class="btn" onclick="submitFoundReport()">'+esc(t('fr.submit'))+'</button>')}
function submitFoundReport(){var b=document.getElementById('fr-by').value.trim(),d=document.getElementById('fr-desc').value.trim();if(!b||!d){toast(t('cl.need'));return;}var it=items().find(function(x){return x.id===CUR_ID});var claims=L('lf_claims');claims.push({id:uid(),item:CUR_ID,itemName:it.name,desc:d,by:b,ts:Date.now(),status:'待确认',kind:'found-report',code:''});S('lf_claims',claims);pushMsg(t('mp.sub')+tr(it.name)+')');closeSheet();toast(t('fr.done'));openDetail(CUR_ID);}
function pushMsg(m){var x=L('lf_msgs');x.unshift({t:m,ts:Date.now()});S('lf_msgs',x);}
function renderMsg(){var m=L('lf_msgs');document.getElementById('msg-list').innerHTML=m.length?m.map(function(x){return '<div class="msg">'+esc(msgText(x))+'<div class="t">'+ago(x.ts)+'</div></div>'}).join(''):'<div class="empty">'+esc(t('msg.none'))+'</div>';}
function renderMe(){var arr=items(),claims=L('lf_claims');
 var mine=arr.filter(function(x){return x.mine});
 document.getElementById('me-pub').innerHTML=mine.length?mine.map(function(it){return '<div class="msg" style="margin-bottom:8px"><b>'+esc(tr(it.name))+'</b> · '+esc(tr(it.status))+'<div class="t">'+esc(tr(it.loc))+' · '+ago(it.ts)+' · <a href="javascript:void(0)" style="color:#c0392b" onclick="delItem(\''+it.id+'\')">'+esc(t('me.del'))+'</a></div></div>'}).join(''):'<div style="color:#9aa8a2;font-size:13px">'+esc(t('me.nopub'))+'</div>';
 var mc=claims.filter(function(c){return true});
 document.getElementById('me-claim').innerHTML=mc.length?mc.map(function(c){return '<div class="msg" style="margin-bottom:8px"><b>'+esc(tr(c.itemName))+'</b> · '+esc(tr(c.status))+(c.code?' · '+esc(t('me.code'))+' <b>'+c.code+'</b>':'')+'<div class="t">'+esc(tr(c.desc))+'</div></div>'}).join(''):'<div style="color:#9aa8a2;font-size:13px">'+esc(t('me.noclaim'))+'</div>';
 /* 闪光点余额与明细 */
 var _b=getPoints(),_l=getLog();
 document.getElementById('pt-bal').textContent=_b;
 document.getElementById('pt-log').innerHTML=_l.length?_l.slice(0,6).map(function(x){
   return '<div style="display:flex;font-size:12px;color:#7d8a84;padding:5px 0;border-bottom:1px solid #f1f4f2"><span style="flex:1">'+esc(tr(x.reason))+'</span><span style="color:'+(x.delta>=0?'#0F6E56':'#BA7517')+';font-weight:600">'+(x.delta>=0?'+':'')+x.delta+' ✨</span></div>';
 }).join(''):'<div style="font-size:12px;color:#9aa8a2;margin-top:4px">'+(LANG==='en'?'No points yet':'暂未获得闪光点')+'</div>';
}
function delItem(id){saveItems(items().filter(function(x){return x.id!==id}));renderMe();toast(t('toast.del'));}
function resetAll(){['lf_items','lf_claims','lf_msgs','lf_points','lf_log'].forEach(function(k){__lsDel(k)});__lsDel('lf_seeded');loadSample();renderHome();}

/* ===== 闪光点（Shining Points） ===== */
var DEFAULT_RULES={deposit:5,find:10,volunteer:5,clue:2};
var DEFAULT_SHOP=[{id:'sp1',name:'文具套装',en:'Stationery set',cost:50},{id:'sp2',name:'校园合作点 9 折券',en:'10% off voucher',cost:20},{id:'sp3',name:'义工时认证 1 小时',en:'1 volunteer hour',cost:30}];
function getShop(){try{return JSON.parse(__lsGet('lf_shop')||'[]')}catch(e){return[]}}
function setShop(s){__lsSet('lf_shop',JSON.stringify(s))}
function getRules(){var d=JSON.parse(JSON.stringify(DEFAULT_RULES));try{var s=JSON.parse(__lsGet('lf_rules'));if(s)for(var k in d)if(s[k]!=null)d[k]=s[k];}catch(e){}return d;}
function setRules(r){__lsSet('lf_rules',JSON.stringify(r))}
function getPoints(){var v=parseInt(__lsGet('lf_points'),10);return isNaN(v)?0:v}
function getLog(){try{return JSON.parse(__lsGet('lf_log')||'[]')}catch(e){return[]}}
function addPoints(d,reason){
 var b=getPoints()+d;if(b<0)b=0;__lsSet('lf_points',b);
 var l=getLog();l.unshift({ts:Date.now(),delta:d,reason:reason});if(l.length>50)l=l.slice(0,50);__lsSet('lf_log',JSON.stringify(l));
 if(d>0)celebrate(d);
 return b;}
function celebrate(d){try{var f=document.createElement('div');f.className='fx';f.textContent='✨ +'+d;document.body.appendChild(f);setTimeout(function(){if(f&&f.parentNode)f.parentNode.removeChild(f);},1400);}catch(e){}}
function renderExchange(){
 var b=getPoints();var shop=getShop();
 var h='<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px"><button class="btn sm ghost" onclick="go(\'me\')">‹ '+esc(t('tab.me'))+'</button><span style="font-size:17px;font-weight:700;color:#1c2b26;flex:1">'+esc(t('pt.title'))+'</span></div>';
 h+='<div class="ptcard" style="margin-bottom:14px"><div class="ptbig" style="margin-bottom:4px">'+b+'</div><div style="font-size:13px;color:#8a6a2f">✨ '+esc(t('pt.cur'))+'</div></div>';
 h+='<div class="note" style="margin-bottom:14px">'+esc(t('pt.desc'))+'</div>';
 h+=shop.length?shop.map(function(p){
  var dis=b<p.cost;
  return '<div class="card" style="align-items:center"><div style="flex:1"><div style="font-size:15px;font-weight:600;color:#1c2b26">'+esc(LANG==='en'?p.en:p.name)+'</div><div style="font-size:12px;color:#7d8a84;margin-top:3px">'+p.cost+' ✨</div></div>'+
   (dis?'<button class="btn sm ghost" disabled style="opacity:.5">'+esc(t('pt.redeem'))+'</button>':'<button class="btn sm" onclick="redeem(\''+p.id+'\','+p.cost+',\''+(LANG==='en'?p.en:p.name)+'\')">'+esc(t('pt.redeem'))+'</button>')+
   '</div>';
 }).join(''):'<div class="empty">'+esc(t('pt.noProd'))+'</div>';
 document.getElementById('pg-exchange').innerHTML=h;}
function redeem(id,cost,name){
 var b=getPoints();if(b<cost){toast(t('pt.notenough'));return;}
 addPoints(-cost,'兑换：'+name);toast(t('pt.ok'));renderExchange();renderMe();}
function addShop(){var n=document.getElementById('sp-name').value.trim(),c=parseInt(document.getElementById('sp-cost').value,10);if(!n||isNaN(c)||c<1){toast(t('toast.need'));return;}var s=getShop();s.push({id:uid(),name:n,cost:c,en:n});setShop(s);document.getElementById('sp-name').value='';document.getElementById('sp-cost').value='';renderAdmin();}
function delShop(id){setShop(getShop().filter(function(x){return x.id!==id}));renderAdmin();}
function saveRules(){
 var r={};['succeed','volunteer','clue'].forEach(function(k){var v=parseInt(document.getElementById('rr-'+k).value,10);r[k]=isNaN(v)?0:v;});
 setRules(r);toast('积分规则已更新');renderAdmin();}
function manualAdd(){
 var v=parseInt(document.getElementById('ma-v').value,10);if(isNaN(v)||!v){toast('分值无效');return;}
 var reason=document.getElementById('ma-r').value.trim()||(v>0?t('pt.eVol'):'调整');
 addPoints(v,reason);toast('闪光点 '+(v>=0?'+':'')+v);renderAdmin();renderMe();}

/* ===== 管理后台（口令进入） ===== */
function getPwd(){return __lsGet('lf_pwd')||'54088'}
function isAdmin(){return __ssGet('lf_admin')==='1'}
function adminLogin(){
 if(isAdmin()){go('admin');return;}
 openSheet('<h3>'+esc(t('ad.login'))+'</h3><div class="note">'+esc(t('ad.loginNote'))+'</div><div class="field"><label>'+esc(t('ad.pwdLbl'))+'</label><input id="a-pwd" type="password" placeholder="'+esc(t('ad.pwdPh'))+'"></div><button class="btn" onclick="doLogin()">'+esc(t('ad.enter'))+'</button><div class="note" style="margin-top:10px">默认口令 54088 · <a href="javascript:resetPwd()" style="color:#c2410c">忘记口令？恢复默认</a></div>');}
function resetPwd(){__lsDel('lf_pwd');toast('口令已恢复为 54088');var i=document.getElementById('a-pwd');if(i){i.value='';i.placeholder='54088';i.focus();}}
function doLogin(){var el=document.getElementById('a-pwd');if(!el){toast('请重新打开登录框');return;}
 var v=(el.value||'').trim();
 if(v!==getPwd()){toast(t('toast.wrongPwd')+'（默认 54088）');return;}
 __ssSet('lf_admin','1');closeSheet();go('admin');toast(t('toast.login'));}
function adminLogout(){__ssDel('lf_admin');go('me');toast(t('toast.logout'));}
function renderAdmin(){
 if(!isAdmin()){adminLogin();return;}
 var arr=items(),claims=L('lf_claims');
 var pend=arr.filter(function(x){return x.status==='待认领'}).length;
 var done=arr.filter(function(x){return x.status==='已认领'}).length;
 var rate=arr.length?Math.round(done/arr.length*100)+'%':'0%';
 var cp=claims.filter(function(c){return c.status==='待审核'}).length;
 var cnt={};arr.forEach(function(x){cnt[x.cat]=(cnt[x.cat]||0)+1});
 var catHtml=Object.keys(cnt).map(function(k){return '<div class="badge">'+esc(tr(k))+' '+cnt[k]+' '+esc(t('items'))+'</div>'}).join('')||'<div style="font-size:12px;color:#9aa8a2">'+esc(t('ad.nodata'))+'</div>';
 var h='<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px"><span style="font-size:17px;font-weight:700;color:#1c2b26;flex:1">'+esc(t('ad.title'))+'</span><button class="btn sm ghost" onclick="adminLogout()">'+esc(t('ad.out'))+'</button></div>';
 h+='<div class="stat3"><div><b>'+arr.length+'</b><span>'+esc(t('ad.all'))+'</span></div><div><b>'+pend+'</b><span>'+esc(t('ad.pend'))+'</span></div><div><b>'+done+'</b><span>'+esc(t('ad.got'))+'</span></div><div><b>'+rate+'</b><span>'+esc(t('me.rate'))+'</span></div></div>';
 h+='<div class="panel" style="padding:12px 14px"><div style="font-size:13px;font-weight:600;color:#1c2b26;margin-bottom:8px">'+esc(t('ad.catDist'))+'</div><div class="badge-row">'+catHtml+'</div></div>';
 h+='<div class="panel" style="padding:12px 14px"><div style="font-size:13px;font-weight:600;color:#1c2b26;margin-bottom:8px">'+esc(t('ad.review'))+cp+esc(t('ad.unit'))+'</div>';
 if(!claims.length){h+='<div style="font-size:12px;color:#9aa8a2">'+esc(t('ad.noclaim'))+'</div>';}
 claims.forEach(function(c){h+='<div class="msg" style="margin-bottom:8px"><b>'+esc(tr(c.itemName))+'</b> · '+esc(tr(c.status))+'<div class="t">'+esc(t('me.apply'))+esc(tr(c.by))+'　'+esc(tr(c.desc))+'</div><div style="margin-top:6px">'+((c.status==='待审核'||c.status==='待确认')?'<button class="btn sm" onclick="approve(\''+c.id+'\')">'+esc(t('ad.pass'))+'</button> <button class="btn sm warn" onclick="reject(\''+c.id+'\')" style="margin-left:6px">'+esc(t('ad.rej'))+'</button>':(c.code?'<span class="code">'+c.code+'</span>':'✓'))+'</div></div>';});
 h+='</div>';
 h+='<div class="panel" style="padding:12px 14px"><div style="font-size:13px;font-weight:600;color:#1c2b26;margin-bottom:8px">'+esc(t('ad.mng'))+'</div>';
 arr.forEach(function(it){h+='<div class="msg" style="margin-bottom:8px"><b>'+esc(tr(it.name))+'</b> · '+esc(tr(it.cat))+' · '+esc(tr(it.status))+'<div class="t">'+esc(tr(it.loc))+' · '+esc(tr(it.contact))+' · '+ago(it.ts)+'</div><div style="margin-top:6px"><button class="btn sm" onclick="adminEditItem(\''+it.id+'\')">'+esc(t('ad.view'))+'</button> <button class="btn sm warn" onclick="takeDown(\''+it.id+'\')" style="margin-left:6px">'+esc(t('ad.down'))+'</button> <button class="btn sm ghost" onclick="delFrom(\''+it.id+'\')" style="margin-left:6px">'+esc(t('ad.del'))+'</button></div></div>';});
 h+='</div>';
  var r=getRules();
 h+='<div class="panel" style="padding:12px 14px"><div style="font-size:13px;font-weight:600;color:#1c2b26;margin-bottom:8px">'+esc(t('pt.rules'))+'</div>';
 h+='<div style="display:flex;flex-wrap:wrap;gap:8px">';
 ['deposit','find'].forEach(function(k){
  h+='<div style="flex:1;min-width:92px"><div style="font-size:11px;color:#7d8a84">'+esc(t('pt.r'+k))+'</div><input id="rr-'+k+'" type="number" value="'+r[k]+'" style="width:100%;border:1px solid #dbe3df;border-radius:8px;padding:6px;font-size:13px;margin-top:3px"></div>';
 });
 h+='</div><button class="btn sm" style="margin-top:10px" onclick="saveRules()">'+esc(t('pt.saveRule'))+'</button>';
 h+='<div style="margin-top:14px;font-size:13px;font-weight:600;color:#1c2b26">'+esc(t('pt.manualAdd'))+'</div>';
 h+='<div style="display:flex;gap:8px;margin-top:6px"><input id="ma-v" type="number" placeholder="'+esc(t('pt.addVal'))+'" style="width:80px;border:1px solid #dbe3df;border-radius:8px;padding:8px;font-size:13px"><input id="ma-r" placeholder="'+esc(t('pt.addReason'))+'" style="flex:1;border:1px solid #dbe3df;border-radius:8px;padding:8px;font-size:13px"><button class="btn sm" onclick="manualAdd()">'+esc(t('pt.manualAdd'))+'</button></div>';
 h+='</div>';
 h+='<div class="panel" style="padding:12px 14px"><div style="font-size:13px;font-weight:600;color:#1c2b26;margin-bottom:8px">'+esc(t('pt.shop'))+'</div>';
 var shop=getShop();
 h+='<div style="display:flex;gap:8px;margin-bottom:10px"><input id="sp-name" placeholder="'+esc(t('pt.prodName'))+'" style="flex:1;border:1px solid #dbe3df;border-radius:8px;padding:8px;font-size:13px"><input id="sp-cost" type="number" placeholder="'+esc(t('pt.prodCost'))+'" style="width:96px;border:1px solid #dbe3df;border-radius:8px;padding:8px;font-size:13px"><button class="btn sm" onclick="addShop()">'+esc(t('pt.prodAdd'))+'</button></div>';
 h+=shop.length?shop.map(function(p){return '<div class="msg" style="margin-bottom:6px"><b>'+esc(LANG==='en'?p.en:p.name)+'</b> · '+p.cost+' ✨ <a href="javascript:void(0)" style="color:#c0392b;margin-left:8px" onclick="delShop(\''+p.id+'\')">'+esc(t('pt.delProd'))+'</a></div>';}).join(''):'<div style="font-size:12px;color:#9aa8a2">'+esc(t('pt.noProd'))+'</div>';
 h+='</div>';
 h+='<div class="panel" style="padding:12px 14px"><div style="font-size:13px;font-weight:600;color:#1c2b26;margin-bottom:8px">'+esc(t('ad.ledger'))+'</div>';
 var plog=getLog();
 h+='<div style="font-size:22px;font-weight:800;color:#0F6E56">'+getPoints()+' ✨</div>';
 h+='<div style="font-size:12px;color:#7d8a84;margin:6px 0 8px">'+esc(t('ad.ledgerLog'))+'</div>';
 h+=plog.length?plog.map(function(x){return '<div style="display:flex;font-size:12px;color:#7d8a84;padding:4px 0;border-bottom:1px solid #f1f4f2"><span style="flex:1">'+esc(tr(x.reason))+'</span><span style="color:'+(x.delta>=0?'#0F6E56':'#BA7517')+';font-weight:600;margin-left:8px">'+(x.delta>=0?'+':'')+x.delta+'</span><span style="margin-left:8px;color:#9aa8a2">'+ago(x.ts)+'</span></div>';}).join(''):'<div style="font-size:12px;color:#9aa8a2">'+esc(t('ad.ledgerEmpty'))+'</div>';
 h+='</div>';
 h+='<div class="panel" style="padding:12px 14px"><div style="font-size:13px;font-weight:600;color:#1c2b26;margin-bottom:8px">'+esc(t('ad.msgTitle'))+'</div>';
 var amsgs=L('lf_msgs');
 h+=amsgs.length?amsgs.map(function(m){return '<div class="msg" style="margin-bottom:6px">'+esc(msgText(m))+'<div class="t">'+ago(m.ts)+'</div></div>';}).join('')+'<button class="btn sm ghost" style="margin-top:8px" onclick="clearMsgs()">'+esc(t('ad.clearMsg'))+'</button>':'<div style="font-size:12px;color:#9aa8a2">'+esc(t('ad.noMsg'))+'</div>';
 h+='</div>';
 h+='<div class="panel" style="padding:12px 14px"><div style="font-size:13px;font-weight:600;color:#1c2b26;margin-bottom:8px">'+esc(t('ad.data'))+'</div><div style="display:flex;gap:8px"><button class="btn sm ghost" onclick="exportData()">'+esc(t('ad.export'))+'</button><button class="btn sm ghost" onclick="changePwd()">'+esc(t('ad.chpwd'))+'</button></div><div style="font-size:11px;color:#9aa8a2;margin-top:8px">'+esc(t('ad.foot'))+'</div></div>';
 document.getElementById('pg-admin').innerHTML=h;}
function reject(cid){var cs=L('lf_claims');var c=cs.find(function(x){return x.id===cid});
 if(c){c.status='已驳回';S('lf_claims',cs);pushMsg(t('mp.rej')+tr(c.itemName)+')');}toast(t('toast.reject'));renderAdmin();}
function takeDown(id){var arr=items();var it=arr.find(function(x){return x.id===id});
 if(it){it.status='已下架';it.name='[已下架] '+it.name;saveItems(arr);}toast(t('toast.down'));renderAdmin();}
function delFrom(id){saveItems(items().filter(function(x){return x.id!==id}));toast(t('toast.del'));renderAdmin();}
function adminEditItem(id){var it=items().find(function(x){return x.id===id});if(!it)return;var cats=['证件类','电子设备','生活用品','书籍文具','其他'];var opts=cats.map(function(c){return '<option'+(c===it.cat?' selected':'')+'>'+c+'</option>';}).join('');var sts=['待认领','已认领','已下架'];var sopts=sts.map(function(s){return '<option'+(s===it.status?' selected':'')+'>'+s+'</option>';}).join('');openSheet('<h3>'+esc(t('ad.edit'))+'</h3><div class="field"><label>'+esc(t('ad.aeName'))+'</label><input id="ae-name" value="'+esc(it.name)+'"></div><div class="field"><label>'+esc(t('ad.aeCat'))+'</label><select id="ae-cat">'+opts+'</select></div><div class="field"><label>'+esc(t('ad.aeLoc'))+'</label><input id="ae-loc" value="'+esc(it.loc)+'"></div><div class="field"><label>'+esc(t('ad.aeDesc'))+'</label><textarea id="ae-desc">'+esc(it.desc)+'</textarea></div><div class="field"><label>'+esc(t('ad.aeContact'))+'</label><input id="ae-contact" value="'+esc(it.contact)+'"></div><div class="field"><label>'+esc(t('ad.aeStatus'))+'</label><select id="ae-status">'+sopts+'</select></div><button class="btn" onclick="saveAdminItem(\''+id+'\')">'+esc(t('ad.save'))+'</button>');}
function saveAdminItem(id){var arr=items();var it=arr.find(function(x){return x.id===id});if(it){it.name=document.getElementById('ae-name').value.trim()||it.name;it.cat=document.getElementById('ae-cat').value;it.loc=document.getElementById('ae-loc').value.trim();it.desc=document.getElementById('ae-desc').value.trim();it.contact=document.getElementById('ae-contact').value.trim();it.status=document.getElementById('ae-status').value;saveItems(arr);}closeSheet();toast(t('toast.saved'));renderAdmin();}
function clearMsgs(){S('lf_msgs',[]);toast(t('toast.saved'));renderAdmin();}
function exportData(){var data={items:items(),claims:L('lf_claims'),exportAt:new Date().toISOString()};
 var blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
 var a=document.createElement('a');a.href=URL.createObjectURL(blob);
 a.download=LANG==='en'?'lost-found-export.json':'失物回家数据导出.json';a.click();toast(t('toast.exp'));}
function changePwd(){openSheet('<h3>'+esc(t('ch.title'))+'</h3><div class="field"><label>'+esc(t('ch.p1'))+'</label><input id="p1" type="password" placeholder="'+esc(t('ch.p1ph'))+'"></div><div class="field"><label>'+esc(t('ch.p2'))+'</label><input id="p2" type="password"></div><button class="btn" onclick="savePwd()">'+esc(t('ch.save'))+'</button>');}
function savePwd(){var a=document.getElementById('p1').value.trim(),b=document.getElementById('p2').value.trim();
 if(a.length<4){toast(t('ch.short'));return;}if(a!==b){toast(t('ch.diff'));return;}
 __lsSet('lf_pwd',a);closeSheet();toast(t('toast.pwd'));}

/* ===== 演示样本数据（模拟真实校园一周内的失物） ===== */
function sampleData(){
 var now=Date.now(),H=36e5,D=24*H;
 var ITEMS=[
  {type:'found',name:'蓝色保温杯',cat:'生活用品',loc:'食堂二楼',desc:'蓝色杯身，有一只熊猫贴纸，杯底有轻微划痕',contact:'高一3班 李明',ts:now-2*H,status:'待认领'},
  {type:'found',name:'黑框近视眼镜',cat:'其他',loc:'宿舍楼 B 座洗漱间',desc:'镜腿有轻微变形，装在灰色眼镜盒里',contact:'高二2班 陈嘉',ts:now-5*H,status:'待认领'},
  {type:'found',name:'学生卡（王小红）',cat:'证件类',loc:'图书馆三楼',desc:'白色卡面完好，姓名王小红，号码照片已遮挡，已交德育处',contact:'高二1班 陈晨',ts:now-8*H,status:'待认领'},
  {type:'found',name:'运动手表',cat:'电子设备',loc:'游泳馆更衣室',desc:'黑色表带，屏幕有轻微划痕，贵重物品已交德育处保管',contact:'高一4班 吴凡',ts:now-11*H,status:'待认领'},
  {type:'found',name:'校服外套（秋季款）',cat:'生活用品',loc:'体育馆看台',desc:'深蓝色 S 码，左袖口有一小块墨迹',contact:'高一2班 刘洋',ts:now-20*H,status:'待认领'},
  {type:'lost',name:'英语词典（牛津中阶）',cat:'书籍文具',loc:'高三教学楼 405',desc:'扉页写着名字，外包装有蓝色书皮',contact:'高一5班 张小雨',ts:now-26*H,status:'待认领',mine:true},
  {type:'found',name:'黑色 AirPods 耳机盒',cat:'电子设备',loc:'操场看台',desc:'黑色盒盖内侧贴有姓名贴，已交德育处',contact:'高一5班 张小雨',ts:now-30*H,status:'待认领'},
  {type:'found',name:'充电宝（10000mAh）',cat:'电子设备',loc:'图书馆自习区',desc:'白色机身，贴有一张科比贴纸',contact:'高二3班 周天',ts:now-1.2*D,status:'待认领'},
  {type:'lost',name:'粉色水杯',cat:'生活用品',loc:'操场跑道旁',desc:'杯盖是粉色，带吸管',contact:'高一1班 赵蕾',ts:now-1.6*D,status:'待认领',mine:true},
  {type:'found',name:'透明格子雨伞',cat:'生活用品',loc:'校门口保安室',desc:'透明伞面，伞柄有一个棕色小恐龙挂件',contact:'高二3班 周天',ts:now-2*D,status:'待认领'},
  {type:'found',name:'白色计算器',cat:'书籍文具',loc:'物理实验室',desc:'白色 CASIO fx-991，背面写着学号后四位',contact:'高一1班 赵蕾',ts:now-3*D,status:'已认领'},
  {type:'found',name:'钥匙串（3 把钥匙 + 小熊挂件）',cat:'其他',loc:'食堂一楼',desc:'银色钥匙三把，挂件为棕色小熊，其中一把是宿舍钥匙',contact:'高一2班 刘洋',ts:now-4*D,status:'已认领'},
  {type:'found',name:'学生卡（李明）',cat:'证件类',loc:'宿舍楼 A 座',desc:'绿色卡套，已归还本人',contact:'高二1班 陈晨',ts:now-5*D,status:'已认领'},
  {type:'lost',name:'数学课本（必修一）',cat:'书籍文具',loc:'教学楼 A 座 302',desc:'蓝色封面，扉页有名字，里面夹着错题便签',contact:'高一2班 刘洋',ts:now-6*D,status:'待认领'}
 ];
 var i1=uid(),i2=uid(),i3=uid(),i4=uid(),i5=uid(),i6=uid();
 ITEMS[0].id=i1;ITEMS[2].id=i2;ITEMS[4].id=i3;ITEMS[9].id=i4;ITEMS[10].id=i5;ITEMS[11].id=i6;
 ITEMS.forEach(function(it){if(!it.id)it.id=uid();});
 return {
  items:ITEMS,
  claims:[
   {id:uid(),item:i1,itemName:'蓝色保温杯',desc:'蓝色杯身有一只熊猫贴纸，杯底有划痕，里面原来装的是温水',by:'高二4班 林一',ts:now-40*6e4,status:'待审核',code:''},
   {id:uid(),item:i2,itemName:'学生卡（王小红）',desc:'名字是王小红，照片是扎马尾，卡套是紫色',by:'高一2班 王小红',ts:now-3*H,status:'待审核',code:''},
   {id:uid(),item:i3,itemName:'校服外套（秋季款）',desc:'S 码但我记错了，其实是 M 码',by:'高二2班 郑好',ts:now-6*H,status:'已驳回',code:''},
   {id:uid(),item:i5,itemName:'白色计算器',desc:'CASIO fx-991，背面学号后四位是 0713',by:'高三1班 孙越',ts:now-2.5*D,status:'已通过',code:'4821'}
  ],
  msgs:[
   {t:'你的招领「白色计算器」有一条新的认领申请，请到后台核验',ts:now-2.5*D,en:'Your found item "White calculator" has a new claim. Please check it in the admin page.'},
   {t:'你发布的寻物「英语词典（牛津中阶）」已发布成功，有匹配会通知你',ts:now-26*H,en:'Your post "English Dictionary (Oxford Intermediate)" is live. You will be alerted on a match.'},
   {t:'提示：证件类与贵重物品请交德育处保管，平台只做登记',ts:now-3*D,en:'Note: ID cards and valuables should be handed to the Moral Office. This platform only records them.'}
  ]};}
function msgText(m){return LANG==='en'?(m.en||m.t):m.t;}
function applyDataI18n(){ MAP=buildMap(); }
function loadSample(){var d=sampleData();saveItems(d.items);S('lf_claims',d.claims);S('lf_msgs',d.msgs);__lsSet('lf_seeded','1');renderHome();toast(t('toast.seeded'));}
function ensureItemIds(){var a=items();var dirty=false;a.forEach(function(it){if(!it.id){it.id=uid();dirty=true;}});if(dirty)saveItems(a);}
function seed(){if(__lsGet('lf_seeded')){var _a=items();if(!_a.length){loadSample();return;}if(!__lsGet('lf_shop'))setShop(DEFAULT_SHOP);return;}loadSample();if(!__lsGet('lf_shop'))setShop(DEFAULT_SHOP);}
seed();ensureItemIds();MAP=buildMap();buildCatSelect();applyI18n();renderChips();renderItemGrid();renderHome();
if(!LANG){/* 首次进入：显示语言选择首屏 */
 document.getElementById('langscreen').classList.remove('off');
 pickLang('zh');
}else{document.getElementById('langscreen').classList.add('off');}
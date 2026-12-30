(() => {
  "use strict";
  const days = window.REMEMBRANCE_DAYS || [];
  const $ = (id) => document.getElementById(id);
  const PAGE_SIZE = 10;
  const TZ = "Asia/Tehran";
  const TEHRAN_DATE = new Intl.DateTimeFormat("en-CA", {timeZone:TZ, year:"numeric",month:"2-digit",day:"2-digit"});
  const messages = {
    en:{
      next:"Next daily section", complete:"All remembrance days are open", before:"First daily section",
      open:"Available", today:"Today", archive:"Archive", locked:"Locked", nextDay:"Next daily section",
      normalDesc:"Short English direct-post texts for X. Copy the text or open an editable draft.",
      premiumDesc:"Long-form English direct-post texts with more room for testimony, history and remembrance. Copy or open an editable draft.",
      archiveNote:"This collection was prepared for the selected date. Check date-specific wording before sharing.",
      loading:"Loading this day’s collection…", loadError:"The text collection could not be loaded. Please try selecting the date again.",
      copy:"Copy", openX:"Open in X ↗", copied:"Copied to clipboard", copyFail:"Copy unavailable. Select the text manually.",
      download:"Download PNG", openPoster:"Open poster", page:"Page", posterAlt:"Original symbolic memorial poster",
      days:"d", hours:"h", minutes:"m", seconds:"s", allOpen:"Complete",
      noText:"No text available for this day.", noDate:"Choose a day to begin.",
      close:"Close", randomTitle:"Random selection",
    },
    fa:{
      next:"زمان فعال شدن روز بعد", complete:"تمام روزهای یادبود فعال‌اند", before:"زمان فعال شدن روز نخست",
      open:"در دسترس", today:"امروز", archive:"آرشیو", locked:"قفل", nextDay:"زمان فعال شدن روز بعد",
      normalDesc:"متن‌های کوتاه انگلیسی برای پست مستقیم در X. متن را کپی کنید یا در پیش‌نویس قابل ویرایش باز کنید.",
      premiumDesc:"متن‌های بلند انگلیسی با فضای بیشتر برای روایت‌ها، تاریخ و یادبود. متن را کپی کنید یا در پیش‌نویس قابل ویرایش باز کنید.",
      archiveNote:"این مجموعه برای تاریخ انتخاب‌شده تهیه شده است. پیش از انتشار، عبارت‌های مربوط به تاریخ را بررسی کنید.",
      loading:"در حال بارگذاری مجموعهٔ این روز…", loadError:"مجموعهٔ متن‌ها بارگذاری نشد. دوباره تاریخ را انتخاب کنید.",
      copy:"کپی", openX:"باز کردن در X ↗", copied:"متن کپی شد", copyFail:"کپی ممکن نبود؛ متن را دستی انتخاب کنید.",
      download:"دریافت PNG", openPoster:"نمایش پوستر", page:"صفحه", posterAlt:"پوستر هنری و نمادین یادبود",
      days:"روز", hours:"س", minutes:"د", seconds:"ث", allOpen:"فعال",
      noText:"متنی برای این روز در دسترس نیست.", noDate:"برای آغاز یک روز را انتخاب کنید.",
      close:"بستن", randomTitle:"انتخاب تصادفی",
    }
  };
  const posterInfo=[
    ["01_We_Remember.png","We Remember","به یاد می‌آوریم"],
    ["02_They_Should_Have_Come_Home.png","They Should Have Come Home","باید به خانه بازمی‌گشتند"],
    ["03_Two_Days.png","Two Days","دو روز"],
    ["04_History_Must_Not_Be_Erased.png","History Must Not Be Erased","تاریخ نباید پاک شود"],
    ["05_An_Empty_Chair.png","An Empty Chair","صندلی خالی"],
    ["06_Truth_Is_Not_Optional.png","Truth Is Not Optional","حقیقت انتخابی نیست"],
    ["07_Every_Life_Had_A_Future.png","Every Life Had a Future","هر زندگی آینده‌ای داشت"],
    ["08_Absence_Is_A_Memory.png","Absence Is a Memory","غیاب، یاد و خاطره است"],
    ["09_One_Year_On.png","One Year On","یک سال بعد"],
    ["10_A_Memory_That_Will_Not_Fade.png","A Memory That Will Not Fade","خاطره‌ای که محو نمی‌شود"],
    ["11_They_Could_Not_Silence_Iran.png", "They Could Not Silence Iran", "They Could Not Silence Iran"],
    ["12_36500_Lives_Lost.png", "36500 Lives Lost", "36500 Lives Lost"],
    ["13_Children_Deserved_A_Future.png", "Children Deserved A Future", "Children Deserved A Future"],
    ["14_Healing_The_Wounded_Was_Not_A_Crime.png", "Healing The Wounded Was Not A Crime", "Healing The Wounded Was Not A Crime"],
    ["15_Lion_And_Sun_Revolution_Lives_On.png", "Lion And Sun Revolution Lives On", "Lion And Sun Revolution Lives On"],
    ["16_Foreign_Militias_Demand_Accountability.png", "Foreign Militias Demand Accountability", "Foreign Militias Demand Accountability"],
    ["17_Grief_Is_Not_A_Crime.png", "Grief Is Not A Crime", "Grief Is Not A Crime"],
    ["18_World_Hear_Iran.png", "World Hear Iran", "World Hear Iran"],
    ["19_Neither_Forget_Nor_Forgive.png", "Neither Forget Nor Forgive", "Neither Forget Nor Forgive"],
    ["20_Freedom_For_The_Living.png", "Freedom For The Living", "Freedom For The Living"],
    ["21_Someones_Whole_World.png", "Someones Whole World", "Someones Whole World"],
    ["22_Every_Life_Was_A_World.png", "Every Life Was A World", "Every Life Was A World"],
    ["23_We_Will_Never_Forget_Nor_Forgive.png", "We Will Never Forget Nor Forgive", "We Will Never Forget Nor Forgive"],
    ["24_The_Revolution_Continues.png", "The Revolution Continues", "The Revolution Continues"],
    ["25_They_Could_Not_Take_Our_Will.png", "They Could Not Take Our Will", "They Could Not Take Our Will"],
    ["26_No_Silence_Can_Erase_Their_Names.png", "No Silence Can Erase Their Names", "No Silence Can Erase Their Names"],
    ["27_Our_Freedom_Is_Their_Unfinished_Dream.png", "Our Freedom Is Their Unfinished Dream", "Our Freedom Is Their Unfinished Dream"],
    ["28_A_Nation_Carries_Their_Memory.png", "A Nation Carries Their Memory", "A Nation Carries Their Memory"],
    ["29_Their_Memory_Is_Our_Promise.png", "Their Memory Is Our Promise", "Their Memory Is Our Promise"],
    ["30_We_Carry_Them_With_Us.png", "We Carry Them With Us", "We Carry Them With Us"],
    ["31_They_Had_Dreams_They_Had_Tomorrows.png", "They Had Dreams They Had Tomorrows", "They Had Dreams They Had Tomorrows"],
    ["32_They_Deserved_To_Live.png", "They Deserved To Live", "They Deserved To Live"],
    ["33_A_Nation_Will_Never_Forget.png", "A Nation Will Never Forget", "A Nation Will Never Forget"],
    ["34_Our_Grief_Will_Not_Become_Silence.png", "Our Grief Will Not Become Silence", "Our Grief Will Not Become Silence"],
    ["35_We_Will_Never_Forgive.png", "We Will Never Forgive", "We Will Never Forgive"],
    ["36_Freedom_Is_The_Promise_We_Keep.png", "Freedom Is The Promise We Keep", "Freedom Is The Promise We Keep"],
    ["37_Demand_Justice_For_Each_One.png", "Demand Justice For Each One", "Demand Justice For Each One"],
    ["38_No_Silence_No_Forgetting_No_Impunity.png", "No Silence No Forgetting No Impunity", "No Silence No Forgetting No Impunity"],
    ["39_The_Future_They_Fought_For_Must_Live.png", "The Future They Fought For Must Live", "The Future They Fought For Must Live"],
    ["40_Their_Memory_Walks_With_Us.png", "Their Memory Walks With Us", "Their Memory Walks With Us"],
    ["41_Every_Life_Mattered.png", "Every Life Mattered", "Every Life Mattered"],
    ["42_A_Future_Without_Fear.png", "A Future Without Fear", "A Future Without Fear"],
    ["43_They_Were_Our_Loved_Ones.png", "They Were Our Loved Ones", "They Were Our Loved Ones"],
    ["44_Iran_Mourns_Iran_Remembers.png", "Iran Mourns Iran Remembers", "Iran Mourns Iran Remembers"],
    ["45_Cannot_Erase_This_Crime.png", "Cannot Erase This Crime", "Cannot Erase This Crime"],
    ["46_The_World_Must_Not_Look_Away.png", "The World Must Not Look Away", "The World Must Not Look Away"],
    ["47_Silence_Is_Not_Peace.png", "Silence Is Not Peace", "Silence Is Not Peace"],
    ["48_More_Than_36500_Never_Forgotten.png", "More Than 36500 Never Forgotten", "More Than 36500 Never Forgotten"],
    ["49_Freedom_Is_The_Future.png", "Freedom Is The Future", "Freedom Is The Future"],
    ["50_The_Revolution_Continues.png", "The Revolution Continues", "The Revolution Continues"],
    ["51_A_Year_Cannot_Erase_Them.png", "A Year Cannot Erase Them", "A Year Cannot Erase Them"],
    ["52_Their_Places_Remain.png", "Their Places Remain", "Their Places Remain"],
    ["53_Eight_Nine_Never_Forget.png", "Eight Nine Never Forget", "Eight Nine Never Forget"],
    ["54_Truth_Survives_Darkness.png", "Truth Survives Darkness", "Truth Survives Darkness"],
    ["55_Unfinished_Dreams.png", "Unfinished Dreams", "Unfinished Dreams"],
    ["56_No_Freedom_Without_Justice.png", "No Freedom Without Justice", "No Freedom Without Justice"],
    ["57_The_Country_Remembers.png", "The Country Remembers", "The Country Remembers"],
    ["58_A_Silent_Street.png", "A Silent Street", "A Silent Street"],
    ["59_The_Revolution_Lives.png", "The Revolution Lives", "The Revolution Lives"],
    ["60_We_Carry_Their_Memory.png", "We Carry Their Memory", "We Carry Their Memory"],
    ["61_More_Than_A_Number.png", "More Than A Number", "More Than A Number"],
    ["62_The_Classroom_Should_Have_Been_Full.png", "The Classroom Should Have Been Full", "The Classroom Should Have Been Full"],
    ["63_No_Blackout_Can_Bury_The_Truth.png", "No Blackout Can Bury The Truth", "No Blackout Can Bury The Truth"],
    ["64_To_Heal_Is_Human.png", "To Heal Is Human", "To Heal Is Human"],
    ["65_Every_Family_Deserves_Answers.png", "Every Family Deserves Answers", "Every Family Deserves Answers"],
    ["66_Do_Not_Let_Their_Stories_Disappear.png", "Do Not Let Their Stories Disappear", "Do Not Let Their Stories Disappear"],
    ["67_Freedom_Was_Their_Dream.png", "Freedom Was Their Dream", "Freedom Was Their Dream"],
    ["68_Justice_For_The_Dead_Freedom_For_The_Living.png", "Justice For The Dead Freedom For The Living", "Justice For The Dead Freedom For The Living"],
    ["69_A_Nation_Cannot_Be_Erased.png", "A Nation Cannot Be Erased", "A Nation Cannot Be Erased"],
    ["70_No_Return_To_Silence.png", "No Return To Silence", "No Return To Silence"],
    ["71_Their_Lives_Were_Not_In_Vain.png", "Their Lives Were Not In Vain", "Their Lives Were Not In Vain"],
    ["72_Their_Courage_Lives_On.png", "Their Courage Lives On", "Their Courage Lives On"],
    ["73_The_Future_They_Dreamed_Of.png", "The Future They Dreamed Of", "The Future They Dreamed Of"],
    ["74_Their_Memory_Is_Our_Promise.png", "Their Memory Is Our Promise", "Their Memory Is Our Promise"],
    ["75_The_Revolution_Carries_Their_Memory.png", "The Revolution Carries Their Memory", "The Revolution Carries Their Memory"],
    ["76_What_They_Dreamed_Still_Matters.png", "What They Dreamed Still Matters", "What They Dreamed Still Matters"],
    ["77_Their_Light_Will_Reach_Tomorrow.png", "Their Light Will Reach Tomorrow", "Their Light Will Reach Tomorrow"],
    ["78_We_Remember_We_Continue.png", "We Remember We Continue", "We Remember We Continue"],
    ["79_Their_Hope_Did_Not_End.png", "Their Hope Did Not End", "Their Hope Did Not End"],
    ["80_We_Will_Not_Let_History_Forget.png", "We Will Not Let History Forget", "We Will Not Let History Forget"],
    ["81_They_Should_Have_Grown_Old.png", "They Should Have Grown Old", "They Should Have Grown Old"],
    ["82_The_Voices_We_Carry.png", "The Voices We Carry", "The Voices We Carry"],
    ["83_Every_Tomorrow_Remembers.png", "Every Tomorrow Remembers", "Every Tomorrow Remembers"],
    ["84_A_Place_In_History.png", "A Place In History", "A Place In History"],
    ["85_The_Music_They_Never_Finished.png", "The Music They Never Finished", "The Music They Never Finished"],
    ["86_Justice_Is_The_Foundation.png", "Justice Is The Foundation", "Justice Is The Foundation"],
    ["87_Their_Memory_Unites_Us.png", "Their Memory Unites Us", "Their Memory Unites Us"],
    ["88_No_Peace_Without_Accountability.png", "No Peace Without Accountability", "No Peace Without Accountability"],
    ["89_A_Dream_Still_Alive.png", "A Dream Still Alive", "A Dream Still Alive"],
    ["90_Memory_Will_Outlast_Fear.png", "Memory Will Outlast Fear", "Memory Will Outlast Fear"],
    ["91_A_Date_We_Will_Carry_Forever.png", "A Date We Will Carry Forever", "A Date We Will Carry Forever"],
    ["92_Every_Birthday_They_Should_Have_Had.png", "Every Birthday They Should Have Had", "Every Birthday They Should Have Had"],
    ["93_Darkness_Could_Not_Hide_The_Truth.png", "Darkness Could Not Hide The Truth", "Darkness Could Not Hide The Truth"],
    ["94_A_Name_Not_A_Number.png", "A Name Not A Number", "A Name Not A Number"],
    ["95_They_Deserved_To_See_Their_Dreams.png", "They Deserved To See Their Dreams", "They Deserved To See Their Dreams"],
    ["96_Truth_Is_The_First_Step.png", "Truth Is The First Step", "Truth Is The First Step"],
    ["97_The_Lion_And_Sun_Endures.png", "The Lion And Sun Endures", "The Lion And Sun Endures"],
    ["98_From_Grief_A_Promise.png", "From Grief A Promise", "From Grief A Promise"],
    ["99_Let_The_Next_Generation_Inherit_Freedom.png", "Let The Next Generation Inherit Freedom", "Let The Next Generation Inherit Freedom"],
    ["100_We_Remember_Until_Iran_Is_Free.png", "We Remember Until Iran Is Free", "We Remember Until Iran Is Free"]
  ];
  const state={lang:"en",selected:null,mode:"normal",page:0,today:"",data:null,loading:false,loadError:false,requestId:0,randomIndex:-1,randomValue:"",lastRandom:-1,followingToday:true,posterIndex:-1};
  const loaders=new Map();
  let toastTimer;
  function tr(k){return messages[state.lang][k]||messages.en[k]||k}
  function langLocale(){return state.lang==="fa"?"fa-IR":"en-US"}
  function num(n){return state.lang==="fa"?String(n).replace(/[0-9]/g,v=>"۰۱۲۳۴۵۶۷۸۹"[Number(v)]):String(n)}
  function tehranDate(now=new Date()){
    const p=Object.fromEntries(TEHRAN_DATE.formatToParts(now).filter(x=>x.type!=="literal").map(x=>[x.type,x.value]));
    return p.year+"-"+p.month+"-"+p.day
  }
  // Iran uses UTC+03:30 over this specific Dec 2026–Jan 2027 campaign period.
  function midnight(date){return Date.parse(date+"T00:00:00+03:30")}
  function labelDate(date,long=false){
    if(!date)return "—";
    const d=new Date(date+"T12:00:00Z");
    return new Intl.DateTimeFormat(langLocale(),{timeZone:TZ,calendar:"gregory",month:long?"long":"short",day:"numeric",...(long?{year:"numeric"}:{})}).format(d)
  }
  function duration(ms){
    let s=Math.max(0,Math.ceil(ms/1000));const d=Math.floor(s/86400);s%=86400;
    const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);s%=60;
    const two=n=>num(String(n).padStart(2,"0"));
    return (d?num(d)+" "+tr("days")+" ":"")+two(h)+":"+two(m)+":"+two(s)
  }
  function currentChoice(today){
    const available=days.filter(d=>d.date<=today);
    return available.length?available[available.length-1].date:days[0]?.date
  }
  function stateFor(date){return date>state.today?"locked":date===state.today?"today":"archive"}
  function getDay(){return days.find(x=>x.date===state.selected)}
  function getTexts(){return state.data?.[state.mode]||[]}
  function applyLanguage(lang){
    state.lang=lang==="fa"?"fa":"en";
    document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==="fa"?"rtl":"ltr";
    try{localStorage.setItem("remembrance-language",state.lang)}catch(_){}
    document.querySelectorAll("[data-en][data-fa]").forEach(el=>{el.textContent=el.dataset[state.lang]});
    $("lang-en").setAttribute("aria-pressed",String(state.lang==="en"));$("lang-fa").setAttribute("aria-pressed",String(state.lang==="fa"));
    const alt=$("hero-other");alt.lang=state.lang==="fa"?"en":"fa";alt.dir=state.lang==="fa"?"ltr":"rtl";
    alt.textContent=state.lang==="fa"?"Neither forget nor forgive. Freedom and dignity for Iran.":"نه می‌بخشیم، نه فراموش می‌کنیم؛ آزادی و کرامت برای ایران.";
    $("random-close").setAttribute("aria-label",tr("close"));$("poster-close").setAttribute("aria-label",tr("close"));
    $("page-select").setAttribute("aria-label",tr("page"));
    renderDays();renderPanel();renderPosters();updateClock();
    if(state.randomValue)updateRandomDialog();
    if(state.posterIndex>=0)openPoster(state.posterIndex,false);
  }
  function element(tag,cls,text){
    const el=document.createElement(tag);
    if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;
  }
  function renderDays(){
    const grid=$("day-grid");
    grid.replaceChildren();
    for(const d of days){
      const s=stateFor(d.date),b=element("button","day-btn "+s+(d.date>="2027-01-08"?" memorial":""));
      b.type="button";b.dataset.date=d.date;b.setAttribute("aria-pressed",String(d.date===state.selected));
      b.setAttribute("aria-label",labelDate(d.date,true)+": "+(state.lang==="fa"?d.fa:d.en)+" — "+tr(s));
      b.append(element("span","day-date",labelDate(d.date)),element("span","day-theme",state.lang==="fa"?d.fa:d.en),element("span","day-status",(s==="locked"?"◷ ":s==="today"?"● ":"✓ ")+tr(s)));
      b.addEventListener("click",()=>selectDay(d.date,false));grid.append(b)
    }
  }
  function renderPanel(){
    const d=getDay(); if(!d)return;
    const s=stateFor(d.date);
    $("selected-date").textContent=labelDate(d.date,true);
    $("selected-title").textContent=state.lang==="fa"?d.fa:d.en;
    $("selected-lead").textContent=state.lang==="fa"?d.leadFa:d.lead;
    $("selected-badge").textContent=tr(s);
    $("selected-badge").dataset.state=s;
    $("locked-panel").hidden=s!=="locked";$("workspace").hidden=s==="locked";
    if(s==="locked"){$("locked-countdown").textContent=duration(midnight(d.date)-Date.now());return}
    $("archive-note").hidden=s!=="archive";$("archive-note").textContent=tr("archiveNote");
    renderPosts();
  }
  function loadData(date){
    if(window.REMEMBRANCE_DATA?.[date])return Promise.resolve(window.REMEMBRANCE_DATA[date]);
    if(loaders.has(date))return loaders.get(date);
    const promise=new Promise((resolve,reject)=>{
      const script=document.createElement("script"); script.src="assets/data/"+date+".js";script.async=true;
      script.onload=()=>{
        const data=window.REMEMBRANCE_DATA?.[date];
        if(data&&data.date===date&&Array.isArray(data.normal)&&Array.isArray(data.premium))resolve(data);
        else{loaders.delete(date);reject(new Error("Invalid daily data"))}
      };
      script.onerror=()=>{script.remove();loaders.delete(date);reject(new Error("Could not read daily data"))};
      document.head.append(script)
    });
    loaders.set(date,promise);return promise
  }
  async function selectDay(date,follow){
    if(!days.some(d=>d.date===date))return;
    const same=date===state.selected;
    if(same&&!state.loadError&&!state.loading&&state.data){renderDays();renderPanel();return}
    state.followingToday=!!follow||date===currentChoice(state.today);
    state.selected=date;state.data=null;state.page=0;state.randomIndex=-1;state.lastRandom=-1;state.randomValue="";
    state.loadError=false;state.loading=date<=state.today;
    const request=++state.requestId;
    renderDays();renderPanel();
    if(date>state.today)return; // UI never requests locked content.
    try{const data=await loadData(date);if(request!==state.requestId)return;state.data=data;}
    catch(err){if(request!==state.requestId)return;console.warn(err);state.loadError=true;}
    finally{if(request===state.requestId){state.loading=false;renderPanel();}}
  }
  function updateClock(){
    const now=new Date(),today=tehranDate(now),changed=today!==state.today;
    if(changed){
      const old=state.today;state.today=today;
      const oldSelected=state.selected;
      if(!oldSelected||state.followingToday)selectDay(currentChoice(today),true);
      else if(oldSelected<=today && oldSelected>old)selectDay(oldSelected,false);
      else { renderDays();renderPanel(); }
    }
    $("tehran-date").textContent=labelDate(today,true);
    const next=days.find(d=>d.date>today);
    $("countdown-label").textContent=next?(today<days[0].date?tr("before"):tr("next")):tr("complete");
    $("site-countdown").textContent=next?duration(midnight(next.date)-now.getTime()):tr("allOpen");
    if(state.selected&&state.selected>today)$("locked-countdown").textContent=duration(midnight(state.selected)-now.getTime())
  }
  function setMode(mode){
    if(!["normal","premium"].includes(mode)||state.mode===mode)return;
    state.mode=mode;state.page=0;state.randomIndex=-1;state.lastRandom=-1;state.randomValue="";
    renderPosts()
  }
  function draftLink(text){return "https://x.com/intent/post?text="+encodeURIComponent(text)}
  function renderPosts(){
    const list=$("post-list"),text=getTexts(),total=Math.ceil(text.length/PAGE_SIZE);
    $("mode-normal").setAttribute("aria-pressed",String(state.mode==="normal"));$("mode-premium").setAttribute("aria-pressed",String(state.mode==="premium"));
    $("mode-desc").textContent=tr(state.mode==="normal"?"normalDesc":"premiumDesc");
    $("random-btn").disabled=state.loading||state.loadError||!text.length;
    const status=$("load-state");status.hidden=!state.loading&&!state.loadError&&!!text.length;
    status.textContent=state.loading?tr("loading"):state.loadError?tr("loadError"):text.length?"":tr("noText");
    $("pagination").hidden=!text.length;
    list.replaceChildren();
    if(!text.length)return;
    state.page=Math.max(0,Math.min(total-1,state.page));
    const start=state.page*PAGE_SIZE;
    text.slice(start,start+PAGE_SIZE).forEach((value,i)=>{
      const index=start+i,card=element("article","post-card"+(index===state.randomIndex?" random-selected":""));
      card.dataset.index=String(index);
      const p=element("p","post-text",value);p.lang="en";p.dir="ltr";
      const actions=element("div","card-actions");
      const copy=element("button","small-action",tr("copy"));copy.type="button";copy.addEventListener("click",()=>copyText(value));
      const link=element("a","small-action open-x",tr("openX"));link.href=draftLink(value);link.target="_blank";link.rel="noopener noreferrer";
      actions.append(copy,link);card.append(p,actions);list.append(card)
    });
    const select=$("page-select");select.replaceChildren();
    for(let i=0;i<total;i++){const o=element("option","",num(i+1)+" / "+num(total));o.value=String(i);select.append(o)}
    select.value=String(state.page);
    $("prev-page").disabled=state.page===0;$("next-page").disabled=state.page===total-1;
  }
  function changePage(n){
    const total=Math.ceil(getTexts().length/PAGE_SIZE);
    if(n<0||n>=total)return;state.page=n;renderPosts()
  }
  function chooseRandom(){
    const items=getTexts();if(!items.length)return;
    let idx=0;
    if(window.crypto?.getRandomValues){const a=new Uint32Array(1);window.crypto.getRandomValues(a);idx=a[0]%items.length;}
    else idx=Math.floor(Math.random()*items.length);
    if(items.length>1&&idx===state.lastRandom)idx=(idx+1)%items.length;
    state.lastRandom=idx;state.randomIndex=idx;state.randomValue=items[idx];state.page=Math.floor(idx/PAGE_SIZE);
    const scrollX=window.scrollX,scrollY=window.scrollY;
    renderPosts();updateRandomDialog();
    const dialog=$("random-dialog");
    if(!dialog.open){dialog.showModal();$("random-again").focus({preventScroll:true})}
    // No jump to the page top or to a card. The selected text is displayed in a gold-edged dialog.
    window.scrollTo({left:scrollX,top:scrollY,behavior:"instant"});
  }
  function updateRandomDialog(){
    $("random-context").textContent=labelDate(state.selected,true)+" · "+(state.mode==="premium"?"Premium":"Normal");
    $("random-text").textContent=state.randomValue;$("random-x").href=draftLink(state.randomValue);
  }
  function showToast(msg){
    const el=$("toast");const dialog=$("random-dialog");(dialog.open?dialog:document.body).append(el);el.textContent=msg;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{el.hidden=true},2500)
  }
  async function copyText(value){
    if(!value)return;
    try{
      if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(value);
      else throw new Error("Clipboard not directly accessible");
    }catch(_){
      const focused=document.activeElement,ta=document.createElement("textarea");
      ta.value=value;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;left:0;top:0;opacity:0;width:1px;height:1px";
      const dlg=$("random-dialog");(dlg.open?dlg:document.body).append(ta);ta.select();
      let ok=false;try{ok=document.execCommand("copy")}catch(e){}ta.remove();focused?.focus({preventScroll:true});
      if(!ok){showToast(tr("copyFail"));return;}
    }
    showToast(tr("copied"))
  }
  function matchingPosters(){
    const group=Number($("poster-group").value), q=$("poster-search").value.trim().toLowerCase();
    return posterInfo.map((_,i)=>i).filter(i=>(!group||Math.floor(i/10)+1===group)&&(!q||posterInfo[i].join(" ").toLowerCase().includes(q)));
  }
  function renderPosters(){
    $("poster-search").placeholder=state.lang==="fa"?"جستجوی عنوان یا شماره":"Search title or number";
    const matches=matchingPosters();
    $("poster-count").textContent=matches.length+" / 100";
    $("poster-random").disabled=!matches.length;
    const grid=$("poster-grid");grid.replaceChildren();
    for(const i of matches){
      const [name,en,fa]=posterInfo[i],title=state.lang==="fa"?fa:en,src="assets/posters/"+name;
      const card=element("figure","poster-card"),button=element("button","poster-open");
      button.type="button";button.setAttribute("aria-label",tr("openPoster")+": "+title);button.addEventListener("click",()=>openPoster(i,true));
      const img=document.createElement("img");img.src="assets/thumbnails/"+name.replace(/\.png$/, ".webp");img.alt=tr("posterAlt")+": "+title;img.loading="lazy";img.width=1122;img.height=1402;
      button.append(img);
      const cap=element("figcaption","",String(i+1).padStart(2,"0")+" · "+title);
      const a=element("a","poster-download-small",tr("download")+" ↓");a.href=src;a.download=name;
      card.append(button,cap,a);grid.append(card)
    }
  }
  function openPoster(index,show){
    state.posterIndex=index;const [name,en,fa]=posterInfo[index],title=state.lang==="fa"?fa:en,src="assets/posters/"+name;
    $("poster-preview-title").textContent=(index+1)+" / 100 · "+title;$("poster-preview").src=src;$("poster-preview").alt=tr("posterAlt")+": "+title;
    $("poster-download").href=src;$("poster-download").download=name;
    if(show&&!$("poster-dialog").open)$("poster-dialog").showModal()
  }
  $("poster-group").addEventListener("change",renderPosters);
  $("poster-search").addEventListener("input",renderPosters);
  $("poster-random").addEventListener("click",()=>{const m=matchingPosters();if(m.length)openPoster(m[Math.floor(Math.random()*m.length)],true)});
  function movePoster(delta){const m=matchingPosters();if(!m.length)return;const i=m.indexOf(state.posterIndex);openPoster(m[(i+delta+m.length)%m.length],false)}
  $("poster-prev").addEventListener("click",()=>movePoster(-1));
  $("poster-next").addEventListener("click",()=>movePoster(1));
  $("poster-dialog").addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();movePoster(e.key==="ArrowLeft"?-1:1)}});
  $("lang-en").addEventListener("click",()=>applyLanguage("en"));$("lang-fa").addEventListener("click",()=>applyLanguage("fa"));
  $("mode-normal").addEventListener("click",()=>setMode("normal"));$("mode-premium").addEventListener("click",()=>setMode("premium"));
  $("prev-page").addEventListener("click",()=>changePage(state.page-1));$("next-page").addEventListener("click",()=>changePage(state.page+1));$("page-select").addEventListener("change",e=>changePage(Number(e.target.value)));
  $("random-btn").addEventListener("click",chooseRandom);$("random-again").addEventListener("click",chooseRandom);$("random-copy").addEventListener("click",()=>copyText(state.randomValue));
  $("random-close").addEventListener("click",()=>$("random-dialog").close());$("poster-close").addEventListener("click",()=>$("poster-dialog").close());
  for(const id of ["random-dialog","poster-dialog"]){const dlg=$(id);dlg.addEventListener("click",e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});}
  $("poster-dialog").addEventListener("close",()=>{state.posterIndex=-1});
  let stored="en";try{stored=localStorage.getItem("remembrance-language")||"en"}catch(_){}
  state.today=tehranDate(new Date());
  state.selected=currentChoice(state.today);
  // The initial state is rendered before loading the matching date's local file.
  applyLanguage(stored);
  selectDay(state.selected,true);
  setInterval(updateClock,1000);
})();

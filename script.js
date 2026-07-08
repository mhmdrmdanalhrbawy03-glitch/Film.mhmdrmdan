const scenes = [

{
title:"المشهد الأول",
text:"كل حلم عظيم يبدأ بخطوة... واليوم هو أول خطوة نحو مستقبلك."
},

{
title:"المشهد الثاني",
text:"قد تتعب... قد تشعر بالإحباط... لكن تذكر أن كل دقيقة مذاكرة تقربك من النجاح."
},

{
title:"المشهد الثالث",
text:"لا تقارن نفسك بأحد... قارن نفسك بمن كنت عليه بالأمس."
},

{
title:"المشهد الرابع",
text:"طلاب تانية بكالوريا... أنتم تصنعون مستقبلكم الآن، فلا تضيعوا الفرصة."
},

{
title:"المشهد الخامس",
text:"كل كتاب تفتحه... وكل سؤال تحله... هو استثمار في حياتك."
},

{
title:"المشهد السادس",
text:"إذا سقطت مرة... فانهض مرتين، فالناجحون لا يعرفون الاستسلام."
},

{
title:"المشهد السابع",
text:"اجعل هدفك واضحًا... واجعل تعبك اليوم سببًا لفرحتك غدًا."
},

{
title:"المشهد الثامن",
text:"لا تؤجل مذاكرتك... فالوقت الذي يضيع لن يعود مرة أخرى."
},

{
title:"المشهد التاسع",
text:"ثق بنفسك... فأنت قادر على تحقيق أعلى الدرجات بإذن الله."
},

{
title:"المشهد العاشر",
text:"ابدأ الآن... واجعل النجاح عنوان رحلتك."
}

];

let current = 0;

const intro = document.getElementById("intro");
const movie = document.getElementById("movie");
const ending = document.getElementById("ending");

const sceneTitle = document.getElementById("sceneTitle");
const sceneText = document.getElementById("sceneText");

document.getElementById("startMovie").onclick = function(){

intro.style.display="none";

movie.style.display="flex";

showScene();

};

function showScene(){

sceneTitle.innerHTML=scenes[current].title;

sceneText.innerHTML=scenes[current].text;

}

document.getElementById("nextScene").onclick=function(){

current++;

if(current<scenes.length){

showScene();

}else{

movie.style.display="none";

ending.style.display="flex";

}

};

const loves=[
 {i:"🧁",n:"Bakery",t:"Tell people about your baking: favorite recipes, what you’ve made, dream bakery ideas.",ph:3},
 {i:"🏀",n:"Sports",t:"What sports do you play or follow? Teams, seasons, favorite memories.",ph:3},
 {i:"📸",n:"Me",t:"A few photos of yourself and your favorite moments.",ph:6},
 {i:"👨‍👩‍👧",n:"Family",t:"The people who matter most to you. Add photos and a short note.",ph:4}
];
const tiles=document.getElementById("tiles"),panel=document.getElementById("panel");
function show(k,btn){
  document.querySelectorAll(".tile").forEach(x=>x.classList.remove("on"));
  btn.classList.add("on");
  const d=loves[k];
  panel.innerHTML="<h3>"+d.i+" "+d.n+"</h3><p>"+d.t+"</p><div class='photos'>"+
    Array.from({length:d.ph},(_,j)=>"<div>photo "+(j+1)+"</div>").join("")+"</div>";
}
loves.forEach((d,k)=>{
  const b=document.createElement("button");
  b.className="tile";b.innerHTML="<span>"+d.i+"</span>"+d.n;
  b.onclick=()=>show(k,b);tiles.appendChild(b);
});
const add=document.createElement("button");
add.className="tile add";add.innerHTML="<span>＋</span>Add yours";
add.onclick=()=>{panel.innerHTML="<h3>＋ Add something new</h3><p>Tell me what to add (travel, music, art, gaming…) and I’ll make a new icon for it.</p>";};
tiles.appendChild(add);
show(0,tiles.children[0]);

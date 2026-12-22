const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const data=[
['Customer churn & retention','Python · SQL · Power BI','Customers on monthly contracts had a 42.71% churn rate, compared with 2.85% for customers on two-year contracts.','Customer-Churn-Retention-Intelligence','#366c99','Which customers should a retention team contact first?','I cleaned 7,032 telecom records and compared logistic regression and random forest on a held-out test set. Logistic regression reached 80.53% accuracy. Random forest identified 79.95% of actual churners, a useful measure when missing a customer is costly.','The contract gap suggests testing targeted outreach for month-to-month customers. The analysis alone cannot show that longer contracts prevent churn.',[0,4],['Overview','Risk segments']],
['Blinkit sales analytics','SQL · Power BI · DAX','Fruits and vegetables led sales across 10 outlets, followed closely by snack foods.','Blinkit-Sales-Analytics','#247658','Which products and outlets contributed the most sales?','I standardised product categories and used PostgreSQL window functions to rank outlets. I checked the Power BI totals against SQL across 8,523 records and 1,559 distinct products.','OUT035 ranked first in total sales. I would compare its product mix with similar stores before recommending inventory changes. The dataset records store opening years, so I avoided treating them as sales dates.',[1,5],['Sales overview','Outlet rankings']],
['Supply chain analytics','Python · SQL · Power BI','Of 28,569 shipments in a simulated supply chain, 14,274 arrived late.','Supply-Chain-Analytics','#546197','How often did deliveries miss the promised date?','I generated 30,000 simulated orders in Python, checked dates and quantities, then calculated fulfilment and delivery metrics in PostgreSQL across eight warehouses.','The order fulfilment rate was 95.23%, yet 49.96% of shipments were late. Tracking both metrics helps distinguish orders that ship from orders that arrive on time.',[2]],
['Sales performance','Power BI · DAX · Power Query','An interactive Superstore report compares sales and profit across 5,009 orders.','Sales-Performance-Dashboard','#846445','How do regional and product sales compare?','I prepared the Superstore data in Power Query and used DAX to calculate sales, profit, order counts and quantities. The report includes filters for year, region, segment and category.','Total profit was 286,400 on 2.30 million in sales. The regional and category views help investigate where sales volume and profitability diverge.',[3]]
];
const dialog=$('dialog'),box=$('#case');
function project(i){
 const [name,tools,summary,repo,tint,q,method,finding,images,labels]=data[i];
 $('#project-title').textContent=name;
 box.innerHTML='<div class="tags">'+tools+'</div><b>'+q+'</b><p>'+method+'</p><p>'+finding+'</p>'+(labels?'<div class="filters">'+labels.map((t,j)=>'<button aria-pressed="'+(!j)+'">'+t+'</button>').join('')+'</div>':'')+'<a id="full" target="_blank" rel="noopener"><img></a><div class="buttons"><a class="btn primary" href="https://github.com/aniket099868/'+repo+'" target="_blank" rel="noopener"><svg><use href="#gh"/></svg>View repository</a><a class="btn" id="openimg" target="_blank" rel="noopener">Full size</a></div>';
 const change=j=>{$('#full').href=$('#openimg').href=$('#full img').src=images[j]+'.png';$('#full img').alt=name+' — '+(labels?labels[j]:'dashboard');all('#case button').forEach((b,k)=>b.setAttribute('aria-pressed',j===k))};
 all('#case button').forEach((b,j)=>b.onclick=()=>change(j));change(0);dialog.showModal();dialog.scrollTop=0
}
function openStudy(i){
 history.replaceState(null,'','#study-'+data[i][3].toLowerCase());
 project(i)
}
dialog.onclose=()=>{if(location.hash.startsWith('#study-'))history.replaceState(null,'',location.pathname+location.search+(scrollY>document.getElementById('projects').offsetTop-150?'#projects':'#home'))};
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
data.forEach(([title,tools,summary,repo,color],i)=>{
 let b=document.createElement('button');b.className='card';b.style.setProperty('--tint',color);
 b.innerHTML='<span class="shot"><img loading="lazy" alt="" src="'+i+'.png"></span><span class="caption"><span class="tags">'+tools+'</span><span class="cardtitle">'+title+'</span><span class="desc">'+summary+'</span><span class="link">View case study</span></span>';
 b.onclick=()=>openStudy(i);$('#cards').append(b)
});
all('.heading button').forEach(btn=>btn.onclick=()=>{
 all('.heading button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 all('.card').forEach((b,i)=>{b.style.display=btn.innerText==='All'||data[i][1].includes(btn.innerText)?'flex':'none';b.classList.remove('reveal');void b.offsetWidth;b.classList.add('reveal')})
});
const observer=new IntersectionObserver(entries=>{for(let e of entries)if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}},{threshold:.08});
all('.card,.split,article,#contact .wrap').forEach(el=>observer.observe(el));
const menu=$('#menu'),nav=$('#nav');
function closeMenu(){menu.setAttribute('aria-expanded',false);nav.classList.remove('open')}
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
function highlight(){let name='home';for(let s of all('main>section'))if(s.getBoundingClientRect().top<150)name=s.id;all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+name))}
window.addEventListener('scroll',highlight,{passive:true});highlight();
function theme(light){
 document.documentElement.classList.toggle('light',light);$('#theme use').setAttribute('href',light?'#moon':'#sun');$('#theme').setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');window.redraw?.()
}
try{theme(localStorage.getItem('ap-theme')==='light')}catch{}
$('#theme').onclick=()=>{theme(!document.documentElement.classList.contains('light'));try{localStorage.setItem('ap-theme',document.documentElement.classList.contains('light')?'light':'dark')}catch{}}
const groups=[
 [['Monthly',42.71],['One year',11.28],['Two years',2.85]],
 [['0–12 mo',47.68],['13–24 mo',28.71],['25–48 mo',20.89],['49+ mo',9.51]]
];
function chart(n){
 all('.chartnav button').forEach((btn,i)=>btn.setAttribute('aria-pressed',n===i));
 $('#plot').innerHTML=[50,25,0].map(y=>'<div aria-hidden="true" class="rule" style="bottom:'+y*2+'%"><span>'+y+'%</span></div>').join('')+groups[n].map(([label,value],i)=>
 '<div class="column"><div class="bar" style="height:'+value*2+'%;--delay:'+i*55+'ms"><strong>'+value.toFixed(2)+'%</strong></div><span>'+label+'</span></div>').join('');
}
chart(0);
all('.chartnav button').forEach((b,i)=>b.onclick=()=>chart(i));
$('#explore').onclick=()=>openStudy(0);
function routeCase(){
 const i=data.findIndex(d=>location.hash==='#study-'+d[3].toLowerCase());
 if(i>=0)project(i);else if(dialog.open)dialog.close()
}
window.addEventListener('hashchange',routeCase);routeCase()

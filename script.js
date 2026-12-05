const CONFIG={
  phone:'5514981611313',
  promotions:{1:{day:'Segunda-feira',name:'Pastelão nº 1'},2:{day:'Terça-feira',name:'Pastelão nº 2'},4:{day:'Quinta-feira',name:'Cuscuz recheado com costela desfiada e queijo coalho'}},
  products:[
    {name:'Pastelão nº 1',desc:'Carne moída, calabresa, ovo, mussarela, bacon, tomate e azeitona.',image:'assets/pastelao.jpg',alt:'Pastelões servidos em frigideira'},
    {name:'Pastelão nº 2',desc:'Ingredientes [CONFIRMAR].',image:'assets/pastel.jpg',alt:'Pastel cortado'},
    {name:'Cuscuz recheado',desc:'Costela desfiada e queijo coalho.',image:'assets/cuscuz.jpg',alt:'Cuscuz recheado com queijo coalho'},
    {name:'Pastéis',desc:'Tradicionais, camarão, costela e doces. Consulte sabores disponíveis.',image:'assets/pastel.jpg',alt:'Pastel recheado'},
    {name:'Porções e outros',desc:'Batata frita, lasanha e petiscos assados. Consulte opções.',image:null,alt:''}
  ],
  features:[['Variedade de pastéis','Tradicionais, de camarão, costela e doces.'],['Mais para experimentar','Pastelões, cuscuz recheado, batata frita e lasanha.'],['Para ficar à vontade','Atendimento no estabelecimento, delivery, bar, cerveja e vinho.'],['Massa fresca Josias','Também trabalhamos com massa fresca para lasanha.']]
};
const WA=`https://wa.me/${CONFIG.phone}`;
const wa=message=>`${WA}?text=${encodeURIComponent(message)}`;
const today=new Date().getDay();
const special=CONFIG.promotions[today];
const daily=document.querySelector('#daily-promo');
if(daily) daily.textContent=special?`Hoje tem ${special.name.toLowerCase()}!`:'Já escolheu seu sabor?';

const promoList=document.querySelector('#promo-list');
if(promoList) promoList.innerHTML=Object.entries(CONFIG.promotions).map(([day,promo])=>`<article class="promo-card ${Number(day)===today?'is-today':''}"><span class="promo-card__day">${promo.day}${Number(day)===today?' · hoje':''}</span><p class="promo-card__name">${promo.name}</p></article>`).join('');

const productList=document.querySelector('#product-list');
if(productList) productList.innerHTML=CONFIG.products.map(product=>`<article class="product-card"><div class="product-card__image">${product.image?`<img src="${product.image}" alt="${product.alt}" loading="lazy" width="1536" height="1024">`:'<div class="product-card__pending">Foto do produto [PENDENTE]</div>'}</div><div class="product-card__body"><h3>${product.name}</h3><p>${product.desc}</p><a class="button button--red" href="${wa(`Olá! Gostaria de saber mais sobre ${product.name}.`)}" target="_blank" rel="noreferrer">Consultar pelo WhatsApp ↗</a></div></article>`).join('');

const featureList=document.querySelector('#feature-list');
if(featureList) featureList.innerHTML=CONFIG.features.map(([title,description],index)=>`<article class="feature-card"><b>0${index+1}</b><h3>${title}</h3><p>${description}</p></article>`).join('');

const birthdayMessage=['Olá! Gostaria de consultar disponibilidade para uma reserva de aniversário.','Nome do responsável:','Data desejada:','Quantidade de convidados:','Horário pretendido:','Observações:'].join('\n');
const birthdayLink=document.querySelector('#birthday-link');
if(birthdayLink) birthdayLink.href=wa(birthdayMessage);

const menuToggle=document.querySelector('.menu-toggle');
const mainNav=document.querySelector('#main-nav');
menuToggle?.addEventListener('click',()=>{const open=mainNav.classList.toggle('is-open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.querySelector('.sr-only').textContent=open?'Fechar menu':'Abrir menu';});
mainNav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{mainNav.classList.remove('is-open');menuToggle?.setAttribute('aria-expanded','false');if(menuToggle) menuToggle.querySelector('.sr-only').textContent='Abrir menu';}));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&mainNav.classList.contains('is-open')){mainNav.classList.remove('is-open');menuToggle.setAttribute('aria-expanded','false');menuToggle.querySelector('.sr-only').textContent='Abrir menu';menuToggle.focus();}});

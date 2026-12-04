const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const NAV=['Venda na loja','Chega em 15 min','Ofertas do Dia','Mais Vendidos','Games','Livros','Música','Casa','Eletrônicos','Brinquedos e Jogos'];
const nome=(localStorage.getItem('alisson_tde2_user')||'').replace(/[<>&"']/g,''),qtd=+localStorage.getItem('alisson_tde2_cart')||0;
const toast=m=>{let t=$('.toast')||document.body.appendChild(Object.assign(document.createElement('div'),{className:'toast'}));t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2200)};
function layout(){
 const root=document.body.dataset.root||'';
 $('#hd')&&($('#hd').innerHTML=`<div class="top"><a class="logo" href="${root}index.html">loja<small>demo</small></a>
 <div class="cep">Projeto demonstrativo<b>Entrega simulada</b></div>
 <form class="search" id="busca"><select aria-label="Categoria"><option>Todos</option></select><input placeholder="Pesquisar produtos" aria-label="Pesquisar"><button aria-label="Buscar">&#128269;</button></form>
 <a class="lnk" href="${root}login.html">Olá, ${nome||'acesse a demonstração'}<b>Contas e Listas</b></a><a class="lnk">Devoluções<b>e Pedidos</b></a>
 <a class="cart" href="${root}produto.html"><i id="qtd">${qtd}</i>Carrinho</a></div>
 <nav class="nav"><button id="abre">&#9776; Todos</button>${NAV.map(n=>`<a href="#">${n}</a>`).join('')}<a class="r" href="#">Jovem Sherlock – Assista Agora</a></nav>
 <div class="ov" id="ov"></div><button class="x" id="fecha" aria-label="Fechar">&times;</button>
 <aside class="dr" id="dr"><h3>Olá, ${nome||'acesse a demonstração'}</h3><h4>Destaques</h4>${['Mais Vendidos','Ofertas do Dia','Chega em 15 min','Venda na loja'].map(n=>`<a href="#">${n}</a>`).join('')}<h4>Compre por departamento</h4>${NAV.slice(4).map(n=>`<a href="#">${n}</a>`).join('')}<h4>Ajuda e configurações</h4><a href="${root}login.html">Sua conta</a><a href="${root}login.html">Acesso demonstrativo</a></aside>`);
 $('#ft')&&($('#ft').innerHTML=`<div class="top2" onclick="scrollTo({top:0,behavior:'smooth'})">Voltar ao início</div><div class="ft"><div class="cols">
 ${[['Conheça-nos','Carreiras','Blog','Sobre a loja'],['Ganhe dinheiro conosco','Venda na loja','Seja afiliado','Anuncie seus produtos'],['Formas de pagamento','Cartão demonstrativo','Pix','Boleto'],['Deixe-nos ajudar você','Sua conta','Devoluções','Ajuda']].map(c=>`<div><h5>${c[0]}</h5><ul>${c.slice(1).map(i=>`<li>${i}</li>`).join('')}</ul></div>`).join('')}</div></div>
 <div class="ft2"><strong>Alisson Oliveira · Projeto acadêmico TDE2</strong><p>Implementação de estudo de interface do curso Figma Turbo. Sem vínculo com a Amazon ou com as marcas dos produtos ilustrados. Não há vendas, pagamentos, entrega ou cadastro real.</p></div>`);
 const m=on=>['#ov','#dr','#fecha'].forEach(s=>$(s)&&$(s).classList.toggle('on',on));
 $('#abre')&&($('#abre').onclick=()=>m(true));$('#ov')&&($('#ov').onclick=$('#fecha').onclick=()=>m(false));
 document.onkeydown=e=>e.key==='Escape'&&m(false);
 $('#busca')&&($('#busca').onsubmit=e=>{e.preventDefault();toast('Busca: '+($('input',e.target).value||'(vazia)'))});
}
const img=n=>`img/${n}.webp`,brl=n=>n.toLocaleString('pt-BR',{minimumFractionDigits:2});
function home(){
 const rec=[['Ovo de Páscoa Lacta Triplo Oreo',12.55],['Faqueiro Inox 24 peças',17.38],['Açucareiro de Vidro com Tampa',29.9],['Jogo de Chá Porcelana 12 peças',89.9],['Controle sem fio DualSense',349.9],['Ar-condicionado Split Inverter',1899],['Papel Toalha Scala Plus 200 folhas',14.9]];
 $('#cp').innerHTML=['Tudo em Páscoa','Todas as Ofertas','Ovos de Chocolate','Seus personagens favoritos','Kits Presenteáveis','Livros','Almoço de Páscoa'].map((t,i)=>`<a class="cp" href="#"><img src="${img('cp'+(i+1))}" alt="${t}" loading="lazy"></a>`).join('');
 $('#rec').innerHTML=rec.map((r,i)=>`<a class="it" href="produto.html"><img src="${img('rec'+(i+1))}" alt="" loading="lazy"><div class="t">${r[0]}</div><div class="st">★★★★★ <span style="color:#4b4b4b">4,6 · 7.786</span></div><div class="pp">R$ ${brl(r[1])}</div><small>Entrega GRÁTIS: sex., 20 de mar. no seu primeiro pedido</small></a>`).join('');
 const c1=['Todas as novidades','Beleza','Casa','Cozinha','Moda','Eletrodomésticos','Eletrônicos'],c2=['Moda','Parques','Games','Ciclismo','Esporte','Pet','TV'];
 $('#mais').innerHTML=c1.map((t,i)=>`<a class="cat" href="#"><img src="${img('nov'+(i+1))}" alt="" loading="lazy"><span>${t}</span></a>`).join('');
 $('#nov').innerHTML=c2.map((t,i)=>`<a class="cat" href="#"><img src="${img('nov'+(i+8))}" alt="" loading="lazy"><span>${t}</span></a>`).join('');
 $$('.row').forEach(r=>r.addEventListener('wheel',e=>{if(e.shiftKey){e.preventDefault();r.scrollLeft+=e.deltaY}},{passive:false}));
 $$('[data-sc]').forEach(b=>b.onclick=()=>$('#'+b.dataset.sc).scrollBy({left:+b.dataset.d*600}));
}
function produto(){
 const th=$$('.th img'),main=$('#foto');
 th.forEach(t=>t.onclick=()=>{main.src=t.src;th.forEach(x=>x.classList.toggle('on',x===t))});
 $$('.opt button').forEach(b=>b.onclick=()=>{$$('.opt button').forEach(x=>x.classList.toggle('on',x===b))});
 $('#add').onclick=()=>{const n=(+localStorage.getItem('alisson_tde2_cart')||0)+ +$('#q').value;localStorage.setItem('alisson_tde2_cart',n);$('#qtd').textContent=n;toast('Adicionado ao carrinho')};
 $('#buy').onclick=()=>toast('Simulação concluída. Nenhum pagamento foi realizado.');
 $('#lista').onclick=()=>toast('Adicionado à sua lista');
}
function login(){
 const f=$('#lf'),i=$('#id'),e=$('#err');
 f.onsubmit=ev=>{ev.preventDefault();const v=i.value.trim().replace(/[<>&"']/g,''),ok=v.length>=2&&v.length<=40;
  e.classList.toggle('on',!ok);if(!ok){i.focus();return}
  localStorage.setItem('alisson_tde2_user',v);location.href='index.html'};
}
layout();({home,produto,login})[document.body.dataset.page]?.();

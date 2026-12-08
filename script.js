const menu=document.getElementById('menu'),nav=document.getElementById('nav');
const set=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>set(!nav.classList.contains('open'));
nav.onclick=()=>set(false);
document.getElementById('f').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);
const body=`Name: ${d.get('name')}\nCompany: ${d.get('company')}\nPhone: ${d.get('phone')}\n\nRoles needed:\n${d.get('roles')}`;
location.href=`mailto:operations@chemso.co.in?subject=${encodeURIComponent('Hiring requirement: '+d.get('company'))}&body=${encodeURIComponent(body)}`};

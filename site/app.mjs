import {add,decode} from './model.mjs';
const find=s=>document.querySelector(s);
const input=find('#entry'),list=find('ul'),warning=find('[role=alert]'),empty=find('#empty');
const key='offline-cards';
let cards=[];
try{cards=decode(localStorage.getItem(key)??'[]')}
catch{warning.textContent='Не удалось прочитать сохранённые карточки.'}
function save(){
 try{localStorage.setItem(key,JSON.stringify(cards));warning.textContent=''}
 catch{warning.textContent='Изменения не сохранены. До закрытия страницы карточки доступны здесь.'}
}
function render(){
 list.replaceChildren();
 empty.hidden=cards.length>0;
 cards.forEach((card,i)=>{
  const row=document.createElement('li'),label=document.createElement('label');
  const box=document.createElement('input'),remove=document.createElement('button');
  box.type='checkbox';box.checked=card.done;
  box.onchange=()=>{card.done=box.checked;save()};
  label.append(box,' ',card.text);remove.textContent='Удалить';
  remove.onclick=()=>{
   cards.splice(i,1);save();render();
   (list.children[Math.min(i,cards.length-1)]?.querySelector('button')??input).focus();
  };
  row.append(label,remove);list.append(row);
 });
}
find('form').onsubmit=e=>{
 e.preventDefault();
 if(add(cards,input.value)){save();render();input.value=''}
 input.focus();
};
render();

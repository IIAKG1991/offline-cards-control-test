export function add(cards,raw){
 const text=raw.trim();
 if(!text)return false;
 cards.push({text,done:false});
 return true;
}
export function decode(raw){
 const cards=JSON.parse(raw);
 if(!Array.isArray(cards)||!cards.every(c=>c && typeof c.text==='string' && c.text.trim() && typeof c.done==='boolean'))throw Error('Invalid cards');
 return cards;
}

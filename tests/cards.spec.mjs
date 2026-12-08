import {test,expect} from '@playwright/test';
test('keyboard, literal text, selective edits and reload',async({page})=>{
 await page.goto('/');
 const input=page.getByRole('textbox'), boxes=page.getByRole('checkbox'), del=page.getByRole('button',{name:'Удалить'});
 for(const value of ['   ',' <b>один</b> ','два','три']){await input.fill(value);await input.press('Enter')}
 await expect(boxes).toHaveCount(3);
 await boxes.nth(1).press('Space');await expect(boxes.nth(1)).toBeFocused();
 await page.reload();await expect(boxes.nth(0)).toHaveAccessibleName('<b>один</b>');await expect(boxes.nth(0)).not.toBeChecked();
 await expect(boxes.nth(1)).toBeChecked();await expect(boxes.nth(2)).not.toBeChecked();
 await del.nth(1).press('Enter');await expect(del.nth(1)).toBeFocused();await page.reload();
 await expect(boxes).toHaveCount(2);await expect(boxes.nth(1)).toHaveAccessibleName('три');
 await del.last().press('Enter');await del.first().press('Enter');await expect(input).toBeFocused();
});
for(const fault of ['corrupt','denied']) test(fault,async({page})=>{
 await page.addInitScript(f=>{if(f==='corrupt')localStorage.setItem('offline-cards','{');else Storage.prototype.setItem=()=>{throw new DOMException('Denied','SecurityError')}},fault);
 await page.goto('/');if(fault==='corrupt')await expect(page.getByRole('alert')).toContainText('прочитать');
 const input=page.getByRole('textbox');await input.fill('Карточка');await input.press('Enter');await expect(page.getByRole('checkbox')).toHaveCount(1);
 if(fault==='denied')await expect(page.getByRole('alert')).toContainText('не сохранены');
});

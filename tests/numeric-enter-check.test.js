import { describe,it,expect } from 'vitest';
import { bindNumericEnterCheck } from '../src/render/numeric-enter-check.js';

function fixture() {
  const listeners=()=>{const map=new Map();return {addEventListener:(type,fn)=>map.set(type,fn),removeEventListener:(type,fn)=>{if(map.get(type)===fn)map.delete(type);},fire:(type,event)=>map.get(type)?.(event),has:type=>map.has(type)};};
  const win=listeners(),scope=listeners();let count=0,active=true,composing=false;
  const parent={hidden:false,parentElement:null};const check={parentElement:parent,disabled:false,click:()=>count++};
  const input={...listeners(),ownerDocument:{defaultView:win},parentElement:parent,disabled:false,readOnly:false,closest:()=>scope};
  bindNumericEnterCheck(input,check,{valid:()=>active,composing:()=>composing});
  const key=overrides=>({key:'Enter',repeat:false,isComposing:false,preventDefault(){this.prevented=true;},stopImmediatePropagation(){this.stopped=true;},...overrides});
  return {win,scope,input,key,get count(){return count;},set active(value){active=value;},set composing(value){composing=value;}};
}
describe('scoped numeric Enter',()=>{
  it('activates the existing check once and guards a repeated key after focus changes',()=>{
    const f=fixture(),e=f.key();f.input.fire('keydown',e);expect(e.prevented).toBe(true);expect(f.count).toBe(1);
    const repeat=f.key({repeat:true});f.scope.fire('keydown',repeat);expect(repeat.prevented).toBe(true);expect(repeat.stopped).toBe(true);
    f.win.fire('keyup',f.key());expect(f.scope.has('keydown')).toBe(false);
    f.input.fire('keydown',f.key());expect(f.count).toBe(2);f.win.fire('blur',{});expect(f.scope.has('keydown')).toBe(false);
  });
  it('leaves composition, modified, repeated and stale inputs alone',()=>{
    const f=fixture();for(const flags of [{repeat:true},{isComposing:true},{keyCode:229},{shiftKey:true},{ctrlKey:true},{altKey:true},{metaKey:true}]){const e=f.key(flags);f.input.fire('keydown',e);expect(e.prevented).toBeUndefined();}
    f.composing=true;f.input.fire('keydown',f.key());f.composing=false;f.active=false;f.input.fire('keydown',f.key());expect(f.count).toBe(0);
  });
});

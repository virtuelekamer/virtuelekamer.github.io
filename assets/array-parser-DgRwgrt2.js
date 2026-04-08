const f=new WeakMap;function e(r){let t=f.get(r);if(t)return t;if(r?.default&&(r=r.default),Array.isArray(r))return r;t=[];for(let n=0;n<r.length;n++)t.push(r[n]);return f.set(r,t),t}export{e as t};

import * as C from './content.mjs';
const ext='target="_blank" rel="noopener"';
export const partials=img=>({
 mail:C.mail,li:C.li,gh:C.gh,
 mailto:`mailto:${C.mail}?subject=${encodeURIComponent('A testing project')}`,
 offers:`<ul class="offers">${C.offers.map(o=>`<li><h3>${o[0]}</h3><p>${o[1]}</p></li>`).join('')}</ul>`,
 tools:C.tools.map(t=>`<article class="tool" id="${t.id}"><div class="shot"><img src="${img(t.img)}" alt="${t.alt}" loading="lazy"></div><div class="body"><p class="kind">${t.kind}</p><h3>${t.name}</h3><p class="one">${t.one}</p><p>${t.problem}</p><ul>${t.pts.map(p=>`<li>${p}</li>`).join('')}</ul><p class="links"><a class="btn" href="${t.cta[1]}" ${ext}>${t.cta[0]}</a><a class="btn alt" href="${t.repo}" ${ext}>GitHub</a></p>${t.note?`<p class="note">${t.note}</p>`:''}</div></article>`).join(''),
 jobs:`<ol class="jobs">${C.jobs.map(j=>`<li><h3>${j[0]}</h3><p>${j[1]}</p></li>`).join('')}</ol>`,
 career:`<ol class="career">${C.career.map(c=>`<li><span class="yrs">${c[0]}</span><div><h3>${c[1]}</h3><p class="co">${c[2]}</p></div><p>${c[3]}</p></li>`).join('')}</ol>`,
 skills:`<dl class="skills">${C.skills.map(s=>`<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join('')}</dl>`,
 recs:`<div class="recs">${C.recs.map(r=>`<figure><blockquote>${r[0]}</blockquote><figcaption><b>${r[1]}</b><span>${r[2]}</span></figcaption></figure>`).join('')}</div>`,
});

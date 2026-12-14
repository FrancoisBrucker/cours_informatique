import {escapeHtml} from "./utils.js";

const COULEURS_DETAILS = {bord: "border-indigo-500", fond: "bg-indigo-100", icone: "text-indigo-500"};

export function renderDetails(content, arg, arg2, couleurs = COULEURS_DETAILS) {
      if(typeof arg2 === "undefined")
      {
        arg2 = "";
      } 

      return `

<div class="relative drop-shadow rounded rounded-tl-none rounded-bl-none border-solid border-l-8 ${couleurs.bord} ${couleurs.fond}">
<details ${arg2}>
<summary class="list-none py-0.5">
<svg class="details-closed absolute w-7 h-7 pl-1 pt-0.5 ${couleurs.icone}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
</svg>
<svg class="details-open absolute w-7 h-7 pl-1 pt-0.5 ${couleurs.icone}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
</svg>
<div class="pl-8 font-bold inline-block">
${escapeHtml(arg)}
</div>
<svg class="details-closed inline-block pl-3 w-10 ${couleurs.icone}" xmlns="http://www.w3.org/2000/svg"  fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
  <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
</svg>
</summary>
<div class="mx-8 pb-2">
${escapeHtml(content)}
</div>

</details>     
</div>
`        
}

export default async function(eleventyConfig) {

    eleventyConfig.addPairedShortcode('details', (content, arg, arg2) => renderDetails(content, arg, arg2));
};


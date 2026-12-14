import {renderDetails} from "./details.js";

// gris du thème Prism Catppuccin Latte utilisé pour les blocs de code
const COULEURS_CODE = {bord: "bloc-code border-[#7c7f93]", fond: "bg-[#dce0e8]", icone: "text-[#4c4f69]"};

// Bloc de code dépliable, rendu comme un details :
//   {% code %}                   -> intitulé « code »
//   {% code "python" %}          -> intitulé « code python »
//   {% code "python", "open" %}  -> idem, ouvert par défaut
export default async function(eleventyConfig) {

    eleventyConfig.addPairedShortcode('code', (content, label, open) => {
      const titre = "code" + (label ? ` ${label}` : "");
      return renderDetails(content, titre, open, COULEURS_CODE);
    });
};

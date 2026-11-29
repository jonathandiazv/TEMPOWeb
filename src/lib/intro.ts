export const INTRO_KEY = "tempo-intro-vue";

/* Exécuté dans <head> avant l'affichage : masque l'intro si elle a déjà été vue
   pendant la session, ou si le visiteur préfère réduire les animations (pas de flash). */
export const introSkipScript = `try{if(sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-skip")}catch(e){}`;

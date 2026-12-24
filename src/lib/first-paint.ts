export const SPLASH_STORAGE_KEY = "valyu.hero.seen.v1";
export const SPLASH_CLASS = "show-splash";
export const OPENING_REPORT_CLASS = "opening-report";

/**
 * Runs before the first paint, because the server HTML is the same for everyone:
 * - first visits show the intro (see .hero-splash in globals.css)
 * - links to a report (?research=<id>) skip the home hero and input
 */
export const FIRST_PAINT_SCRIPT = `(function(){var c=document.documentElement.classList,s=null;try{s=localStorage.getItem("${SPLASH_STORAGE_KEY}")}catch(e){}if(s!=="1")c.add("${SPLASH_CLASS}");if(/[?&]research=[^&]/.test(location.search)&&location.pathname==="/")c.add("${OPENING_REPORT_CLASS}")})()`;

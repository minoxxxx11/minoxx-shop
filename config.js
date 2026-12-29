// Plain script (NOT a module): no import lines, no Firebase SDK.
// It only sets window.MINOX_CFG, which the storefront, admin.html and support.html read.
// The site talks to Firebase through its REST API, so there is nothing to initialise twice.
window.MINOX_CFG={
 // Realtime Database URL (project minox-shop, region europe-west1)
 db:'https://minox-shop-default-rtdb.europe-west1.firebasedatabase.app',
 // Web API key. Public by design: the database rules are what protect the data.
 apiKey:'AIzaSyAWNndbimqNKkf30dgCfELnTRBVOmoZs9c',
 // Where requests for apps you do not sell yet are e-mailed (through formsubmit.co). Change it to any Gmail you want.
 requestEmail:'a2x4i.collab@gmail.com',
 // Your social pages: paste the full links (https://…). An icon appears in the footer of every page
 // only when its link is filled in.
 social:{
  instagram:'https://www.instagram.com/minoxly.store',
  facebook:'https://www.facebook.com/share/1A8hrfUjEh/'
 },
 // The rest of your Firebase web config, kept here for reference (not used by the REST code).
 firebaseConfig:{
  authDomain:'minox-shop.firebaseapp.com',
  projectId:'minox-shop',
  storageBucket:'minox-shop.firebasestorage.app',
  messagingSenderId:'64691984224',
  appId:'1:64691984224:web:7f95df04a9704b96173005',
  measurementId:'G-TP17W9CT4J'
 }
};

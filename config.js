// Plain script (NOT a module): no import lines, no Firebase SDK snippet.
// It only sets window.MINOX_CFG, which the site, admin.html and support.html read.
window.MINOX_CFG={
 // Realtime Database URL: Firebase Console > Build > Realtime Database > Data (shown at the top).
 // This is the default address for project minox-shop. If your Data tab shows a different URL
 // (for example one ending in .europe-west1.firebasedatabase.app), paste that one instead.
 db:'https://minox-shop-default-rtdb.firebaseio.com',
 // Web API key of project minox-shop (public by design; the database rules are what protect your data).
 apiKey:'AIzaSyAWNndbimqNKkf30dgCfELnTRBVOmoZs9c'
};

// Plain script (NOT a module): no import lines, no Firebase SDK snippet.
// It only sets window.MINOX_CFG, which the site, admin.html and support.html read.
window.MINOX_CFG={
 // Realtime Database URL: Firebase Console > Build > Realtime Database > Data (shown at the top).
 // It looks like https://minox-shop-default-rtdb.firebaseio.com
 // or https://minox-shop-default-rtdb.europe-west1.firebasedatabase.app depending on the region you chose.
 db:'',
 // Web API key: Firebase Console > Project settings > General > "Web API Key"
 // (the same value as apiKey in the firebaseConfig snippet, it starts with AIza).
 apiKey:''
};

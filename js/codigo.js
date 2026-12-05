// Empaqueta los datos del saludo en un código ilegible para que el link no revele la sorpresa.
// Ojo: no es cifrado de verdad, solo oculta el texto a simple vista.
const Codigo = (() => {
  const CLAVE = 'feliz-navidad-🎄';

  // XOR con una clave para que no sea un base64 "normal" fácil de decodificar
  function mezclar(bytes) {
    const k = new TextEncoder().encode(CLAVE);
    return bytes.map((b, i) => b ^ k[i % k.length]);
  }

  function aBase64Url(bytes) {
    let bin = '';
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function deBase64Url(texto) {
    const b64 = texto.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
    return Uint8Array.from(bin, (c) => c.charCodeAt(0));
  }

  return {
    // datos: { para, de, msg }  ->  "Xk3f9..."
    codificar(datos) {
      const json = JSON.stringify(datos);
      return aBase64Url(mezclar(new TextEncoder().encode(json)));
    },
    // "Xk3f9..."  ->  { para, de, msg }  (o null si el código está roto)
    decodificar(codigo) {
      try {
        const bytes = mezclar(deBase64Url(codigo));
        return JSON.parse(new TextDecoder().decode(bytes));
      } catch {
        return null;
      }
    },
  };
})();

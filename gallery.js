/*
  =====================================================================
  KING JAMES FITTINGS — PRODUCT GALLERY PHOTOS
  =====================================================================
  HOW TO ADD A PRODUCT PHOTO
  1. Put the photo file (.jpg, .jpeg, .png or .webp) in the matching
     folder inside  images/products/  for example:
        images/products/lighting/led-bulb.jpg
  2. Add one line for it in the matching section below, like this:
        { image: "images/products/lighting/led-bulb.jpg", name: "LED Bulb", note: "15W, warm white" },
     - image : the path to the photo (required)
     - name  : the product name shown under the photo (optional)
     - note  : a short extra detail, e.g. size or brand (optional)
  3. Save the file and redeploy the site.

  Tips: keep the quotes and the comma at the end of each line.
  Lines starting with // are ignored (they are examples).
  Sections with no photos show a "photos coming soon" message.
  =====================================================================
*/
window.KJF_GALLERY = {

  "lighting": [
    // { image: "images/products/lighting/led-bulb.jpg", name: "LED Bulb", note: "15W, warm white" },
  ],

  "switches-sockets": [
    // { image: "images/products/switches-sockets/double-socket.jpg", name: "Double Socket", note: "13A" },
  ],

  "cables-wires": [
    // { image: "images/products/cables-wires/2-5mm-cable.jpg", name: "2.5mm Cable", note: "Per coil" },
  ],

  "electrical-accessories": [
    // { image: "images/products/electrical-accessories/circuit-breaker.jpg", name: "Circuit Breaker" },
  ],

  "power-products": [
    // { image: "images/products/power-products/stabilizer.jpg", name: "Voltage Stabilizer" },
  ],

  "electronics": [
    // { image: "images/products/electronics/extension-box.jpg", name: "Extension Box" },
  ],

  "ladder": [
    // { image: "images/products/ladder/aluminium-ladder.jpg", name: "Aluminium Ladder", note: "6 steps" },
  ]

};

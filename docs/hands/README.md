# Loki’s Hands · 1.0

[Brand guide](Lokis-Hands-Brand-Guide.pdf) · [Logo assets](Lokis-Hands-Logos.zip) · [Product page](https://lokislab.org/hands)

The ZIP contains outlined SVG masters, transparent PNGs, the palette and usage notes. Use the human emblem for identity. Robot imagery belongs in editorial artwork. Physical finishes and minimum sizes need a sample proof.

## Rebuilding the guide on macOS

Use a scratch folder on the external volume with Georgia Bold installed. Copy the guide source and ZIP there. Install pdfkit and sharp locally with npm using Node 22. Use the site’s public/hands.webp as the source photo.

```sh
mkdir -p proof
unzip -o Lokis-Hands-Logos.zip
node -e "const sharp=require('sharp'); for(const f of require('fs').readdirSync('.').filter(s=>s.endsWith('.png')))sharp(f).flatten({background:/reverse|white/.test(f)?'#184B39':'#ECE5D8'}).png().toFile('proof/'+f); sharp('hands.webp').resize(850).jpeg().toFile('hero.jpg')"
node guide.cjs
```

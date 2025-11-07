# Xeokit Viewer (No Autodesk Cloud) – Power BI Custom Visual

This visual lets you display XKT geometry + metadata JSON produced by `ifc2xkt`, fetching them from SharePoint/Proxy/CDN.
No Autodesk cloud is used.

## Quick start (source)

1. Install Node.js LTS and `npm install -g powerbi-visuals-tools`.
2. `npm install`
3. `pbiviz package`
4. Import the generated `.pbiviz` from the `dist/` folder into Power BI Desktop.
5. In the visual's format pane, set:
   - **Model URL (.xkt)**
   - **Metadata URL (.json)**

> CORS: Ensure your hosting (SharePoint/Proxy/CDN) allows GET from `https://app.powerbi.com` and Power BI Desktop (electron).

## Included experimental .pbiviz

We generated an experimental `.pbiviz` in this package for convenience (`xeokit-powerbi-sample.pbiviz`). If import fails, please rebuild locally with `pbiviz` on your machine.

## Notes
- The visual opens an internal `assets/viewer.html` which loads xeokit from CDN and fetches your files (with credentials).
- You can harden CSP, pin xeokit versions, and add features (section planes, selection, search, etc.).

### Author
frenot.manu@gmail.com

#### Usage
1.
Revit >> export ifc

2.
Installer l'outil ifc2xkt (xeokit)

3.
Avec xeokit, convertissez votre IFC

Script PowerShell : -->

$ifc   = "D:\Models\MaMaquette.ifc"
$out   = "D:\Models\xkt\MaMaquette"

ifc2xkt.exe `
  --includeTypes=all `
  --edges=fast `
  --output=$out `
  $ifc


#### Résultat : MaMaquette.xkt + MaMaquette-metadata.json

4. Dans power BI autorisez les CORS sur app.powerbi.bi ou votre tenant

5. Configurez votre passerelle Oauth vers SharePoint sur le modèle de données
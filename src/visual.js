/**
2025-11-07 Visual Revit in Power BI with no Autodesk Clound Usage...

1.
Revit >> export ifc

2.
Installer l'outil ifc2xkt (xeokit)

3.
Avec xeokit, convertissez votre IFC


# chemins
$ifc   = "D:\Models\MaMaquette.ifc"
$out   = "D:\Models\xkt\MaMaquette"

# conversion
ifc2xkt.exe `
  --includeTypes=all `
  --edges=fast `
  --output=$out `
  $ifc
# Résultat : MaMaquette.xkt + MaMaquette-metadata.json

4. Dans power BI autorisez les CORS sur app.powerbi.bi ou votre tenant

5. Configurez votre passerelle Oauth vers SharePoint sur le modèle de données

**/
/* global powerbi */
var Visual = (function () {
  function Visual(options) {
    this.target = options.element;
    while (this.target.firstChild) { this.target.removeChild(this.target.firstChild); }
    var container = document.createElement("div");
    container.className = "visual-container";
    var iframe = document.createElement("iframe");
    iframe.className = "visual-iframe";
    iframe.setAttribute("allow", "fullscreen");
    container.appendChild(iframe);
    this.iframe = iframe;
    this.target.appendChild(container);
  }

  Visual.prototype.update = function (options) {
    var objs = (options && options.dataViews && options.dataViews[0] && options.dataViews[0].metadata && options.dataViews[0].metadata.objects) || {};
    var modelUrl = (objs.modelSettings && objs.modelSettings.modelUrl && objs.modelSettings.modelUrl.s) ? objs.modelSettings.modelUrl.s : "";
    var metadataUrl = (objs.modelSettings && objs.modelSettings.metadataUrl && objs.modelSettings.metadataUrl.s) ? objs.modelSettings.metadataUrl.s : "";
    // Encode URLs into viewer.html
    var page = "assets/viewer.html?model=" + encodeURIComponent(modelUrl) + "&meta=" + encodeURIComponent(metadataUrl);
    if (this.iframe && this.iframe.src !== page) {
      this.iframe.src = page;
    }
  };

  return Visual;
}());

// Required factory for Power BI
var powerbi = window.powerbi;
powerbi.extensibility = powerbi.extensibility || {};
powerbi.extensibility.visuals = powerbi.extensibility.visuals || {};
powerbi.extensibility.visuals["xeokitViewer123456"] = {
  create: function (options) { return new Visual(options); }
};
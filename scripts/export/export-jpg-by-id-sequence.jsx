// Export all layers in the "export" group as JPG files named "<id>_<index>.jpg".

function findLayerSetByName(doc, name) {
  try {
    return doc.layerSets.getByName(name);
  } catch (e) {
    return null;
  }
}

function findArtLayerByName(doc, name) {
  try {
    return doc.artLayers.getByName(name);
  } catch (e) {
    return null;
  }
}

function selectOutputFolder(doc) {
  var defaultFolder = null;
  try {
    defaultFolder = new Folder(doc.path);
  } catch (e) {
    defaultFolder = null;
  }
  if (defaultFolder && defaultFolder.exists) {
    return defaultFolder.selectDlg("Select Destination Folder");
  }
  return Folder.selectDialog("Select Destination Folder");
}

function sanitizeFileName(name, fallback) {
  var cleaned = String(name)
    .replace(/[\\\/:*?"<>|]/g, "_")
    .replace(/^\s+|\s+$/g, "");
  return cleaned.length > 0 ? cleaned : fallback;
}

function saveJPG(doc, saveFile) {
  var opts = new JPEGSaveOptions();
  opts.formatOptions = FormatOptions.OPTIMIZEDBASELINE;
  opts.embedColorProfile = true;
  opts.matte = MatteType.NONE;
  opts.quality = 8;
  doc.saveAs(saveFile, opts, true, Extension.LOWERCASE);
}

function main() {
  if (app.documents.length === 0) {
    alert("Please open a document first.");
    return;
  }

  var doc = app.activeDocument;
  var exportGroup = findLayerSetByName(doc, "export");
  if (!exportGroup || exportGroup.layers.length === 0) {
    alert("Layer Group 'export' was not found or is empty.");
    return;
  }

  var idGroup = findLayerSetByName(doc, "id");
  if (!idGroup || idGroup.layers.length === 0) {
    alert("Layer Group 'id' was not found or is empty.");
    return;
  }

  var selectedFolder = selectOutputFolder(doc);
  if (!selectedFolder) {
    alert("No folder selected. Operation cancelled.");
    return;
  }

  var bg = findArtLayerByName(doc, "Background");
  var layers = exportGroup.layers;
  var layerCount = layers.length;
  var idPrefix = sanitizeFileName(idGroup.layers[0].name, "export");
  var origGroupVisible = exportGroup.visible;
  var origBgVisible = bg ? bg.visible : null;
  var origLayerStates = [];
  var i;

  for (i = 0; i < layerCount; i++) {
    origLayerStates.push(layers[i].visible);
  }

  try {
    exportGroup.visible = true;
    for (i = 0; i < layerCount; i++) {
      layers[i].visible = false;
    }
    if (bg) {
      bg.visible = true;
    }

    for (i = 0; i < layerCount; i++) {
      var targetLayer = layers[i];
      var fileName = idPrefix + "_" + (i + 1);
      var saveFile = new File(selectedFolder.fullName + "/" + fileName);
      targetLayer.visible = true;
      saveJPG(doc, saveFile);
      targetLayer.visible = false;
    }
  } finally {
    for (i = 0; i < layerCount; i++) {
      layers[i].visible = origLayerStates[i];
    }
    exportGroup.visible = origGroupVisible;
    if (bg) {
      bg.visible = origBgVisible;
    }
  }

  alert("Process has been completed");
}

main();

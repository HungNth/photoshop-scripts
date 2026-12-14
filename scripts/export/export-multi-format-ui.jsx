// Reference: https://community.adobe.com/t5/photoshop-ecosystem-discussions/saving-webp-image-by-script/m-p/13642865#M712843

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

function getPhotoshopMajorVersion() {
  var versionParts = String(app.version).split(".");
  var major = parseInt(versionParts[0], 10);
  return isNaN(major) ? 0 : major;
}

function savePNG(doc, saveFile) {
  var opts = new PNGSaveOptions();
  opts.compression = 0;
  opts.interlaced = false;
  doc.saveAs(saveFile, opts, true, Extension.LOWERCASE);
}

function saveJPG(doc, saveFile) {
  var opts = new JPEGSaveOptions();
  opts.formatOptions = FormatOptions.OPTIMIZEDBASELINE;
  opts.embedColorProfile = true;
  opts.matte = MatteType.NONE;
  opts.quality = 8;
  doc.saveAs(saveFile, opts, true, Extension.LOWERCASE);
}

function prepareWebPDocument(doc) {
  if (doc.mode !== DocumentMode.RGB) {
    doc.convertProfile(
      "sRGB IEC61966-2.1",
      Intent.RELATIVECOLORIMETRIC,
      true,
      false,
    );
    doc.changeMode(ChangeMode.RGB);
  }
  if (doc.bitsPerChannel !== BitsPerChannelType.EIGHT) {
    doc.bitsPerChannel = BitsPerChannelType.EIGHT;
  }
}

function saveWebPToFile(
  saveFile,
  compType,
  compValue,
  xmpData,
  exifData,
  psData,
  asCopy,
) {
  function s2t(s) {
    return app.stringIDToTypeID(s);
  }

  var descriptor = new ActionDescriptor();
  var descriptor2 = new ActionDescriptor();

  // Compression parameters = "compressionLossless" | "compressionLossy"
  descriptor2.putEnumerated(
    s2t("compression"),
    s2t("WebPCompression"),
    s2t(compType),
  );
  if (compType === "compressionLossy") {
    // 0 (lowest lossy quality) - 100 (highest lossy quality)
    descriptor2.putInteger(s2t("quality"), compValue);
  }

  // Metadata options
  descriptor2.putBoolean(s2t("includeXMPData"), xmpData);
  descriptor2.putBoolean(s2t("includeEXIFData"), exifData);
  descriptor2.putBoolean(s2t("includePsExtras"), psData);

  // WebP format and save path
  descriptor.putObject(s2t("as"), s2t("WebPFormat"), descriptor2);
  descriptor.putPath(s2t("in"), saveFile);

  // Save As = false | Save As a Copy = true
  descriptor.putBoolean(s2t("copy"), asCopy);
  descriptor.putBoolean(s2t("lowerCase"), true);

  executeAction(s2t("save"), descriptor, DialogModes.NO);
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

  var selectedFolder = selectOutputFolder(doc);
  if (!selectedFolder) {
    alert("No folder selected. Operation cancelled.");
    return;
  }

  var dialog = new Window("dialog", "Save Options");
  var buttonPNG = dialog.add("button", undefined, "Save PNG");
  var buttonJPG = dialog.add("button", undefined, "Save JPG");
  var buttonWebP = dialog.add("button", undefined, "Save WebP");
  var buttonBoth = dialog.add("button", undefined, "Save PNG and JPG");
  var closeButton = dialog.add("button", undefined, "Close");

  function saveImages(format) {
    if (format === "WEBP" && getPhotoshopMajorVersion() < 23) {
      alert(
        "You must use Photoshop 2022 (v23) or later to save using native WebP format.",
      );
      return;
    }

    var bg = findArtLayerByName(doc, "Background");
    var layers = exportGroup.layers;
    var layerCount = layers.length;
    var origGroupVisible = exportGroup.visible;
    var origBgVisible = bg ? bg.visible : null;
    var origLayerStates = [];
    var i;

    for (i = 0; i < layerCount; i++) {
      origLayerStates.push(layers[i].visible);
    }

    try {
      if (format === "WEBP") {
        prepareWebPDocument(doc);
      }

      exportGroup.visible = true;
      for (i = 0; i < layerCount; i++) {
        layers[i].visible = false;
      }

      for (i = 0; i < layerCount; i++) {
        var targetLayer = layers[i];
        var fileName = sanitizeFileName(targetLayer.name, "layer_" + (i + 1));
        var saveFile = new File(selectedFolder.fullName + "/" + fileName);
        targetLayer.visible = true;

        if (format === "PNG" || format === "BOTH") {
          if (bg) {
            bg.visible = false;
          }
          savePNG(doc, saveFile);
        }
        if (format === "JPG" || format === "BOTH") {
          if (bg) {
            bg.visible = true;
          }
          saveJPG(doc, saveFile);
        }
        if (format === "WEBP") {
          saveWebPToFile(
            saveFile,
            "compressionLossy",
            100,
            true,
            true,
            true,
            true,
          );
        }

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

  buttonPNG.onClick = function () {
    saveImages("PNG");
  };
  buttonJPG.onClick = function () {
    saveImages("JPG");
  };
  buttonWebP.onClick = function () {
    saveImages("WEBP");
  };
  buttonBoth.onClick = function () {
    saveImages("BOTH");
  };
  closeButton.onClick = function () {
    dialog.close();
  };

  dialog.show();
}

main();

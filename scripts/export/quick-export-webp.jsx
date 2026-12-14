/*
<javascriptresource>
<name>Quick Export WebP</name>
<enableinfo>true</enableinfo>
<category>Quick Export</category>
</javascriptresource>
*/

// Reference: https://community.adobe.com/t5/photoshop-ecosystem-discussions/saving-webp-image-by-script/m-p/13642865#M712843
// Quick Export the active document as WebP (WYSIWYG) using a single Save dialog.

function getPhotoshopMajorVersion() {
    var versionParts = String(app.version).split(".");
    var major = parseInt(versionParts[0], 10);
    return isNaN(major) ? 0 : major;
}

function getDefaultDirectory(doc) {
    try {
        var docFolder = new Folder(doc.path);
        if (docFolder && docFolder.exists) {
            return docFolder.fullName;
        }
    } catch (e) {
        // Unsaved document: fall back to Desktop.
    }
    return Folder.desktop.fullName;
}

function getBaseFileName(docName) {
    var withoutExt = String(docName).replace(/\.[^\.]+$/, "");
    var cleaned = withoutExt.replace(/[\\\/:*?"<>|]/g, "_").replace(/^\s+|\s+$/g, "");
    return cleaned.length > 0 ? cleaned : "untitled";
}

function isWindows() {
    if (typeof Folder !== "undefined" && Folder.fs === "Windows") {
        return true;
    }
    if (typeof $ !== "undefined" && $.os && String($.os).toLowerCase().indexOf("windows") !== -1) {
        return true;
    }
    return false;
}

function selectSaveFile(doc, ext, promptTitle, windowsFilter) {
    var defaultDir = getDefaultDirectory(doc);
    var baseName = getBaseFileName(doc.name);
    var defaultFile = new File(defaultDir + "/" + baseName + ext);
    var chosen = isWindows()
        ? defaultFile.saveDlg(promptTitle, windowsFilter)
        : defaultFile.saveDlg(promptTitle);

    if (!chosen) {
        return null;
    }
    return new File(chosen.fullName.replace(/\.webp$/i, "") + ext);
}

function prepareWebPDocument(targetDoc) {
    if (targetDoc.mode !== DocumentMode.RGB) {
        targetDoc.convertProfile("sRGB IEC61966-2.1", Intent.RELATIVECOLORIMETRIC, true, false);
        targetDoc.changeMode(ChangeMode.RGB);
    }
    if (targetDoc.bitsPerChannel !== BitsPerChannelType.EIGHT) {
        targetDoc.bitsPerChannel = BitsPerChannelType.EIGHT;
    }
}

function saveWebPToFile(saveFile, compType, compValue, xmpData, exifData, psData, asCopy) {
    function s2t(s) {
        return app.stringIDToTypeID(s);
    }

    var descriptor = new ActionDescriptor();
    var descriptor2 = new ActionDescriptor();

    descriptor2.putEnumerated(s2t("compression"), s2t("WebPCompression"), s2t(compType));
    if (compType === "compressionLossy") {
        descriptor2.putInteger(s2t("quality"), compValue);
    }

    descriptor2.putBoolean(s2t("includeXMPData"), xmpData);
    descriptor2.putBoolean(s2t("includeEXIFData"), exifData);
    descriptor2.putBoolean(s2t("includePsExtras"), psData);

    descriptor.putObject(s2t("as"), s2t("WebPFormat"), descriptor2);
    descriptor.putPath(s2t("in"), saveFile);
    descriptor.putBoolean(s2t("copy"), asCopy);
    descriptor.putBoolean(s2t("lowerCase"), true);

    executeAction(s2t("save"), descriptor, DialogModes.NO);
}

function main() {
    if (app.documents.length === 0) {
        alert("Please open a document first.");
        return;
    }

    if (getPhotoshopMajorVersion() < 23) {
        alert("You must use Photoshop 2022 (v23) or later to save using native WebP format.");
        return;
    }

    var doc = app.activeDocument;
    var saveFile = selectSaveFile(doc, ".webp", "Save WebP As", "WebP:*.webp");
    if (!saveFile) {
        return;
    }

    try {
        var needsConversion = doc.mode !== DocumentMode.RGB
            || doc.bitsPerChannel !== BitsPerChannelType.EIGHT;

        if (needsConversion) {
            var tempDoc = doc.duplicate(doc.name + "_webp_export", true);
            try {
                app.activeDocument = tempDoc;
                prepareWebPDocument(tempDoc);
                saveWebPToFile(saveFile, "compressionLossy", 100, true, true, true, true);
            } finally {
                tempDoc.close(SaveOptions.DONOTSAVECHANGES);
                app.activeDocument = doc;
            }
        } else {
            saveWebPToFile(saveFile, "compressionLossy", 100, true, true, true, true);
        }
    } catch (e) {
        alert("Export failed: " + e.message);
    }
}

main();

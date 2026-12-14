/*
<javascriptresource>
<name>Quick Export JPG</name>
<enableinfo>true</enableinfo>
<category>Quick Export</category>
</javascriptresource>
*/

// Quick Export the active document as JPG (WYSIWYG) using a single Save dialog.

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
    return new File(chosen.fullName.replace(/\.jpe?g$/i, "") + ext);
}

function saveJPG(targetDoc, saveFile) {
    var opts = new JPEGSaveOptions();
    opts.formatOptions = FormatOptions.OPTIMIZEDBASELINE;
    opts.embedColorProfile = true;
    opts.matte = MatteType.NONE;
    opts.quality = 8;
    targetDoc.saveAs(saveFile, opts, true, Extension.LOWERCASE);
}

function main() {
    if (app.documents.length === 0) {
        alert("Please open a document first.");
        return;
    }

    var doc = app.activeDocument;
    var saveFile = selectSaveFile(doc, ".jpg", "Save JPG As", "JPEG:*.jpg");
    if (!saveFile) {
        return;
    }

    try {
        if (doc.bitsPerChannel !== BitsPerChannelType.EIGHT) {
            var tempDoc = doc.duplicate(doc.name + "_jpg_export", true);
            try {
                app.activeDocument = tempDoc;
                tempDoc.bitsPerChannel = BitsPerChannelType.EIGHT;
                saveJPG(tempDoc, saveFile);
            } finally {
                tempDoc.close(SaveOptions.DONOTSAVECHANGES);
                app.activeDocument = doc;
            }
        } else {
            saveJPG(doc, saveFile);
        }
    } catch (e) {
        alert("Export failed: " + e.message);
    }
}

main();

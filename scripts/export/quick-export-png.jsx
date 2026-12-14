/*
<javascriptresource>
<name>Quick Export PNG</name>
<enableinfo>true</enableinfo>
<category>Quick Export</category>
</javascriptresource>
*/

// Quick Export the active document as PNG (WYSIWYG) using a single Save dialog.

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
    return new File(chosen.fullName.replace(/\.png$/i, "") + ext);
}

function savePNG(targetDoc, saveFile) {
    var opts = new PNGSaveOptions();
    opts.compression = 0;
    opts.interlaced = false;
    targetDoc.saveAs(saveFile, opts, true, Extension.LOWERCASE);
}

function main() {
    if (app.documents.length === 0) {
        alert("Please open a document first.");
        return;
    }

    var doc = app.activeDocument;
    var saveFile = selectSaveFile(doc, ".png", "Save PNG As", "PNG:*.png");
    if (!saveFile) {
        return;
    }

    try {
        var is32Bit = typeof BitsPerChannelType !== "undefined"
            && BitsPerChannelType.THIRTYTWO !== undefined
            && doc.bitsPerChannel === BitsPerChannelType.THIRTYTWO;

        if (is32Bit) {
            var tempDoc = doc.duplicate(doc.name + "_png_export", true);
            try {
                app.activeDocument = tempDoc;
                tempDoc.bitsPerChannel = BitsPerChannelType.EIGHT;
                savePNG(tempDoc, saveFile);
            } finally {
                tempDoc.close(SaveOptions.DONOTSAVECHANGES);
                app.activeDocument = doc;
            }
        } else {
            savePNG(doc, saveFile);
        }
    } catch (e) {
        alert("Export failed: " + e.message);
    }
}

main();

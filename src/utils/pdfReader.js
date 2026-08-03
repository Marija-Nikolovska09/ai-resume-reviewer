import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import pdfWorker from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;


export async function extractTextFromPDF(file) {

    console.log("Reading file:", file.name);

    const arrayBuffer = await file.arrayBuffer();

    console.log("ArrayBuffer loaded:", arrayBuffer.byteLength);


    const pdf = await pdfjsLib.getDocument({
        data: arrayBuffer,
        verbosity: 1,
        disableFontFace: true,
        useSystemFonts: true,
    }).promise;


    console.log("Pages:", pdf.numPages);


    let text = "";


    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {

        console.log("Reading page:", pageNumber);

        const page = await pdf.getPage(pageNumber);

        const content = await page.getTextContent();

        text += content.items
            .map(item => item.str)
            .join(" ");

        text += "\n";
    }


   

    return text.trim();
}
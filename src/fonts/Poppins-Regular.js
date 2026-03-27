import jsPDF from "jspdf";

const font = "AAEAAA..."; // base64

jsPDF.API.addFileToVFS("Poppins-Regular.ttf", font);
jsPDF.API.addFont("Poppins-Regular.ttf", "Poppins-Regular", "normal");
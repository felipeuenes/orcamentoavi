import jsPDF from "jspdf";

const font = "AAEAAA..."; // base64

jsPDF.API.addFileToVFS("Poppins-Bold.ttf", font);
jsPDF.API.addFont("Poppins-Bold.ttf", "Poppins-Bold", "bold");
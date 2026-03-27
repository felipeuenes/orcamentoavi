import { useState } from "react";
import "./styles.css";
import jsPDF from "jspdf";
import logo from "./assets/avi.jpeg";

export default function App() {
  const [cliente, setCliente] = useState("");
  const [projeto, setProjeto] = useState("");
  const [descricao, setDescricao] = useState("");
  const [prazo, setPrazo] = useState("");

  const [assinatura, setAssinatura] = useState("");
  const [cargo, setCargo] = useState("");

  const [artesQtd, setArtesQtd] = useState(0);
  const [motionQtd, setMotionQtd] = useState(0);

  const [gravacaoQtd, setGravacaoQtd] = useState(0);
  const [droneQtd, setDroneQtd] = useState(0);

  // 🎨 cálculo artes inteligente
  const calcularArtes = (qtd) => {
    let total = 0;
    while (qtd > 0) {
      if (qtd >= 3) {
        total += 100;
        qtd -= 3;
      } else if (qtd === 2) {
        total += 80;
        qtd -= 2;
      } else {
        total += 50;
        qtd -= 1;
      }
    }
    return total;
  };

  const totalArtes = calcularArtes(artesQtd);
  const totalMotion = motionQtd * 150;

  // 🎬 vídeo
  const precoGravacao = 300;
  const precoDrone = 150;

  const totalVideo =
    gravacaoQtd * precoGravacao + droneQtd * precoDrone;

  const totalFinal =
    totalArtes + totalMotion + totalVideo;

  // 📄 PDF
  const gerarPDF = () => {
    try {
      const doc = new jsPDF();

      doc.setFillColor(0, 0, 0);
      doc.rect(0, 0, 210, 30, "F");

      doc.addImage(logo, "JPEG", 15, 5, 20, 20);

      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.text("PROPOSTA COMERCIAL", 45, 18);

      doc.setTextColor(0, 0, 0);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);

      doc.text(`Cliente: ${cliente || "-"}`, 20, 45);
      doc.text(`Projeto: ${projeto || "-"}`, 20, 52);

      doc.setFont("helvetica", "bold");
      doc.text("Descrição", 20, 65);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(descricao || "-", 20, 72, { maxWidth: 170 });

      let y = 100;

      // DESIGN
      if (artesQtd || motionQtd) {
        doc.setFont("helvetica", "bold");
        doc.text("Serviços de Design", 20, y);
        y += 8;

        doc.setFont("helvetica", "normal");

        if (artesQtd > 0) {
          doc.text(`• ${artesQtd} Artes`, 20, y);
          y += 6;
        }

        if (motionQtd > 0) {
          doc.text(`• ${motionQtd} Motion`, 20, y);
          y += 6;
        }

        y += 5;
      }

      // VIDEO
      if (gravacaoQtd || droneQtd) {
        doc.setFont("helvetica", "bold");
        doc.text("Serviços de Vídeo", 20, y);
        y += 8;

        doc.setFont("helvetica", "normal");

        if (gravacaoQtd > 0) {
          doc.text(`• ${gravacaoQtd} Gravações`, 20, y);
          y += 6;
        }

        if (droneQtd > 0) {
          doc.text(`• Drone: ${droneQtd * 5} min`, 20, y);
          y += 6;
        }

        y += 5;
      }

      // PRAZO
      if (prazo) {
        doc.setFont("helvetica", "bold");
        doc.text("Prazo:", 20, y);

        doc.setFont("helvetica", "normal");
        doc.text(prazo, 45, y);
        y += 10;
      }

      // TOTAL
      doc.setFillColor(0, 0, 0);
      doc.rect(15, y + 5, 180, 18, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text(`TOTAL: R$ ${totalFinal.toFixed(2)}`, 20, y + 17);

      // ASSINATURA
      doc.setTextColor(0, 0, 0);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);

      doc.line(20, 250, 100, 250);
      doc.text(assinatura || "Seu Nome", 20, 258);
      doc.text(cargo || "Profissional", 20, 264);

      doc.save(`proposta-${cliente || "cliente"}.pdf`);
    } catch (err) {
      console.error("Erro ao gerar PDF:", err);
    }
  };

  // 📲 WHATSAPP
  const gerarTextoWhatsApp = () => {
    const texto = `
━━━━━━━━━━━━━━━
📄 *PROPOSTA COMERCIAL*
━━━━━━━━━━━━━━━

👤 Cliente: ${cliente || "-"}
📁 Projeto: ${projeto || "-"}

📝 Descrição:
${descricao || "-"}

🎨 *Design*
- Artes: ${artesQtd}
- Motion: ${motionQtd}

🎬 *Vídeo*
- Gravações: ${gravacaoQtd}
- Drone: ${droneQtd * 5} min

⏳ Prazo: ${prazo || "-"}

💰 *Total: R$ ${totalFinal.toFixed(2)}*

Fico à disposição para qualquer dúvida 👍
`;

    navigator.clipboard.writeText(texto);
    alert("Texto copiado! Cole no WhatsApp 🚀");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Proposta</h1>

        <input placeholder="Cliente" onChange={(e) => setCliente(e.target.value)} />
        <input placeholder="Projeto" onChange={(e) => setProjeto(e.target.value)} />

        <textarea placeholder="Descrição" onChange={(e) => setDescricao(e.target.value)} />
        <input placeholder="Prazo" onChange={(e) => setPrazo(e.target.value)} />

        <h3>Design</h3>
        <input type="number" placeholder="Artes" onChange={(e) => setArtesQtd(Number(e.target.value))} />
        <input type="number" placeholder="Motion" onChange={(e) => setMotionQtd(Number(e.target.value))} />

        <h3>Vídeo</h3>
        <input type="number" placeholder="Gravações" onChange={(e) => setGravacaoQtd(Number(e.target.value))} />
        <input type="number" placeholder="Drone (5min cada)" onChange={(e) => setDroneQtd(Number(e.target.value))} />

        <input placeholder="Assinatura" onChange={(e) => setAssinatura(e.target.value)} />
        <input placeholder="Cargo" onChange={(e) => setCargo(e.target.value)} />

        <div className="result">
          <h2>R$ {totalFinal.toFixed(2)}</h2>

          <button className="btn" onClick={gerarPDF}>
            Gerar PDF
          </button>

          <button className="btn" onClick={gerarTextoWhatsApp}>
            Copiar para WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
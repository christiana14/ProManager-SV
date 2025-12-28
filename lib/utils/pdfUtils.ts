export const exportToPDF = async (
  elementId: string,
  filename: string = `Plan_${Date.now()}.pdf`
) => {
  if (typeof window === "undefined") return;

  try {
    const html2pdf = (await import("html2pdf.js")).default;
    const element = document.getElementById(elementId);
    
    if (!element) {
      console.error(`Element with id ${elementId} not found`);
      return;
    }

    const opt = {
      margin: 0.3,
      filename: filename,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "landscape" },
    };

    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("Error exporting PDF:", error);
    alert("Error al exportar PDF. Por favor, intenta de nuevo.");
  }
};

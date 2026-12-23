// ============================================================
// BAIXAR POR PERÍODO (PDF UNIFICADO)
// ============================================================

async function downloadPeriod() {

    if (operationInProgress) {
        return;
    }

    const start = document.getElementById("periodStart").value;
    const end = document.getElementById("periodEnd").value;

    if (!start || !end || start > end) {
        await showMessageModal("Período inválido", "Informe a data inicial e a data final, nesta ordem.", "error");
        return;
    }

    if (typeof PDFLib === "undefined" || !PDFLib.PDFDocument) {
        await showMessageModal("Erro", "Biblioteca de PDF não carregada. Recarregue a página e tente novamente.", "error");
        return;
    }

    operationInProgress = true;

    let progress = null;

    try {

        const selected = (await api("rdas"))
            .filter(rda => rda.data_rda >= start && rda.data_rda <= end)
            .sort((a, b) => a.data_rda.localeCompare(b.data_rda));

        if (!selected.length) {
            await showMessageModal("Nenhum RDA", "Não há RDA enviado neste período.", "error");
            return;
        }

        const totalDays = (Date.parse(end) - Date.parse(start)) / 86400000 + 1;
        const missing = totalDays - selected.length;

        if (missing > 0) {
            const confirmed = await showConfirmModal(
                "Período incompleto",
                `${missing} dia(s) do período não têm RDA. Baixar somente os ${selected.length} enviado(s)?`,
                "Baixar"
            );

            if (!confirmed) {
                return;
            }
        }

        progress = createProgressModal("Baixando período", "Preparando download...");

        const mergedPdf = await PDFLib.PDFDocument.create();

        for (let index = 0; index < selected.length; index++) {

            const rda = selected[index];
            const date = formatDateBR(rda.data_rda);

            progress.setProgress(5 + index / selected.length * 85, `Baixando RDA de ${date}...`);

            const response = await fetch(`/api/rdas/${rda.caminho_arquivo}/arquivo`);

            if (!response.ok) {
                throw new Error(`Falha ao baixar o RDA de ${date}.`);
            }

            const source = await PDFLib.PDFDocument.load(await response.arrayBuffer());
            const pages = await mergedPdf.copyPages(source, source.getPageIndices());

            pages.forEach(page => mergedPdf.addPage(page));
        }

        progress.setProgress(92, "Gerando PDF unificado...");

        const blob = new Blob([await mergedPdf.save()], { type: "application/pdf" });
        const link = document.createElement("a");

        link.href = URL.createObjectURL(blob);
        link.download = `RDA_periodo_${start}_a_${end}.pdf`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(link.href);

        progress.setProgress(100, "Download concluído!");
        progress.success("PDF do período gerado.");
        await new Promise(resolve => setTimeout(resolve, 700));
        progress.close();

    } catch (error) {

        console.error("Erro ao baixar período:", error);
        progress?.close();
        await showMessageModal("Erro ao baixar período", escapeHtml(error.message || String(error)), "error");

    } finally {

        operationInProgress = false;
    }
}

document.getElementById("periodButton").addEventListener("click", downloadPeriod);

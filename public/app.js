// ============================================================
// ELEMENTOS
// ============================================================

const loginScreen =
    document.getElementById("loginScreen");

const appScreen =
    document.getElementById("appScreen");

const loginForm =
    document.getElementById("loginForm");

const emailInput =
    document.getElementById("email");

const passwordInput =
    document.getElementById("password");

const loginButton =
    document.getElementById("loginButton");

const loginMessage =
    document.getElementById("loginMessage");

const userName =
    document.getElementById("userName");

const userLicense =
    document.getElementById("userLicense");

const logoutButton =
    document.getElementById("logoutButton");

const adminButton =
    document.getElementById("adminButton");

const calendar =
    document.getElementById("calendar");

const currentMonthElement =
    document.getElementById("currentMonth");

const previousMonth =
    document.getElementById("previousMonth");

const nextMonth =
    document.getElementById("nextMonth");

const todayButton =
    document.getElementById("todayButton");

const dayPanel =
    document.getElementById("dayPanel");

const selectedDate =
    document.getElementById("selectedDate");

const dayContent =
    document.getElementById("dayContent");

const closeDayPanel =
    document.getElementById("closeDayPanel");


// ============================================================
// VARIÁVEIS
// ============================================================

let currentDate =
    new Date();

let rdas = [];

let currentProfile =
    null;

let operationInProgress =
    false;


// ============================================================
// CRIAR CSS DO MODAL
// ============================================================

function createModalStyles() {

    if (
        document.getElementById(
            "rdaModalStyles"
        )
    ) {
        return;
    }

    const style =
        document.createElement("style");

    style.id =
        "rdaModalStyles";

    style.textContent = `

        .rda-modal-overlay {

            position: fixed;

            inset: 0;

            z-index: 99999;

            display: flex;

            align-items: center;

            justify-content: center;

            padding: 20px;

            background:
                rgba(
                    0,
                    0,
                    0,
                    0.72
                );

            backdrop-filter:
                blur(5px);

        }


        .rda-modal {

            width: 100%;

            max-width: 480px;

            background: #111820;

            border:
                1px solid #344250;

            border-radius: 16px;

            box-shadow:
                0 25px 80px
                rgba(
                    0,
                    0,
                    0,
                    0.65
                );

            overflow: hidden;

            animation:
                rdaModalIn
                0.18s
                ease-out;

        }


        @keyframes rdaModalIn {

            from {

                opacity: 0;

                transform:
                    translateY(15px)
                    scale(0.97);

            }

            to {

                opacity: 1;

                transform:
                    translateY(0)
                    scale(1);

            }

        }


        .rda-modal-header {

            padding:
                20px 22px 10px;

        }


        .rda-modal-title {

            font-size: 18px;

            font-weight: bold;

            color: #ffffff;

        }


        .rda-modal-body {

            padding:
                10px 22px 20px;

            color: #aeb9c5;

            font-size: 14px;

            line-height: 1.6;

        }


        .rda-modal-body strong {

            color: #ffffff;

        }


        .rda-modal-actions {

            display: flex;

            justify-content: flex-end;

            gap: 10px;

            padding:
                15px 22px 20px;

            border-top:
                1px solid #263340;

        }


        .rda-modal-button {

            padding:
                10px 17px;

            border-radius: 8px;

            font-size: 13px;

            font-weight: bold;

            cursor: pointer;

        }


        .rda-modal-cancel {

            background: #18212b;

            border:
                1px solid #344250;

            color: #c7d0da;

        }


        .rda-modal-cancel:hover {

            background: #24313d;

        }


        .rda-modal-confirm {

            background: #c93636;

            border:
                1px solid #e34a4a;

            color: #ffffff;

        }


        .rda-modal-confirm:hover {

            background: #a92c2c;

        }


        .rda-modal-success {

            color: #56d98b;

        }


        .rda-modal-error {

            color: #ff7070;

        }


        .rda-modal-info {

            color: #55b9ff;

        }


        .rda-progress-container {

            margin-top: 18px;

        }


        .rda-progress-top {

            display: flex;

            justify-content: space-between;

            align-items: center;

            margin-bottom: 8px;

            font-size: 12px;

            color: #8995a2;

        }


        .rda-progress-percent {

            color: #55b9ff;

            font-weight: bold;

        }


        .rda-progress-track {

            width: 100%;

            height: 9px;

            overflow: hidden;

            border-radius: 10px;

            background: #263340;

        }


        .rda-progress-bar {

            width: 0%;

            height: 100%;

            border-radius: 10px;

            background: #1d9bf0;

            transition:
                width 0.12s
                linear;

        }


        .rda-progress-bar.success {

            background: #56d98b;

        }


        .rda-progress-bar.error {

            background: #ff5f5f;

        }


        .rda-modal-loading {

            display: flex;

            align-items: center;

            gap: 10px;

            margin-top: 15px;

            color: #8995a2;

            font-size: 12px;

        }


        .rda-spinner {

            width: 16px;

            height: 16px;

            border:
                2px solid #344250;

            border-top-color:
                #1d9bf0;

            border-radius: 50%;

            animation:
                rdaSpin
                0.7s
                linear
                infinite;

        }


        @keyframes rdaSpin {

            to {

                transform:
                    rotate(360deg);

            }

        }


        @media (max-width: 600px) {

            .rda-modal {

                max-width: 100%;

            }

            .rda-modal-actions {

                flex-direction: column-reverse;

            }

            .rda-modal-button {

                width: 100%;

            }

        }

    `;

    document.head.appendChild(
        style
    );
}


// ============================================================
// CRIAR MODAL
// ============================================================

function createModal() {

    createModalStyles();

    const existing =
        document.getElementById(
            "rdaModalOverlay"
        );

    if (existing) {

        existing.remove();
    }

    const overlay =
        document.createElement("div");

    overlay.id =
        "rdaModalOverlay";

    overlay.className =
        "rda-modal-overlay";

    overlay.innerHTML = `

        <div
            class="rda-modal"
            role="dialog"
            aria-modal="true"
        >

            <div
                class="rda-modal-header"
                id="rdaModalHeader"
            ></div>

            <div
                class="rda-modal-body"
                id="rdaModalBody"
            ></div>

            <div
                class="rda-modal-actions"
                id="rdaModalActions"
            ></div>

        </div>

    `;

    document.body.appendChild(
        overlay
    );

    return {
        overlay,
        header:
            document.getElementById(
                "rdaModalHeader"
            ),
        body:
            document.getElementById(
                "rdaModalBody"
            ),
        actions:
            document.getElementById(
                "rdaModalActions"
            )
    };
}


// ============================================================
// MODAL DE CONFIRMAÇÃO
// ============================================================

function showConfirmModal(
    title,
    message,
    confirmText = "Confirmar",
    cancelText = "Cancelar"
) {

    return new Promise(
        resolve => {

            const modal =
                createModal();

            modal.header.innerHTML = `

                <div class="rda-modal-title">
                    ${escapeHtml(title)}
                </div>

            `;

            modal.body.innerHTML = `

                <div>
                    ${message}
                </div>

            `;

            modal.actions.innerHTML = `

                <button
                    type="button"
                    class="rda-modal-button rda-modal-cancel"
                    id="rdaModalCancel"
                >
                    ${escapeHtml(
                        cancelText
                    )}
                </button>

                <button
                    type="button"
                    class="rda-modal-button rda-modal-confirm"
                    id="rdaModalConfirm"
                >
                    ${escapeHtml(
                        confirmText
                    )}
                </button>

            `;

            const close =
                value => {

                    modal.overlay.remove();

                    resolve(
                        value
                    );
                };

            document
                .getElementById(
                    "rdaModalCancel"
                )
                .addEventListener(
                    "click",
                    () => close(false)
                );

            document
                .getElementById(
                    "rdaModalConfirm"
                )
                .addEventListener(
                    "click",
                    () => close(true)
                );

            modal.overlay.addEventListener(
                "click",
                event => {

                    if (
                        event.target ===
                        modal.overlay
                    ) {

                        close(false);
                    }
                }
            );

        }
    );
}


// ============================================================
// MODAL DE MENSAGEM
// ============================================================

function showMessageModal(
    title,
    message,
    type = "info"
) {

    return new Promise(
        resolve => {

            const modal =
                createModal();

            let className =
                "rda-modal-info";

            if (
                type ===
                "success"
            ) {

                className =
                    "rda-modal-success";

            } else if (
                type ===
                "error"
            ) {

                className =
                    "rda-modal-error";
            }

            modal.header.innerHTML = `

                <div
                    class="rda-modal-title ${className}"
                >
                    ${escapeHtml(title)}
                </div>

            `;

            modal.body.innerHTML = `

                <div>
                    ${message}
                </div>

            `;

            modal.actions.innerHTML = `

                <button
                    type="button"
                    class="rda-modal-button rda-modal-cancel"
                    id="rdaModalOk"
                >
                    OK
                </button>

            `;

            document
                .getElementById(
                    "rdaModalOk"
                )
                .addEventListener(
                    "click",
                    () => {

                        modal.overlay.remove();

                        resolve();
                    }
                );

        }
    );
}


// ============================================================
// MODAL DE PROGRESSO
// ============================================================

function createProgressModal(
    title,
    message
) {

    const modal =
        createModal();

    modal.header.innerHTML = `

        <div class="rda-modal-title">
            ${escapeHtml(title)}
        </div>

    `;

    modal.body.innerHTML = `

        <div id="rdaProgressMessage">
            ${escapeHtml(message)}
        </div>

        <div class="rda-progress-container">

            <div class="rda-progress-top">

                <span>
                    Progresso
                </span>

                <span
                    id="rdaProgressPercent"
                    class="rda-progress-percent"
                >
                    0%
                </span>

            </div>

            <div class="rda-progress-track">

                <div
                    id="rdaProgressBar"
                    class="rda-progress-bar"
                ></div>

            </div>

        </div>

        <div
            class="rda-modal-loading"
            id="rdaProgressLoading"
        >

            <span class="rda-spinner"></span>

            <span>
                Processando...
            </span>

        </div>

    `;

    modal.actions.innerHTML = "";

    return {
        modal,
        setProgress(percent, text) {

            const safePercent =
                Math.max(
                    0,
                    Math.min(
                        100,
                        Math.round(
                            percent
                        )
                    )
                );

            const bar =
                document.getElementById(
                    "rdaProgressBar"
                );

            const percentElement =
                document.getElementById(
                    "rdaProgressPercent"
                );

            const messageElement =
                document.getElementById(
                    "rdaProgressMessage"
                );

            if (bar) {

                bar.style.width =
                    `${safePercent}%`;
            }

            if (percentElement) {

                percentElement.textContent =
                    `${safePercent}%`;
            }

            if (
                text !==
                undefined &&
                messageElement
            ) {

                messageElement.textContent =
                    text;
            }
        },

        success(text) {

            const bar =
                document.getElementById(
                    "rdaProgressBar"
                );

            const loading =
                document.getElementById(
                    "rdaProgressLoading"
                );

            if (bar) {

                bar.style.width =
                    "100%";

                bar.classList.add(
                    "success"
                );
            }

            if (loading) {

                loading.innerHTML = `

                    <span
                        class="rda-modal-success"
                    >
                        ✓ ${escapeHtml(text)}
                    </span>

                `;
            }
        },

        error(text) {

            const bar =
                document.getElementById(
                    "rdaProgressBar"
                );

            const loading =
                document.getElementById(
                    "rdaProgressLoading"
                );

            if (bar) {

                bar.classList.add(
                    "error"
                );
            }

            if (loading) {

                loading.innerHTML = `

                    <span
                        class="rda-modal-error"
                    >
                        ✕ ${escapeHtml(text)}
                    </span>

                `;
            }
        },

        close() {

            modal.overlay.remove();
        }
    };
}


// ============================================================
// FORMATAR DATA PARA BANCO
// ============================================================

function formatDateForDatabase(
    date
) {

    const year =
        date.getFullYear();

    const month =
        String(
            date.getMonth() + 1
        ).padStart(
            2,
            "0"
        );

    const day =
        String(
            date.getDate()
        ).padStart(
            2,
            "0"
        );

    return `${year}-${month}-${day}`;
}


// ============================================================
// FORMATAR DATA BR
// ============================================================

function formatDateBR(
    dateString
) {

    if (!dateString) {

        return "";
    }

    const parts =
        dateString.split("-");

    if (
        parts.length !== 3
    ) {

        return dateString;
    }

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}


// ============================================================
// VERIFICAR HOJE
// ============================================================

function isToday(
    year,
    month,
    day
) {

    const today =
        new Date();

    return (
        today.getFullYear() === year &&
        today.getMonth() === month &&
        today.getDate() === day
    );
}


// ============================================================
// ENCONTRAR RDA PELO DIA
// ============================================================

function getRdaByDate(
    dateString
) {

    return rdas.find(
        rda =>
            rda.data_rda ===
            dateString
    );
}


// ============================================================
// VERIFICAR ADMINISTRADOR
// ============================================================

function isAdmin() {

    return (
        currentProfile &&
        currentProfile.tipo_licenca ===
            "administrador"
    );
}


// ============================================================
// ESCAPAR HTML
// ============================================================

function escapeHtml(
    value
) {

    if (
        value === null ||
        value === undefined
    ) {

        return "";
    }

    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );
}


async function loadRdas() {

    try {

        const data = await api("rdas");

        rdas = Array.isArray(data) ? data : [];

    } catch (error) {

        console.error("Erro ao carregar RDAs:", error);

        if (error.status === 401) {
            showLogin();
            return false;
        }

        await showMessageModal(
            "Erro",
            `Erro ao carregar os RDAs:<br><br><strong>${escapeHtml(error.message)}</strong>`,
            "error"
        );

        return false;
    }

    renderCalendar();

    return true;
}


// ============================================================
// SEMANAS DO CALENDÁRIO
// ============================================================

function getCalendarWeeks(
    year,
    month
) {

    const firstDay =
        new Date(
            year,
            month,
            1
        );

    const lastDay =
        new Date(
            year,
            month + 1,
            0
        );

    const startingDay =
        firstDay.getDay();

    const daysInMonth =
        lastDay.getDate();

    const totalCells =
        Math.ceil(
            (
                startingDay +
                daysInMonth
            ) / 7
        ) * 7;

    const weeks =
        [];

    for (
        let weekStart = 0;
        weekStart <
        totalCells;
        weekStart += 7
    ) {

        const weekCells =
            [];

        for (
            let offset = 0;
            offset < 7;
            offset++
        ) {

            const cellIndex =
                weekStart +
                offset;

            const dayNumber =
                cellIndex -
                startingDay +
                1;

            const date =
                new Date(
                    year,
                    month,
                    dayNumber
                );

            weekCells.push({
                date,
                dateString:
                    formatDateForDatabase(
                        date
                    ),
                inCurrentMonth:
                    date.getMonth() ===
                    month
            });
        }

        weeks.push(
            weekCells
        );
    }

    return weeks;
}


function isWeekComplete(
    weekCells
) {

    return weekCells.every(
        cell =>
            Boolean(
                getRdaByDate(
                    cell.dateString
                )
            )
    );
}


function createCalendarDayElement(
    cell
) {

    const {
        dateString,
        inCurrentMonth,
        date
    } = cell;

    if (
        !inCurrentMonth
    ) {

        const emptyDay =
            document.createElement(
                "div"
            );

        emptyDay.className =
            "calendar-day empty";

        return emptyDay;
    }

    const day =
        date.getDate();

    const rda =
        getRdaByDate(
            dateString
        );

    const dayElement =
        document.createElement(
            "div"
        );

    dayElement.className =
        "calendar-day";

    dayElement.dataset.date = dateString;

    if (dateString === selectedDay) {
        dayElement.classList.add("is-selected");
    }

    if (rda) {

        dayElement.classList.add(
            "has-rda"
        );
    }

    if (
        isToday(
            date.getFullYear(),
            date.getMonth(),
            day
        )
    ) {

        dayElement.classList.add(
            "is-today"
        );
    }

    const numberElement =
        document.createElement(
            "div"
        );

    numberElement.className =
        "day-number";

    numberElement.textContent =
        day;

    const statusElement =
        document.createElement(
            "div"
        );

    statusElement.className =
        "day-status";

    if (rda) {

        statusElement.textContent =
            "✓ RDA enviado";

    } else {

        statusElement.textContent =
            "Sem RDA";
    }

    dayElement.appendChild(
        numberElement
    );

    dayElement.appendChild(
        statusElement
    );

    dayElement.addEventListener(
        "click",
        () => {

            openDay(
                dateString,
                getRdaByDate(
                    dateString
                )
            );
        }
    );

    return dayElement;
}


function createWeekDownloadButton(
    weekCells
) {

    const downloadCell =
        document.createElement(
            "div"
        );

    downloadCell.className =
        "calendar-week-download";

    const button =
        document.createElement(
            "button"
        );

    button.type =
        "button";

    button.className =
        "week-download-button";

    button.textContent =
        "Baixar semana";

    const complete =
        isWeekComplete(
            weekCells
        );

    button.disabled =
        !complete;

    if (complete) {

        const dateStrings =
            weekCells.map(
                cell =>
                    cell.dateString
            );

        button.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                downloadWeek(
                    dateStrings
                );
            }
        );
    }

    downloadCell.appendChild(
        button
    );

    return downloadCell;
}


// ============================================================
// RENDERIZAR CALENDÁRIO
// ============================================================

function renderCalendar() {

    if (!calendar) {

        return;
    }

    calendar.innerHTML =
        "";

    const year =
        currentDate.getFullYear();

    const month =
        currentDate.getMonth();

    const monthName =
        new Intl.DateTimeFormat(
            "pt-BR",
            {
                month: "long",
                year: "numeric"
            }
        ).format(
            currentDate
        );

    currentMonthElement.textContent =
        monthName;

    const weeks =
        getCalendarWeeks(
            year,
            month
        );

    for (
        const weekCells of weeks
    ) {

        const weekRow =
            document.createElement(
                "div"
            );

        weekRow.className =
            "calendar-week";

        for (
            const cell of weekCells
        ) {

            weekRow.appendChild(
                createCalendarDayElement(
                    cell
                )
            );
        }

        weekRow.appendChild(
            createWeekDownloadButton(
                weekCells
            )
        );

        calendar.appendChild(
            weekRow
        );
    }
}


// ============================================================
// ABRIR DIA
// ============================================================

// Data destacada no calendário
let selectedDay = null;


function openDay(
    dateString,
    rda
) {

    selectedDay = dateString;

    document.querySelectorAll(".calendar-day").forEach(element => {
        element.classList.toggle("is-selected", element.dataset.date === dateString);
    });

    if (
        !dayPanel ||
        !dayContent
    ) {

        return;
    }

    dayPanel.classList.remove(
        "hidden"
    );

    selectedDate.textContent =
        formatDateBR(
            dateString
        );

    if (rda) {

        let deleteButton =
            "";

        if (isAdmin()) {

            deleteButton = `

                <button
                    type="button"
                    class="delete-button"
                    onclick="deleteRda(
                        '${escapeHtml(
                            String(
                                rda.id
                            )
                        )}',
                        '${escapeHtml(
                            rda.caminho_arquivo
                        )}',
                        '${escapeHtml(
                            dateString
                        )}'
                    )"
                >
                    🗑️ Excluir RDA
                </button>

            `;
        }

        dayContent.innerHTML = `

            <div class="rda-info">

                <h3>
                    ✓ RDA enviado
                </h3>

                <p>
                    Arquivo:
                    <strong>
                        ${escapeHtml(
                            rda.nome_arquivo
                        )}
                    </strong>
                </p>

                <p>
                    Enviado em:
                    <strong>
                        ${
                            rda.criado_em
                                ? new Date(
                                    rda.criado_em
                                ).toLocaleString(
                                    "pt-BR"
                                )
                                : "Data não informada"
                        }
                    </strong>
                </p>

                <div class="rda-actions">

                    <button
                        type="button"
                        class="download-button"
                        onclick="downloadRda(
                            '${escapeHtml(
                                rda.caminho_arquivo
                            )}'
                        )"
                    >
                        📥 Baixar RDA
                    </button>

                    ${deleteButton}

                </div>

            </div>

        `;

    } else {

        dayContent.innerHTML = `

            <div class="rda-info">

                <h3>
                    Nenhum RDA enviado
                </h3>

                <p>
                    O relatório deste dia
                    ainda não foi enviado.
                </p>

                <label class="upload-button">

                    📄 Enviar RDA

                    <input
                        type="file"
                        accept="application/pdf"
                        onchange="uploadRda(
                            event,
                            '${dateString}'
                        )"
                        hidden
                    >

                </label>

            </div>

        `;
    }
}


// ============================================================
// FECHAR PAINEL DO DIA
// ============================================================

if (closeDayPanel) {

    closeDayPanel.addEventListener(
        "click",
        () => {

            dayPanel.classList.add(
                "hidden"
            );
        }
    );
}


// ============================================================
// MÊS ANTERIOR
// ============================================================

if (previousMonth) {

    previousMonth.addEventListener(
        "click",
        () => {

            currentDate.setMonth(
                currentDate.getMonth() - 1
            );

            dayPanel.classList.add(
                "hidden"
            );

            renderCalendar();
        }
    );
}


// ============================================================
// PRÓXIMO MÊS
// ============================================================

if (nextMonth) {

    nextMonth.addEventListener(
        "click",
        () => {

            currentDate.setMonth(
                currentDate.getMonth() + 1
            );

            dayPanel.classList.add(
                "hidden"
            );

            renderCalendar();
        }
    );
}


// ============================================================
// HOJE
// ============================================================

if (todayButton) {

    todayButton.addEventListener(
        "click",
        () => {

            currentDate =
                new Date();

            dayPanel.classList.add(
                "hidden"
            );

            renderCalendar();
        }
    );
}


// ============================================================
// LOGIN
// ============================================================

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();

            const email =
                emailInput.value
                    .trim()
                    .toLowerCase();

            const password =
                passwordInput.value;

            loginMessage.textContent =
                "";

            loginButton.disabled =
                true;

            loginButton.textContent =
                "ENTRANDO...";

            let user;

            try {

                ({ user } = await api("login", {
                    method: "POST",
                    body: { email, senha: password }
                }));

            } catch (error) {

                console.error("Erro no login:", error);

                loginMessage.textContent =
                    error.status === 401
                        ? "E-mail ou senha incorretos."
                        : error.message;

                return;

            } finally {

                loginButton.disabled = false;
                loginButton.textContent = "ENTRAR";
            }

            await showApp(user);
        }
    );
}


// ============================================================
// MOSTRAR APLICAÇÃO
// ============================================================

async function showApp(
    user
) {

    if (!user) {

        showLogin();

        return;
    }

    currentProfile = user;

    loginScreen.classList.add(
        "hidden"
    );

    appScreen.classList.remove(
        "hidden"
    );

    renderCalendar();

    userName.textContent =
        currentProfile.nome ||
        currentProfile.email ||
        "";

    if (
        currentProfile.tipo_licenca ===
        "administrador"
    ) {

        userLicense.textContent =
            "Administrador";

        adminButton.classList.remove(
            "hidden"
        );

    } else {

        userLicense.textContent =
            "Licença Padrão";

        adminButton.classList.add(
            "hidden"
        );
    }

    await loadRdas();
}


// ============================================================
// MOSTRAR LOGIN
// ============================================================

function showLogin() {

    if (appScreen) {

        appScreen.classList.add(
            "hidden"
        );
    }

    if (loginScreen) {

        loginScreen.classList.remove(
            "hidden"
        );
    }

    if (userName) {

        userName.textContent =
            "";
    }

    if (userLicense) {

        userLicense.textContent =
            "";
    }

    if (adminButton) {

        adminButton.classList.add(
            "hidden"
        );
    }

    if (dayPanel) {

        dayPanel.classList.add(
            "hidden"
        );
    }

    currentProfile =
        null;

    rdas = [];

    if (calendar) {

        calendar.innerHTML =
            "";
    }
}


// ============================================================
// LOGOUT
// ============================================================

if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        async () => {

            try {

                await api("logout", { method: "POST" });

            } catch (error) {

                console.error(
                    "Erro ao sair:",
                    error
                );

                await showMessageModal(
                    "Erro",
                    "Não foi possível sair da conta.",
                    "error"
                );

                return;
            }

            showLogin();

            if (loginForm) {

                loginForm.reset();
            }
        }
    );
}


// ============================================================
// UPLOAD RDA COM PROGRESSO REAL
// ============================================================

async function uploadRda(
    event,
    dateString
) {

    if (operationInProgress) {

        return;
    }

    const file =
        event.target.files[0];

    if (!file) {

        return;
    }

    if (
        file.type !==
        "application/pdf"
    ) {

        event.target.value =
            "";

        await showMessageModal(
            "Arquivo inválido",
            "Por favor, selecione um arquivo <strong>PDF</strong>.",
            "error"
        );

        return;
    }

    const maxSize =
        20 *
        1024 *
        1024;

    if (
        file.size >
        maxSize
    ) {

        event.target.value =
            "";

        await showMessageModal(
            "Arquivo muito grande",
            "O arquivo não pode ter mais de <strong>20 MB</strong>.",
            "error"
        );

        return;
    }

    operationInProgress =
        true;

    const progress =
        createProgressModal(
            "Enviando RDA",
            `Preparando o envio do RDA de ${formatDateBR(
                dateString
            )}...`
        );

    try {

        progress.setProgress(
            5,
            "Verificando sessão..."
        );

        await api("me");

        progress.setProgress(
            10,
            "Verificando se o dia já possui RDA..."
        );

        const existing = await api("rdas");

        if (existing.some(rda => rda.data_rda === dateString)) {

            throw new Error(
                "Já existe um RDA cadastrado para este dia. O RDA não pode ser substituído."
            );
        }

        progress.setProgress(
            15,
            "Preparando o arquivo..."
        );

        const { uploadId, partes } =
            await uploadFileWithProgress(file, percent => {

                progress.setProgress(
                    15 + percent * 0.70,
                    `Enviando arquivo... ${Math.round(percent)}%`
                );
            });

        progress.setProgress(
            88,
            "Arquivo enviado. Registrando RDA no banco..."
        );

        await api("rdas", {
            method: "POST",
            body: {
                data_rda: dateString,
                nome_arquivo: file.name,
                uploadId,
                partes
            }
        });

        progress.setProgress(
            100,
            "RDA enviado com sucesso!"
        );

        progress.success(
            "Upload concluído."
        );

        await new Promise(
            resolve =>
                setTimeout(
                    resolve,
                    700
                )
        );

        progress.close();

        await loadRdas();

        const newRda =
            getRdaByDate(
                dateString
            );

        openDay(
            dateString,
            newRda
        );

    } catch (error) {

        console.error(
            "Erro ao enviar RDA:",
            error
        );

        progress.error(
            "Ocorreu um erro."
        );

        progress.setProgress(
            100,
            "Não foi possível concluir o envio."
        );

        await new Promise(
            resolve =>
                setTimeout(
                    resolve,
                    500
                )
        );

        progress.close();

        await showMessageModal(
            "Não foi possível enviar",
            escapeHtml(
                error.message ||
                error
            ),
            "error"
        );

    } finally {

        operationInProgress =
            false;

        event.target.value =
            "";
    }
}


// ============================================================
// UPLOAD COM PROGRESSO REAL
// ============================================================

async function uploadFileWithProgress(file, onProgress) {

    // O arquivo é enviado em partes por causa do limite de tamanho das Netlify Functions
    const partSize = 3 * 1024 * 1024;
    const partes = Math.ceil(file.size / partSize);
    const uploadId = crypto.randomUUID();

    for (let index = 0; index < partes; index++) {

        const start = index * partSize;
        const part = file.slice(start, start + partSize);

        await new Promise((resolve, reject) => {

            const xhr = new XMLHttpRequest();

            xhr.open("PUT", `/api/uploads/${uploadId}/${index}`, true);
            xhr.setRequestHeader("Content-Type", "application/octet-stream");

            xhr.upload.addEventListener("progress", event => {

                if (event.lengthComputable) {
                    onProgress(
                        (start + part.size * event.loaded / event.total) / file.size * 100
                    );
                }
            });

            xhr.addEventListener("load", () => {

                if (xhr.status >= 200 && xhr.status < 300) {
                    resolve();
                    return;
                }

                let message = "Não foi possível enviar o arquivo.";

                try {
                    message = JSON.parse(xhr.responseText).error || message;
                } catch {}

                reject(new Error(message));
            });

            xhr.addEventListener("error", () => reject(new Error("Erro de conexão durante o upload.")));
            xhr.addEventListener("abort", () => reject(new Error("O upload foi cancelado.")));

            xhr.send(part);
        });
    }

    onProgress(100);

    return { uploadId, partes };
}


// ============================================================
// BAIXAR SEMANA (PDF UNIFICADO)
// ============================================================

async function downloadWeek(
    dateStrings
) {

    if (operationInProgress) {

        return;
    }

    if (
        !Array.isArray(
            dateStrings
        ) ||
        dateStrings.length !==
            7
    ) {

        await showMessageModal(
            "Erro",
            "Semana inválida para download.",
            "error"
        );

        return;
    }

    const weekCells =
        dateStrings.map(
            dateString => ({
                dateString
            })
        );

    if (
        !isWeekComplete(
            weekCells
        )
    ) {

        await showMessageModal(
            "Semana incompleta",
            "Todos os dias da semana precisam ter RDA enviado para baixar o arquivo unificado.",
            "error"
        );

        return;
    }

    if (
        typeof PDFLib ===
            "undefined" ||
        !PDFLib.PDFDocument
    ) {

        await showMessageModal(
            "Erro",
            "Biblioteca de PDF não carregada. Recarregue a página e tente novamente.",
            "error"
        );

        return;
    }

    operationInProgress =
        true;

    const progress =
        createProgressModal(
            "Baixando semana",
            "Preparando download da semana..."
        );

    try {

        const {
            PDFDocument
        } = PDFLib;

        const mergedPdf =
            await PDFDocument.create();

        const totalDays =
            dateStrings.length;

        for (
            let index = 0;
            index <
            totalDays;
            index++
        ) {

            const dateString =
                dateStrings[
                    index
                ];

            const rda =
                getRdaByDate(
                    dateString
                );

            if (
                !rda ||
                !rda.caminho_arquivo
            ) {

                throw new Error(
                    `RDA não encontrado para ${formatDateBR(
                        dateString
                    )}.`
                );
            }

            const progressBase =
                5 +
                (
                    index /
                    totalDays
                ) * 85;

            progress.setProgress(
                progressBase,
                `Baixando RDA de ${formatDateBR(
                    dateString
                )}...`
            );

            const response =
                await fetch(
                    `/api/rdas/${rda.caminho_arquivo}/arquivo`
                );

            if (
                !response.ok
            ) {

                throw new Error(
                    `Falha ao baixar o RDA de ${formatDateBR(
                        dateString
                    )}.`
                );
            }

            const pdfBytes =
                await response.arrayBuffer();

            const sourcePdf =
                await PDFDocument.load(
                    pdfBytes
                );

            const pageIndices =
                sourcePdf.getPageIndices();

            const copiedPages =
                await mergedPdf.copyPages(
                    sourcePdf,
                    pageIndices
                );

            copiedPages.forEach(
                page => {

                    mergedPdf.addPage(
                        page
                    );
                }
            );
        }

        progress.setProgress(
            92,
            "Gerando PDF unificado..."
        );

        const mergedBytes =
            await mergedPdf.save();

        const blob =
            new Blob(
                [mergedBytes],
                {
                    type:
                        "application/pdf"
                }
            );

        const blobUrl =
            URL.createObjectURL(
                blob
            );

        const link =
            document.createElement(
                "a"
            );

        link.href =
            blobUrl;

        link.download =
            `RDA_semana_${dateStrings[0]}_a_${dateStrings[6]}.pdf`;

        document.body.appendChild(
            link
        );

        link.click();

        link.remove();

        URL.revokeObjectURL(
            blobUrl
        );

        progress.setProgress(
            100,
            "Download concluído!"
        );

        progress.success(
            "PDF da semana gerado."
        );

        await new Promise(
            resolve =>
                setTimeout(
                    resolve,
                    700
                )
        );

        progress.close();

    } catch (error) {

        console.error(
            "Erro ao baixar semana:",
            error
        );

        progress.error(
            "Não foi possível concluir."
        );

        progress.setProgress(
            100,
            "Erro ao gerar o PDF da semana."
        );

        await new Promise(
            resolve =>
                setTimeout(
                    resolve,
                    500
                )
        );

        progress.close();

        await showMessageModal(
            "Erro ao baixar semana",
            escapeHtml(
                error.message ||
                error
            ),
            "error"
        );

    } finally {

        operationInProgress =
            false;
    }
}


// ============================================================
// DOWNLOAD RDA
// ============================================================

async function downloadRda(
    filePath
) {

    try {

        if (!filePath) {

            throw new Error(
                "Caminho do arquivo não encontrado."
            );
        }

        window.open(
            `/api/rdas/${filePath}/arquivo`,
            "_blank"
        );

    } catch (error) {

        console.error(
            "Erro ao baixar RDA:",
            error
        );

        await showMessageModal(
            "Erro ao baixar",
            escapeHtml(
                error.message ||
                error
            ),
            "error"
        );
    }
}


// ============================================================
// EXCLUIR RDA
// ============================================================

async function deleteRda(
    rdaId,
    filePath,
    dateString
) {

    if (operationInProgress) {

        return;
    }

    if (!isAdmin()) {

        await showMessageModal(
            "Acesso negado",
            "Apenas administradores podem excluir RDAs.",
            "error"
        );

        return;
    }

    const confirmation =
        await showConfirmModal(
            "Excluir RDA",
            `
                <p>
                    Tem certeza que deseja excluir o RDA
                    do dia
                    <strong>
                        ${formatDateBR(
                            dateString
                        )}
                    </strong>?
                </p>

                <p
                    style="
                        margin-top: 10px;
                        color: #ff7070;
                    "
                >
                    Essa ação não poderá ser desfeita.
                </p>
            `,
            "Excluir RDA",
            "Cancelar"
        );

    if (!confirmation) {

        return;
    }

    operationInProgress =
        true;

    const progress =
        createProgressModal(
            "Excluindo RDA",
            "Preparando exclusão..."
        );

    try {

        progress.setProgress(
            10,
            "Verificando sessão..."
        );

        await api("me");

        progress.setProgress(
            25,
            "Excluindo arquivo do Storage..."
        );

        await api(`rdas/${filePath}`, { method: "DELETE" });

        progress.setProgress(
            85,
            "Atualizando calendário..."
        );

        rdas =
            rdas.filter(
                rda =>
                    String(
                        rda.id
                    ) !==
                    String(
                        rdaId
                    )
            );

        renderCalendar();

        dayPanel.classList.add(
            "hidden"
        );

        dayContent.innerHTML =
            "";

        await loadRdas();

        progress.setProgress(
            100,
            "RDA excluído com sucesso!"
        );

        progress.success(
            "Exclusão concluída."
        );

        await new Promise(
            resolve =>
                setTimeout(
                    resolve,
                    700
                )
        );

        progress.close();

        await showMessageModal(
            "RDA excluído",
            `
                O RDA do dia
                <strong>
                    ${formatDateBR(
                        dateString
                    )}
                </strong>
                foi excluído com sucesso.
            `,
            "success"
        );

    } catch (error) {

        console.error(
            "Erro ao excluir RDA:",
            error
        );

        await loadRdas();

        progress.error(
            "Não foi possível concluir a exclusão."
        );

        progress.setProgress(
            100,
            "A operação encontrou um erro."
        );

        await new Promise(
            resolve =>
                setTimeout(
                    resolve,
                    500
                )
        );

        progress.close();

        await showMessageModal(
            "Não foi possível excluir",
            escapeHtml(
                error.message ||
                error
            ),
            "error"
        );

    } finally {

        operationInProgress =
            false;
    }
}


// ============================================================
// EXPOR FUNÇÕES PARA OS BOTÕES INLINE
// ============================================================

window.uploadRda =
    uploadRda;

window.downloadRda =
    downloadRda;

window.deleteRda =
    deleteRda;

window.downloadWeek =
    downloadWeek;


// ============================================================
// VERIFICAR SESSÃO
// ============================================================

async function checkSession() {

    try {

        const { user } = await api("me");

        await showApp(user);

    } catch {

        showLogin();
    }
}


// Ao voltar para a aba, detecta logout feito em outra aba
document.addEventListener("visibilitychange", () => {

    if (document.visibilityState === "visible" && currentProfile) {

        api("me").catch(error => {

            if (error.status === 401) {
                showLogin();
            }
        });
    }
});


// ============================================================
// INICIAR SISTEMA
// ============================================================

createModalStyles();

checkSession();

// Fechar a janela do dia: clique fora ou tecla Esc
document.getElementById("dayBackdrop").addEventListener("click", () => dayPanel.classList.add("hidden"));

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !operationInProgress) {
        dayPanel.classList.add("hidden");
    }
});

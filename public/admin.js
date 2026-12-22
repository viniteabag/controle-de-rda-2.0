// ============================================================
// ELEMENTOS
// ============================================================

const loadingScreen =
    document.getElementById("loadingScreen");

const adminScreen =
    document.getElementById("adminScreen");

const userName =
    document.getElementById("userName");

const userLicense =
    document.getElementById("userLicense");

const logoutButton =
    document.getElementById("logoutButton");

const createUserForm =
    document.getElementById("createUserForm");

const createUserButton =
    document.getElementById("createUserButton");

const createUserMessage =
    document.getElementById("createUserMessage");

const usersList =
    document.getElementById("usersList");

const refreshUsersButton =
    document.getElementById("refreshUsersButton");


// ============================================================
// VARIÁVEIS
// ============================================================

let currentProfile =
    null;


// ============================================================
// MODAIS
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


        .rda-modal-success {

            color: #56d98b;

        }


        .rda-modal-error {

            color: #ff7070;

        }


        .rda-modal-info {

            color: #55b9ff;

        }

    `;

    document.head.appendChild(
        style
    );
}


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


// ============================================================
// PERFIL
// ============================================================

function isAdmin() {

    return (
        currentProfile &&
        currentProfile.tipo_licenca ===
            "administrador"
    );
}


// ============================================================
// LISTAR USUÁRIOS
// ============================================================

async function loadUsers() {

    if (!isAdmin()) {

        return;
    }

    usersList.innerHTML = `

        <div class="loading-users">
            Carregando usuários...
        </div>

    `;

    let data;

    try {

        data = await api("users");

    } catch (error) {

        console.error("Erro ao carregar usuários:", error);

        usersList.innerHTML = `
            <div class="loading-users">
                ${escapeHtml(
                    error.status === 403
                        ? "Você não tem permissão para listar usuários."
                        : "Não foi possível carregar os usuários."
                )}
            </div>
        `;

        return;
    }

    if (
        !data ||
        data.length === 0
    ) {

        usersList.innerHTML = `

            <div class="loading-users">
                Nenhum usuário cadastrado.
            </div>

        `;

        return;
    }

    usersList.innerHTML =
        data.map(
            user => {

                const admin =
                    user.tipo_licenca ===
                    "administrador";

                return `

                    <div class="user-row">

                        <div class="user-row-main">

                            <div class="user-row-name">

                                ${escapeHtml(
                                    user.nome
                                )}

                            </div>

                            <div class="user-row-email">

                                ${escapeHtml(
                                    user.email
                                )}

                            </div>

                        </div>

                        <span
                            class="license-badge ${
                                admin
                                    ? "admin"
                                    : "standard"
                            }"
                        >

                            ${
                                admin
                                    ? "ADMINISTRADOR"
                                    : "PADRÃO"
                            }

                        </span>

                    </div>

                `;
            }
        ).join("");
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

                window.location.href = "index.html";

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

                }

        }
    );
}


// ============================================================
// ATUALIZAR USUÁRIOS
// ============================================================

if (refreshUsersButton) {

    refreshUsersButton.addEventListener(
        "click",
        async () => {

            await loadUsers();
        }
    );
}


// ============================================================
// CADASTRAR USUÁRIO
// ============================================================

if (createUserForm) {

    createUserForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();

            if (!isAdmin()) {

                await showMessageModal(
                    "Acesso negado",
                    "Apenas administradores podem cadastrar usuários.",
                    "error"
                );

                return;
            }

            const nameInput =
                document.getElementById(
                    "newUserName"
                );

            const emailInputNew =
                document.getElementById(
                    "newUserEmail"
                );

            const passwordInputNew =
                document.getElementById(
                    "newUserPassword"
                );

            const licenseInput =
                document.getElementById(
                    "newUserLicense"
                );

            const name =
                nameInput.value.trim();

            const email =
                emailInputNew.value
                    .trim()
                    .toLowerCase();

            const password =
                passwordInputNew.value;

            const license =
                licenseInput.value;

            createUserMessage.textContent =
                "";

            createUserMessage.className =
                "admin-message";

            createUserButton.disabled =
                true;

            createUserButton.textContent =
                "CADASTRANDO...";

            try {

                await api("users", {
                    method: "POST",
                    body: {
                        nome: name,
                        email: email,
                        senha: password,
                        tipo_licenca: license
                    }
                });

                createUserMessage.textContent =
                    "Usuário cadastrado com sucesso!";

                createUserMessage.classList.add(
                    "success"
                );

                createUserForm.reset();

                await loadUsers();

            } catch (error) {

                console.error(
                    "Erro ao cadastrar usuário:",
                    error
                );

                createUserMessage.textContent =
                    error.message ||
                    "Não foi possível cadastrar o usuário.";

                createUserMessage.classList.add(
                    "error"
                );

            } finally {

                createUserButton.disabled =
                    false;

                createUserButton.textContent =
                    "CADASTRAR USUÁRIO";
            }
        }
    );
}


// ============================================================
// VERIFICAR ACESSO
// ============================================================

async function checkAccess() {

    try {

        ({ user: currentProfile } = await api("me"));

    } catch {

        window.location.href = "index.html";

        return;
    }

    if (
        !currentProfile ||
        !isAdmin()
    ) {

        await showMessageModal(
            "Acesso negado",
            "Apenas administradores podem acessar esta página.",
            "error"
        );

        window.location.href =
            "index.html";

        return;
    }

    loadingScreen.classList.add(
        "hidden"
    );

    adminScreen.classList.remove(
        "hidden"
    );

    userName.textContent =
        currentProfile.nome ||
        currentProfile.email ||
        "";

    userLicense.textContent =
        "Administrador";

    await loadUsers();
}


// ============================================================
// INICIAR
// ============================================================

createModalStyles();

checkAccess();

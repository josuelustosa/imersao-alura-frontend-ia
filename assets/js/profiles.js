const PROFILES_DATA = [
    {
        id: 1,
        name: "Octocat do GitHub",
        src: "./assets/images/perfil-1.png"
    },
    {
        id: 2,
        name: "Lux do Linux",
        src: "./assets/images/perfil-2.png"
    },
    {
        id: 3,
        name: "Moby Dock do Docker",
        src: "./assets/images/perfil-3.png"
    },
    {
        id: 4,
        name: "elePHPant do PHP",
        src: "./assets/images/perfil-4.png"
    },
    {
        id: 5,
        name: "Gopher do Golang",
        src: "./assets/images/perfil-5.png"
    },
];

const profilesList = document.getElementById("profiles-list");

const listProfiles = PROFILES_DATA.map((item, index) => {
    const profileNumber = item.id ?? index + 1;

    return `
        <li class="profile">
            <article>
                <figure>
                    <img
                        src="${item.src}"
                        alt="Perfil ${profileNumber} - Mascote ${item.name}"
                        title="Perfil ${profileNumber} - Mascote ${item.name}"
                    >
                    <figcaption>${item.name}</figcaption>
                </figure>
            </article>
        </li>
    `;
});

if (profilesList) {
    profilesList.innerHTML = listProfiles.join("");
}

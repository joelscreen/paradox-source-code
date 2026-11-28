const delete_button = document.getElementById("delete");

delete_button.addEventListener('click', async function () {
    var confirmation = prompt("Are you sure you want to delete the repository (Y/N)?").toLowerCase();

    if (confirmation == "y") {
        const response = await fetch("/delete");

        if (response.ok == false) {
            console.log("An error has occured!")
            return;
        }

        window.location.reload();
    }
})

const files = document.getElementById("files");
const readme = document.getElementById("readme");

window.addEventListener('load', async function () {
    const response = await fetch("/is-deleted");

    if (response.ok == false) {
        console.log("An error has occured!")
        return;
    }

    const data = await response.json();

    console.log(data[0])

    if (data[0].deleted == false) {
        files.innerHTML = `
            <i class="fa-duotone fa-solid fa-folder"></i> archives <br>
            <i class="fa-duotone fa-solid fa-folder"></i> assets <br>
            <i class="fa-duotone fa-solid fa-folder"></i> bin <br>
            <i class="fa-duotone fa-solid fa-folder"></i> build <br>
            <i class="fa-duotone fa-solid fa-folder"></i> cache <br>
            <i class="fa-duotone fa-solid fa-folder"></i> config <br>
            <i class="fa-duotone fa-solid fa-folder"></i> core <br>
            <i class="fa-duotone fa-solid fa-folder"></i> data <br>
            <i class="fa-duotone fa-solid fa-folder"></i> include <br>
            <i class="fa-duotone fa-solid fa-folder"></i> libs <br>
            <i class="fa-duotone fa-solid fa-folder"></i> resources <br>
            <i class="fa-duotone fa-solid fa-folder"></i> src <br>
            <i class="fa-duotone fa-solid fa-folder"></i> tests <br>
            <i class="fa-regular fa-file"></i> CHANGELOG.md <br>
            <i class="fa-regular fa-file"></i> .gitignore <br>
            <i class="fa-regular fa-file"></i> Makefile <br>
            <i class="fa-regular fa-file"></i> README.md
        `

        readme.innerHTML = `
            <h1 style="font-size: 45px;">Paradox Source Code</h1>
            <span style="font-size: 30px;"><i class="fa-solid fa-code-branch"></i> MAIN:</span>
            <p style="margin-left: 50px;">
                status: ACTIVE <br>
                <br>
                created: 1/1/1980 <br>
                last-updated: 28/3/2000 <br>
                <br>
                project id: P-00354 <br>
                version: 10.0.0 <br>
                license: proprietary <br>
                developer: NULL <br>
                organization: NULL <br>
                language: C <br>
                framework: PARADOX <br>
                platform: cross-platform <br>
                access: restricted <br>
                build: make<br>
                size: 658.34GB <br>
            </p>
        `
    }
})

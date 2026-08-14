const Menu = {

    render(data) {

        const content =
            document.getElementById('window-content');

        content.innerHTML = `

            <div class="menu">

                <button
                    class="menu-button"
                    onclick="Menu.openInventory()"
                >
                    Inventário
                </button>

                <button
                    class="menu-button"
                    onclick="Menu.openShop()"
                >
                    Loja
                </button>

                <button
                    class="menu-button"
                    onclick="Menu.openCharacter()"
                >
                    Personagem
                </button>

            </div>

        `;

    },


    openInventory() {

        App.open('inventory', {
            title: 'Inventário',
            items: []
        });

    },


    openShop() {

        App.open('shop', {
            title: 'Loja',
            items: []
        });

    },


    openCharacter() {

        App.open('character', {
            title: 'Personagem'
        });

    }

};
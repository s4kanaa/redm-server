const App = {

    interface: null,

    title: null,

    content: null,

    currentPage: null,


    init() {

        this.interface =
            document.getElementById('interface');

        this.title =
            document.getElementById('window-title');

        this.content =
            document.getElementById('window-content');

        document
            .getElementById('close-button')
            .addEventListener(
                'click',
                () => this.close()
            );

        window.addEventListener(
            'message',
            (event) => this.handleMessage(event.data)
        );

        NUI.send('ready');

    },


    handleMessage(message) {

        switch (message.action) {

            case 'open':
                this.open(
                    message.page,
                    message.data
                );
                break;

            case 'close':
                this.close();
                break;

            case 'hud:update':
                HUD.update(message.data);
                break;

        }

    },


    open(page, data = {}) {

        this.currentPage = page;

        this.interface.classList.remove('hidden');

        this.title.textContent =
            data.title || 'RedM';

        this.content.innerHTML = '';

        switch (page) {

            case 'menu':
                Menu.render(data);
                break;

            case 'inventory':
                Inventory.render(data);
                break;

            case 'shop':
                Shop.render(data);
                break;

            case 'character':
                Character.render(data);
                break;

            default:

                this.content.innerHTML =
                    '<p>Interface não encontrada.</p>';

        }

    },


    close() {

        this.interface.classList.add('hidden');

        this.currentPage = null;

        NUI.send('close');

    }

};


document.addEventListener(
    'DOMContentLoaded',
    () => App.init()
);
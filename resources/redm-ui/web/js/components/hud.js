const HUD = {

    update(data) {

        if (typeof data.health !== 'undefined') {

            const health =
                Math.max(
                    0,
                    Math.min(100, data.health)
                );

            document
                .getElementById('health-bar')
                .style.width = `${health}%`;

            document
                .getElementById('health-value')
                .textContent = health;

        }

    }

};
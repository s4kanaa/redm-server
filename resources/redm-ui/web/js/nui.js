const NUI = {

    async send(event, data = {}) {

        const response = await fetch(
            `https://${GetParentResourceName()}/${event}`,
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify(data)
            }
        );

        return response.json();
    }

};
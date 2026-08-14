RegisterCommand(Config.Commands.menu, function()

    UI.Open('menu', {
        title = 'Menu',
        subtitle = 'RedM'
    })

end, false)


RegisterCommand(Config.Commands.inventory, function()

    UI.Open('inventory', {
        title = 'Inventário',
        items = {}
    })

end, false)


RegisterCommand(Config.Commands.shop, function()

    UI.Open('shop', {
        title = 'Loja',
        items = {}
    })

end, false)


RegisterCommand(Config.Commands.character, function()

    UI.Open('character', {
        title = 'Personagem'
    })

end, false)
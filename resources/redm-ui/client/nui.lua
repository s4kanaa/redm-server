local UI = {}

UI.Open = function(page, data)
    SetNuiFocus(true, true)

    SendNUIMessage({
        action = 'open',
        page = page,
        data = data or {}
    })
end

UI.Close = function()
    SetNuiFocus(false, false)

    SendNUIMessage({
        action = 'close'
    })
end

UI.Send = function(action, data)
    SendNUIMessage({
        action = action,
        data = data or {}
    })
end

UI.SetFocus = function(state)
    SetNuiFocus(state, state)
end

exports('OpenUI', UI.Open)
exports('CloseUI', UI.Close)
exports('SendUIMessage', UI.Send)

RegisterNUICallback('close', function(_, cb)
    UI.Close()

    cb({
        success = true
    })
end)

RegisterNUICallback('ready', function(_, cb)

    if Config.Debug then
        print('[redm-ui] NUI ready')
    end

    cb({
        success = true
    })
end)
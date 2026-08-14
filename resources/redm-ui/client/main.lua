CreateThread(function()

    while true do

        local sleep = 1000

        if Config.HUD.enabled then

            sleep = Config.HUD.updateInterval

            local playerPed = PlayerPedId()

            if DoesEntityExist(playerPed) then

                local health = GetEntityHealth(playerPed)
                local maxHealth = GetEntityMaxHealth(playerPed)

                local healthPercent = 0

                if maxHealth > 0 then
                    healthPercent = math.floor(
                        (health / maxHealth) * 100
                    )
                end

                SendNUIMessage({
                    action = 'hud:update',
                    data = {
                        health = healthPercent
                    }
                })
            end
        end

        Wait(sleep)
    end
end)
isOpen = false

-- [ Commands ] ---

RegisterCommand('toggleui', function()
    isOpen = not isOpen
    SendNUIMessage({ action = isOpen and 'open' or 'close' })
    SetNuiFocus(isOpen, isOpen)
end)

-- [ NUI Callbacks ] ---

RegisterNUICallback('CloseUI', function(data, cb)
    isOpen = false
    SetNuiFocus(false, false)
    cb('ok')
end)
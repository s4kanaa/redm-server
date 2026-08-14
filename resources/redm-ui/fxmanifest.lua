fx_version 'cerulean'
game 'rdr3'

author 'RedM Developer'
description 'Professional RedM UI Framework'
version '1.0.0'

lua54 'yes'

ui_page 'web/index.html'

files {
    'web/index.html',

    'web/css/*.css',

    'web/js/*.js',
    'web/js/components/*.js',

    'web/assets/**/*'
}

shared_scripts {
    'config/config.lua',
    'shared/utils.lua'
}

client_scripts {
    'client/main.lua',
    'client/nui.lua',
    'client/commands.lua'
}

server_scripts {
    'server/main.lua'
}
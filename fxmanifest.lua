fx_version 'cerulean'
game 'gta5'

author "mbvanderleest"
description "React + Tailwind Starter Kit"
version '1.0.0'

lua54 'yes'

ui_page 'web/build/index.html'

client_scripts {
    'client/**/*.lua'
}

server_scripts {
    'server/**/*.lua'
}

files {
    'web/build/index.html',
    'web/build/**/*'
}
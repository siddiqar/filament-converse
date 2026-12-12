<?php

declare(strict_types=1);

return [
    /*
    |--------------------------------------------------------------------------
    | Converse Bot and Connection
    |--------------------------------------------------------------------------
    |
    | The package renders the Converse web driver for the bot named here on the
    | given connection. The application must set `bot`; `connection` defaults
    | to Converse's built-in `web` connection.
    |
    */

    'bot' => env('FILAMENT_CONVERSE_BOT'),

    'connection' => env('FILAMENT_CONVERSE_CONNECTION', 'web'),

    /*
    |--------------------------------------------------------------------------
    | Standalone Assistant Page
    |--------------------------------------------------------------------------
    |
    | The page registers through FilamentConversePlugin. The application
    | overrides these values to match its own assistant branding.
    |
    */

    'assistant' => [
        'title' => 'Asisten',
        'navigation_label' => 'Asisten',
        'thread_limit' => 50,
        'placeholder' => 'Tulis pertanyaan Anda...',
    ],

    /*
    |--------------------------------------------------------------------------
    | Chat Island
    |--------------------------------------------------------------------------
    |
    | Copy and prompts shared by the standalone page and the inbox panel. The
    | suggestions are plain strings; quick commands and commands are arrays of
    | `{command|name, args?, label|description}` entries supplied by the
    | application's own command catalogue.
    |
    */

    'chat' => [
        'title' => 'Asisten',
        'empty_copy' => 'Tanyakan apa saja. Tindakan yang mengubah data akan meminta persetujuan Anda.',
        'suggestions' => [],
        'quick_commands' => [],
        'commands' => [],
    ],

    /*
    |--------------------------------------------------------------------------
    | Inbox Assistant Panel
    |--------------------------------------------------------------------------
    |
    | `siddiqar/filament-gowa` renders the panel at this hook. The panel keeps
    | one thread per customer conversation, user, and tenant.
    |
    */

    'inbox' => [
        'hook' => 'filament-gowa::inbox.assistant-panel',
        'title' => 'Asisten',
        'placeholder' => 'Tanyakan tentang percakapan ini...',
    ],

    /*
    |--------------------------------------------------------------------------
    | Telegram Linking
    |--------------------------------------------------------------------------
    |
    | The assistant page can offer a one-time link code for a linkable Converse
    | connection. Disable it when the application does not use Telegram.
    |
    */

    'telegram' => [
        'enabled' => true,
        'connection' => 'telegram',
        'label' => 'Hubungkan Telegram',
    ],
];

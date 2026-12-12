<div class="fi-prose" style="display: grid; gap: 0.75rem;">
    @if ($link === null || $link->url() === null)
        <p>
            Bot Telegram belum dikonfigurasi pada server ini. Hubungi admin Platform untuk mengisi
            <code>TELEGRAM_BOT_TOKEN</code> dan <code>TELEGRAM_BOT_USERNAME</code>.
        </p>
    @else
        <p>
            Buka tautan berikut di Telegram, lalu tekan <strong>Start</strong>. Tautan ini hanya untuk akun Anda
            dan akan menautkan identitas Telegram ke pengguna yang sedang masuk.
        </p>

        <p>
            <a href="{{ $link->url() }}" target="_blank" rel="noopener noreferrer">
                {{ $link->url() }}
            </a>
        </p>

        <p style="color: var(--warning-700);">
            Tautan berlaku sampai
            {{ $link->expiresAt()->timezone('Asia/Jakarta')->translatedFormat('d F Y H:i') }} WIB.
            Jangan bagikan tautan ini ke orang lain.
        </p>
    @endif
</div>

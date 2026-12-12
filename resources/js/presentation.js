import { toolTitle } from '@laravel/converse-vue';

const TOOL_LABELS = {
    calculate_product_price: 'Hitung harga produk',
    check_availability: 'Periksa ketersediaan unit',
    check_available_offers: 'Periksa penawaran tersedia',
    check_driver_sim_validity: 'Periksa masa berlaku SIM',
    describeDataRequirements: 'Periksa kebutuhan data',
    find_tools: 'Cari kemampuan asisten',
    find_tenant_parties: 'Cari pelanggan atau pemasok',
    get_balance_sheet: 'Lihat neraca',
    get_cash_flow_summary: 'Lihat arus kas',
    get_conversation_messages: 'Lihat percakapan',
    get_driver_detail: 'Lihat detail driver',
    get_income_statement: 'Lihat laba rugi',
    get_investor_detail: 'Lihat detail investor',
    get_invoice_detail: 'Lihat detail tagihan',
    get_order_detail: 'Lihat detail order',
    get_product_detail: 'Lihat detail produk',
    get_rental_detail_and_checklist: 'Lihat detail rental dan checklist',
    get_rental_policy: 'Lihat kebijakan rental',
    get_subscription_and_quotas: 'Lihat langganan dan kuota',
    get_tenant_settings: 'Lihat pengaturan perusahaan',
    get_trial_balance: 'Lihat neraca saldo',
    get_user_guide: 'Lihat panduan pengguna',
    get_vehicle_cost_policy: 'Lihat kebijakan biaya unit',
    get_vehicle_detail: 'Lihat detail unit',
    get_vehicle_investment_summary: 'Lihat ringkasan investasi unit',
    list_budgets: 'Daftar anggaran',
    list_cash_advances: 'Daftar kasbon',
    list_conversations: 'Daftar percakapan',
    list_damage_claims: 'Daftar klaim kerusakan',
    list_documents: 'Daftar dokumen',
    list_drivers: 'Daftar driver',
    list_expenses: 'Daftar pengeluaran',
    list_investment_contracts: 'Daftar kontrak investasi',
    list_investor_statements: 'Daftar statement investor',
    list_investors: 'Daftar investor',
    list_invoices: 'Daftar tagihan',
    list_maintenance_records: 'Daftar catatan perawatan',
    list_maintenance_schedules: 'Daftar jadwal perawatan',
    list_marketing_agents: 'Daftar agen pemasaran',
    list_marketing_commissions: 'Daftar komisi pemasaran',
    list_marketing_statements: 'Daftar statement pemasaran',
    list_open_incidents: 'Daftar insiden terbuka',
    list_orders: 'Daftar order',
    list_partner_catalog: 'Daftar katalog partner',
    list_partnerships: 'Daftar kemitraan',
    list_payables: 'Daftar utang',
    list_payments: 'Daftar pembayaran',
    list_pending_payment_verifications: 'Daftar verifikasi pembayaran',
    list_posting_exceptions: 'Daftar pengecualian posting',
    list_products: 'Daftar produk',
    list_profit_sharing_templates: 'Daftar template bagi hasil',
    list_rentals: 'Daftar rental',
    list_setoran_activity: 'Daftar aktivitas setoran',
    list_supply_orders: 'Daftar pesanan pasokan',
    list_vehicle_damages: 'Daftar kerusakan unit',
    list_vehicles: 'Daftar armada',
    propose_apply_invoice_credit: 'Usulkan kredit tagihan',
    propose_assign_vehicle_or_driver: 'Usulkan alokasi unit dan driver',
    propose_begin_rental_return: 'Usulkan proses pengembalian unit',
    propose_cash_advance: 'Usulkan kasbon',
    propose_complete_order: 'Usulkan selesaikan order',
    propose_confirm_with_payment_skip: 'Usulkan konfirmasi tanpa pembayaran',
    propose_contact_external_partner: 'Usulkan hubungi partner',
    propose_create_availability_block: 'Usulkan blokir jadwal unit',
    propose_create_draft_order: 'Usulkan draft order',
    propose_create_maintenance_record: 'Usulkan catat perawatan',
    propose_create_vehicle: 'Usulkan tambah unit armada',
    propose_disbursement: 'Usulkan pencairan',
    propose_expense: 'Usulkan catat pengeluaran',
    propose_expense_decision: 'Usulkan keputusan pengeluaran',
    propose_extend_rental: 'Usulkan perpanjang rental',
    propose_finalize_order_and_issue_invoice: 'Usulkan finalisasi order dan tagihan',
    propose_issue_invoice: 'Usulkan terbitkan tagihan',
    propose_lock_rental_vehicle: 'Usulkan kunci unit rental',
    propose_prepare_rental_handover: 'Usulkan siapkan serah terima',
    propose_record_damage_claim: 'Usulkan catat klaim kerusakan',
    propose_record_manual_payment: 'Usulkan catat pembayaran',
    propose_record_partner_unit: 'Usulkan catat unit partner',
    propose_send_invoice_with_due_date: 'Usulkan kirim tagihan',
    propose_send_message: 'Usulkan kirim pesan',
    propose_send_order_offer: 'Usulkan kirim penawaran',
    propose_split_draft_invoice: 'Usulkan pecah draft tagihan',
    propose_start_soft_hold: 'Usulkan soft hold',
    propose_swap_vehicle_or_driver: 'Usulkan tukar unit atau driver',
    propose_switch_rental_to_partner: 'Usulkan alihkan rental ke partner',
    propose_update_rental_policy: 'Usulkan ubah kebijakan rental',
    search_user_guides: 'Cari panduan',
};

const STATE_LABELS = {
    running: 'Berjalan',
    complete: 'Selesai',
    error: 'Gagal',
    denied: 'Ditolak',
    awaiting_approval: 'Menunggu persetujuan',
    approval_responded: 'Menunggu hasil',
};

const ARGUMENT_LABELS = {
    amount: 'Nominal',
    blacklist_mode: 'Mode blacklist',
    body_type: 'Jenis bodi',
    brand_name: 'Merek',
    channel: 'Kanal',
    color: 'Warna',
    customer_id: 'Pelanggan',
    customer_name: 'Pelanggan',
    date: 'Tanggal',
    date_from: 'Dari tanggal',
    date_to: 'Sampai tanggal',
    driver_id: 'Driver',
    drivetrain: 'Penggerak',
    due_at: 'Jatuh tempo',
    due_date: 'Jatuh tempo',
    duration_days: 'Durasi (hari)',
    ends_at: 'Selesai',
    fuel_level: 'Level bahan bakar (%)',
    fuel_type: 'Bahan bakar',
    gates: 'Aturan',
    items: 'Item',
    invoice_id: 'Tagihan',
    invoice_ids: 'Daftar tagihan',
    manufacture_year: 'Tahun pembuatan',
    message: 'Pesan',
    method: 'Metode pembayaran',
    model_name: 'Model',
    nickname: 'Nama panggilan',
    notes: 'Catatan',
    odometer: 'Odometer (km)',
    order_id: 'Order',
    ownership_type: 'Kepemilikan',
    party_id: 'Pelanggan',
    period: 'Periode',
    plate_number: 'Nomor polisi',
    preset: 'Preset kebijakan',
    quantity: 'Jumlah',
    reason: 'Alasan',
    reference: 'Referensi',
    rental_id: 'Rental',
    seat_capacity: 'Kapasitas kursi',
    start_date: 'Tanggal mulai',
    starts_at: 'Mulai',
    status: 'Status',
    tenant_id: 'Perusahaan',
    transmission: 'Transmisi',
    variant: 'Varian',
    vehicle_id: 'Unit armada',
    vehicle_ids: 'Daftar unit armada',
};

const VALUE_LABELS = {
    active: 'Aktif',
    advisory_only: 'Hanya saran',
    automatic: 'Otomatis',
    available: 'Tersedia',
    both: 'Keduanya',
    cancelled: 'Dibatalkan',
    cash: 'Tunai',
    completed: 'Selesai',
    custom: 'Kustom',
    direct: 'Langsung',
    disabled: 'Nonaktif',
    draft: 'Draf',
    hard_block: 'Blokir penuh',
    investor_owned: 'Milik investor',
    maintenance: 'Perawatan',
    manual: 'Manual',
    on_rent: 'Sedang disewa',
    override_with_reason: 'Bisa dibuka dengan alasan',
    partner: 'Mitra',
    partner_owned: 'Milik mitra',
    required: 'Wajib',
    recommended: 'Disarankan',
    rent: 'Disewa',
    streamlined: 'Ringkas',
    strict_standard: 'Standar ketat',
    tenant: 'Perusahaan',
    tenant_owned: 'Milik perusahaan',
    transfer: 'Transfer',
    unpaid: 'Belum lunas',
};

export function toolLabel(name) {
    return TOOL_LABELS[name] ?? toolTitle(String(name ?? 'Aktivitas asisten'));
}

export function stateLabel(state) {
    return STATE_LABELS[state] ?? String(state ?? '').replaceAll('_', ' ');
}

export function argumentLabel(key) {
    if (ARGUMENT_LABELS[key]) {
        return ARGUMENT_LABELS[key];
    }

    const words = String(key).replace(/_id$/, '').replaceAll('_', ' ').trim();

    return words === '' ? 'Keterangan' : words.charAt(0).toUpperCase() + words.slice(1);
}

export function formatValue(key, value) {
    if (value === null || value === undefined || value === '') {
        return '—';
    }

    if (typeof value === 'boolean') {
        return value ? 'Ya' : 'Tidak';
    }

    if (Array.isArray(value)) {
        return value.map((item) => formatValue(key, item)).join(', ');
    }

    if (typeof value === 'object') {
        return Object.entries(value)
            .map(([nestedKey, nestedValue]) => `${argumentLabel(nestedKey)}: ${formatValue(nestedKey, nestedValue)}`)
            .join(' · ');
    }

    if (typeof value === 'number') {
        return /amount|nominal|price|total/i.test(key) ? formatMoney(value) : new Intl.NumberFormat('id-ID').format(value);
    }

    const text = String(value).trim();

    if (VALUE_LABELS[text]) {
        return VALUE_LABELS[text];
    }

    if (/amount|nominal|price|total/i.test(key) && /^\d+(?:[.,]\d+)?$/.test(text)) {
        return formatMoney(Number(text.replace(',', '.')));
    }

    if (/^\d{4}-\d{2}-\d{2}(?:T|\s|$)/.test(text)) {
        const date = new Date(text.replace(' ', 'T'));

        if (! Number.isNaN(date.getTime())) {
            return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(date);
        }
    }

    return text;
}

/**
 * Flatten an arguments object into readable label/value rows.
 */
export function argumentRows(argumentsValue) {
    if (! argumentsValue || typeof argumentsValue !== 'object' || Array.isArray(argumentsValue)) {
        return [];
    }

    return Object.entries(argumentsValue)
        .filter(([, value]) => value !== null && value !== undefined && value !== '')
        .map(([key, value]) => ({
            key,
            label: argumentLabel(key),
            value: formatValue(key, value),
        }));
}

export function formatMoney(value) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(value);
}

export function formatJson(value) {
    if (typeof value === 'string') {
        const trimmed = value.trim();

        if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
            try {
                return JSON.stringify(JSON.parse(trimmed), null, 2);
            } catch {
                return value;
            }
        }

        return value;
    }

    try {
        return JSON.stringify(value, null, 2);
    } catch {
        return String(value);
    }
}

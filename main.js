document.addEventListener('DOMContentLoaded', () => {
  // === DATA KATALOG, PROMO & STATE APLIKASI ===
  const PROMOS = {
    HEMATNUSA: { discount: 2500, minTx: 10000, label: 'Potongan langsung Rp 2.500' },
    PLNGRATIS: { discount: 3000, minTx: 20000, label: 'Cashback Token Listrik Rp 3.000' },
    KUOTAMURAH: { discount: 5000, minTx: 30000, label: 'Diskon Paket Data Rp 5.000' }
  };

  const BANNERS = [
    {
      tag: 'CASHBACK E-WALLET',
      code: 'HEMATNUSA',
      title: 'Top Up DANA, GoPay & OVO Lebih Murah',
      desc: 'Gunakan kode HEMATNUSA untuk potongan langsung Rp 2.500 (min. transaksi Rp 10.000).'
    },
    {
      tag: 'BEBAS ADMIN PLN',
      code: 'PLNGRATIS',
      title: 'Token Listrik PLN Tanpa Biaya Admin',
      desc: 'Isi token kapan saja otomatis masuk dalam hitungan detik.'
    },
    {
      tag: 'PAKET DATA HEMAT',
      code: 'KUOTAMURAH',
      title: 'Kuota Internet Semua Operator Diskon 5rb',
      desc: 'Gunakan kode KUOTAMURAH untuk transaksi minimal Rp 30.000.'
    }
  ];

  const CATEGORIES = [
    {
      id: 'pulsa',
      name: 'Pulsa & Data',
      badge: 'Auto Operator',
      inputLabel: 'Masukkan Nomor Handphone',
      placeholder: 'Contoh: 081234567890',
      sample: '081234567890',
      hint: 'Sistem mendeteksi operator seluler secara otomatis saat Anda mengetik nomor HP.',
      tabs: [
        {
          id: 'reguler',
          label: 'Pulsa Reguler',
          items: [
            { id: 'p5', name: 'Pulsa 5.000', desc: 'Masa aktif +7 hari', oldPrice: 7000, price: 6500, admin: 0 },
            { id: 'p10', name: 'Pulsa 10.000', desc: 'Masa aktif +15 hari', oldPrice: 12000, price: 11200, admin: 0, badge: 'LARIS' },
            { id: 'p20', name: 'Pulsa 20.000', desc: 'Masa aktif +30 hari', oldPrice: 22000, price: 20800, admin: 0 },
            { id: 'p25', name: 'Pulsa 25.000', desc: 'Masa aktif +30 hari', oldPrice: 27000, price: 25500, admin: 0, badge: 'HEMAT' },
            { id: 'p50', name: 'Pulsa 50.000', desc: 'Masa aktif +45 hari', oldPrice: 51500, price: 49800, admin: 0, badge: 'PROMO' },
            { id: 'p100', name: 'Pulsa 100.000', desc: 'Masa aktif +60 hari', oldPrice: 101000, price: 98500, admin: 0, badge: 'BEST VALUE' }
          ]
        },
        {
          id: 'data',
          label: 'Paket Data Internet',
          items: [
            { id: 'd3', name: 'Freedom 3 GB', desc: 'Kuota Utama 24 Jam • 7 Hari', oldPrice: 16000, price: 13500, admin: 0 },
            { id: 'd10', name: 'Combo Sakti 10 GB', desc: 'Semua Jaringan • 30 Hari', oldPrice: 38000, price: 34000, admin: 0, badge: 'LARIS' },
            { id: 'd25', name: 'Gigamax 25 GB', desc: 'Full Kuota Utama • 30 Hari', oldPrice: 65000, price: 59500, admin: 0, badge: 'PROMO' },
            { id: 'd50', name: 'Unlimited Max 50 GB', desc: 'Prioritas 5G • 30 Hari', oldPrice: 105000, price: 96000, admin: 0, badge: 'BEST VALUE' }
          ]
        }
      ]
    },
    {
      id: 'pln',
      name: 'Listrik PLN',
      badge: '0 Admin',
      inputLabel: 'Masukkan ID Pelanggan / No. Meter',
      placeholder: 'Contoh: 538712345678',
      sample: '538712345678',
      hint: 'Masukkan 11-12 digit nomor meter prabayar atau ID pelanggan pascabayar.',
      tabs: [
        {
          id: 'token',
          label: 'Token Listrik Prabayar',
          items: [
            { id: 'pln20', name: 'Token PLN 20.000', desc: '20 digit kode kWh instan', oldPrice: 22500, price: 20000, admin: 0, badge: '0 ADMIN' },
            { id: 'pln50', name: 'Token PLN 50.000', desc: '20 digit kode kWh instan', oldPrice: 52500, price: 50000, admin: 0, badge: 'LARIS' },
            { id: 'pln100', name: 'Token PLN 100.000', desc: '20 digit kode kWh instan', oldPrice: 102500, price: 100000, admin: 0, badge: '0 ADMIN' },
            { id: 'pln200', name: 'Token PLN 200.000', desc: '20 digit kode kWh instan', oldPrice: 202500, price: 200000, admin: 0 }
          ]
        },
        {
          id: 'pasca',
          label: 'Tagihan Pascabayar',
          items: [
            { id: 'plnbill', name: 'Cek & Bayar Tagihan PLN', desc: 'Periode Desember 2026', oldPrice: 187500, price: 185000, admin: 0, badge: 'BEBAS ADMIN' }
          ]
        }
      ]
    },
    {
      id: 'ewallet',
      name: 'E-Wallet',
      badge: 'Instan',
      inputLabel: 'Masukkan Nomor HP Terdaftar E-Wallet',
      placeholder: 'Contoh: 081234567890',
      sample: '081234567890',
      hint: 'Pastikan nomor tujuan sudah terdaftar di aplikasi DANA, GoPay, OVO, atau ShopeePay.',
      tabs: [
        {
          id: 'dana',
          label: 'DANA & GoPay',
          items: [
            { id: 'ew20', name: 'Saldo 20.000', desc: 'Masuk otomatis 1-3 detik', oldPrice: 21500, price: 20500, admin: 500 },
            { id: 'ew50', name: 'Saldo 50.000', desc: 'Masuk otomatis 1-3 detik', oldPrice: 51500, price: 50500, admin: 500, badge: 'LARIS' },
            { id: 'ew100', name: 'Saldo 100.000', desc: 'Masuk otomatis 1-3 detik', oldPrice: 101500, price: 100500, admin: 500 },
            { id: 'ew250', name: 'Saldo 250.000', desc: 'Masuk otomatis 1-3 detik', oldPrice: 252000, price: 250500, admin: 500, badge: 'HEMAT' }
          ]
        },
        {
          id: 'ovo',
          label: 'OVO & ShopeePay',
          items: [
            { id: 'ovo25', name: 'OVO / SPay 25.000', desc: 'Top up instan bebas antre', oldPrice: 26500, price: 25500, admin: 500 },
            { id: 'ovo50', name: 'OVO / SPay 50.000', desc: 'Top up instan bebas antre', oldPrice: 51500, price: 50500, admin: 500, badge: 'PROMO' },
            { id: 'ovo100', name: 'OVO / SPay 100.000', desc: 'Top up instan bebas antre', oldPrice: 101500, price: 100500, admin: 500 }
          ]
        }
      ]
    },
    {
      id: 'game',
      name: 'Top Up Game',
      badge: 'Termurah',
      inputLabel: 'Masukkan User ID & Zone ID Game',
      placeholder: 'Contoh: 12345678 (2019)',
      sample: '12345678 (2019)',
      hint: 'Transaksi resmi 100% legal langsung masuk ke akun game dalam hitungan detik.',
      tabs: [
        {
          id: 'mlbb',
          label: 'Mobile Legends',
          items: [
            { id: 'ml86', name: '86 Diamonds', desc: '78 + 8 Bonus Diamonds', oldPrice: 23000, price: 19800, admin: 0, badge: 'LARIS' },
            { id: 'ml172', name: '172 Diamonds', desc: '156 + 16 Bonus Diamonds', oldPrice: 45000, price: 39500, admin: 0 },
            { id: 'mlwdp', name: 'Weekly Diamond Pass', desc: '220 Diamonds + Starlight', oldPrice: 30000, price: 26900, admin: 0, badge: 'BEST VALUE' }
          ]
        },
        {
          id: 'ff',
          label: 'Free Fire & PUBG',
          items: [
            { id: 'ff140', name: '140 Diamonds FF', desc: 'Proses otomatis 24 jam', oldPrice: 21000, price: 18500, admin: 0 },
            { id: 'pubg60', name: '60 UC PUBG Mobile', desc: 'Global / Indonesia Server', oldPrice: 16000, price: 14200, admin: 0, badge: 'HEMAT' }
          ]
        }
      ]
    },
    {
      id: 'pdam',
      name: 'PDAM & BPJS',
      badge: 'Resmi',
      inputLabel: 'Masukkan Nomor Pelanggan PDAM / No. VA BPJS',
      placeholder: 'Contoh: 8888012345678',
      sample: '8888012345678',
      hint: 'Klik tombol Cek Tagihan untuk melihat rincian nama pelanggan sebelum bayar.',
      billCheckable: true,
      tabs: [
        {
          id: 'bpjs',
          label: 'BPJS Kesehatan',
          items: [
            { id: 'bpjs1', name: 'Tagihan BPJS 1 Bulan', desc: 'Kelas I / II / III Keluarga', oldPrice: 152500, price: 150000, admin: 1500, badge: 'RESMI' },
            { id: 'bpjs3', name: 'Tagihan BPJS 3 Bulan', desc: 'Pembayaran sekaligus 3 bulan', oldPrice: 455000, price: 450000, admin: 1500 }
          ]
        },
        {
          id: 'pdamair',
          label: 'PDAM Kota / Kabupaten',
          items: [
            { id: 'pdam1', name: 'Tagihan Air PDAM', desc: 'Seluruh wilayah Indonesia', oldPrice: 98000, price: 95500, admin: 1500 }
          ]
        }
      ]
    },
    {
      id: 'internet',
      name: 'Internet & TV',
      badge: '24 Jam',
      inputLabel: 'Masukkan ID Pelanggan IndiHome / Biznet / FirstMedia',
      placeholder: 'Contoh: 131145678901',
      sample: '131145678901',
      hint: 'Bebas denda keterlambatan dengan pembayaran cepat 24 jam non-stop.',
      billCheckable: true,
      tabs: [
        {
          id: 'wifi',
          label: 'Tagihan Internet Fiber',
          items: [
            { id: 'net30', name: 'Tagihan Internet 30 Mbps', desc: 'IndiHome / Biznet / MyRepublic', oldPrice: 315000, price: 310000, admin: 2000, badge: 'INSTAN' },
            { id: 'net50', name: 'Tagihan Internet 50 Mbps', desc: 'IndiHome / Biznet / FirstMedia', oldPrice: 410000, price: 405000, admin: 2000 }
          ]
        }
      ]
    },
    {
      id: 'voucher',
      name: 'Voucher Digital',
      badge: 'Promo',
      inputLabel: 'Masukkan Email atau Nomor WhatsApp Penerima',
      placeholder: 'Contoh: 081234567890',
      sample: '081234567890',
      hint: 'Kode voucher digital akan tampil di struk & dikirim otomatis ke nomor tujuan.',
      tabs: [
        {
          id: 'streaming',
          label: 'Google Play & Streaming',
          items: [
            { id: 'gp20', name: 'Google Play Rp 20.000', desc: 'Kode redeem resmi Indonesia', oldPrice: 22000, price: 20500, admin: 0 },
            { id: 'gp50', name: 'Google Play Rp 50.000', desc: 'Kode redeem resmi Indonesia', oldPrice: 53000, price: 50500, admin: 0, badge: 'PROMO' },
            { id: 'vidio', name: 'Vidio Platinum 30 Hari', desc: 'Nonton bola & serial eksklusif', oldPrice: 45000, price: 39000, admin: 0, badge: 'HEMAT' }
          ]
        }
      ]
    }
  ];

  const PAYMENT_METHODS = [
    { id: 'saldo', name: 'Saldo JaiStore', sub: 'dynamic_balance', icon: 'wallet' },
    { id: 'qris', name: 'QRIS (Semua E-Wallet/Bank)', sub: 'Scan QR otomatis terverifikasi', icon: 'qr' },
    { id: 'bca', name: 'BCA Virtual Account', sub: 'Cek otomatis via m-BCA / KlikBCA', icon: 'bank' },
    { id: 'mandiri', name: 'Mandiri / BNI / BRI VA', sub: 'Transfer Virtual Account 24 Jam', icon: 'bank' }
  ];

  const state = {
    view: 'beranda',
    balance: Number(localStorage.getItem('jaistore_balance') || localStorage.getItem('paynusa_balance')) || 400000,
    transactions: JSON.parse(localStorage.getItem('jaistore_tx') || localStorage.getItem('paynusa_tx') || '[]'),
    bannerIndex: 0,
    categoryId: 'pulsa',
    subTabId: 'reguler',
    targetValue: '',
    selectedProduct: null,
    paymentId: 'saldo',
    promoCode: '',
    appliedPromo: null,
    promoMessage: '',
    promoStatus: '',
    billInfo: null
  };

  if (state.transactions.length === 0) {
    state.transactions = [
      {
        id: 'INV-20261205-8821',
        date: '05 Des 2026, 01:44 WIB',
        category: 'Pulsa & Data',
        product: 'Pulsa 25.000',
        target: '081234567890',
        method: 'Saldo JaiStore',
        total: 25500,
        sn: 'SN-0891-7721-9940-1120',
        status: 'BERHASIL'
      }
    ];
    saveState();
  }

  function saveState() {
    localStorage.setItem('jaistore_balance', String(state.balance));
    localStorage.setItem('jaistore_tx', JSON.stringify(state.transactions));
  }

  // === HELPER DOM & FORMAT ===
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, val]) => {
      if (val === null || val === undefined) return;
      if (key === 'className') node.className = val;
      else if (key === 'textContent') node.textContent = val;
      else if (key === 'innerHTML') node.innerHTML = val;
      else if (key.startsWith('on') && typeof val === 'function') {
        node.addEventListener(key.slice(2).toLowerCase(), val);
      } else {
        node.setAttribute(key, val);
      }
    });
    (Array.isArray(children) ? children : [children]).forEach((child) => {
      if (child === null || child === undefined) return;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return node;
  }

  function createBrandLogo(size = 42) {
    const wrapper = el('div', {
      className: 'brand-logo-wrap',
      style: `width:${size}px;height:${size}px;border-radius:11px;background:#ffffff;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;padding:2px;box-shadow:0 2px 6px rgba(15,23,42,0.06);`
    });

    const img = el('img', {
      src: 'JaiStore.png',
      alt: 'Logo JaiStore',
      style: 'width:100%;height:100%;object-fit:contain;display:block;'
    });

    img.onerror = () => {
      if (!img.dataset.triedJpeg) {
        img.dataset.triedJpeg = 'true';
        img.src = 'JaiStore.jpeg';
      }
    };

    wrapper.appendChild(img);
    return wrapper;
  }

  function formatRp(num) {
    return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
  }

  function detectOperator(phone) {
    const clean = phone.replace(/\D/g, '');
    if (clean.length < 4) return null;
    const p4 = clean.slice(0, 4);
    if (/^(0811|0812|0813|0821|0822|0823|0851|0852|0853)/.test(p4)) return 'Telkomsel';
    if (/^(0814|0815|0816|0855|0856|0857|0858)/.test(p4)) return 'Indosat Ooredoo';
    if (/^(0817|0818|0819|0859|0877|0878)/.test(p4)) return 'XL Axiata';
    if (/^(0831|0832|0833|0838)/.test(p4)) return 'AXIS';
    if (/^(0895|0896|0897|0898|0899)/.test(p4)) return 'Tri (3)';
    if (/^(0881|0882|0883|0884|0885|0886|0887|0888|0889)/.test(p4)) return 'Smartfren';
    return null;
  }

  function getIconSVG(name) {
    const icons = {
      home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"/></svg>',
      receipt: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg>',
      tag: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5"/></svg>',
      help: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="17" r="1"/></svg>',
      wallet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M16 12h.01"/></svg>',
      pulsa: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="6" y="2" width="12" height="20" rx="2.5"/><circle cx="12" cy="18" r="1"/></svg>',
      pln: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
      ewallet: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>',
      game: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg>',
      pdam: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
      internet: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/></svg>',
      voucher: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg>',
      qr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/></svg>',
      bank: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 10l9-6 9 6M4 10h16v9H4zM2 19h20"/></svg>',
      lock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
    };
    return icons[name] || '';
  }

  function showToast(msg) {
    const old = document.querySelector('.toast');
    if (old) old.remove();
    const toast = el('div', { className: 'toast', textContent: msg });
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  function getCurrentCategory() {
    return CATEGORIES.find((c) => c.id === state.categoryId) || CATEGORIES[0];
  }

  function getDiscountValue() {
    if (!state.appliedPromo || !state.selectedProduct) return 0;
    const promo = PROMOS[state.appliedPromo];
    if (!promo) return 0;
    return state.selectedProduct.price >= promo.minTx ? promo.discount : 0;
  }

  function getTotalAmount() {
    if (!state.selectedProduct) return 0;
    const subtotal = state.selectedProduct.price + (state.selectedProduct.admin || 0);
    return Math.max(0, subtotal - getDiscountValue());
  }

  // === RENDER HEADER ===
  function renderHeader() {
    const navItems = [
      { id: 'beranda', label: 'Beranda', icon: 'home' },
      { id: 'transaksi', label: 'Cek Transaksi', icon: 'receipt', count: state.transactions.length },
      { id: 'promo', label: 'Promo', icon: 'tag' },
      { id: 'bantuan', label: 'Bantuan', icon: 'help' }
    ];

    return el('header', { className: 'navbar' }, [
      el('div', { className: 'container navbar-inner' }, [
        el('div', {
          className: 'brand',
          style: 'display:flex;align-items:center;gap:11px;cursor:pointer;',
          onClick: () => { state.view = 'beranda'; renderApp(); }
        }, [
          createBrandLogo(42),
          el('div', {}, [
            el('div', { className: 'brand-title-row' }, [
              el('span', { className: 'brand-name', textContent: 'JaiStore' }),
              el('span', { className: 'brand-badge', textContent: 'PPOB' })
            ]),
            el('div', { className: 'brand-sub', textContent: 'Solusi Top Up & Tagihan 24 Jam' })
          ])
        ]),
        el('nav', { className: 'nav-pills' }, navItems.map((item) =>
          el('button', {
            className: `nav-pill ${state.view === item.id ? 'active' : ''}`,
            onClick: () => { state.view = item.id; renderApp(); }
          }, [
            el('span', { innerHTML: getIconSVG(item.icon) }),
            el('span', { textContent: item.label }),
            item.count !== undefined ? el('span', { className: 'tx-badge', textContent: String(item.count) }) : null
          ])
        )),
        el('div', { className: 'wallet-box' }, [
          el('div', { className: 'wallet-icon', innerHTML: getIconSVG('wallet') }),
          el('div', {}, [
            el('div', { className: 'wallet-label', textContent: 'Saldo JaiStore' }),
            el('div', { className: 'wallet-amount', textContent: formatRp(state.balance) })
          ]),
          el('button', {
            className: 'wallet-topup-btn',
            title: 'Isi Saldo JaiStore',
            textContent: '+',
            onClick: openTopupModal
          })
        ])
      ])
    ]);
  }

  // === RENDER HERO BANNER ===
  function renderHero() {
    const activeBanner = BANNERS[state.bannerIndex];

    return el('section', { className: 'hero-banner' }, [
      el('div', {}, [
        el('div', { className: 'hero-tag', textContent: '⚡ Transaksi Otomatis 24/7 • Proses Hitungan Detik' }),
        el('h1', { className: 'hero-title', textContent: 'Bayar Tagihan & Top Up Lebih Hemat, Cepat, dan Terpercaya!' }),
        el('p', {
          className: 'hero-desc',
          innerHTML: 'Nikmati <strong>Bebas Biaya Admin</strong> untuk Token Listrik PLN & Cashback hingga <strong>Rp 15.000</strong> setiap top up E-Wallet dan Paket Data.'
        }),
        el('div', { className: 'hero-actions' }, [
          el('button', {
            className: 'btn-hero-primary',
            textContent: 'Mulai Transaksi →',
            onClick: () => {
              const targetEl = document.getElementById('workspace-anchor');
              if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }),
          el('button', {
            className: 'btn-hero-promo',
            textContent: 'Kode Promo: HEMATNUSA 📋',
            onClick: () => {
              navigator.clipboard?.writeText('HEMATNUSA').catch(() => {});
              state.promoCode = 'HEMATNUSA';
              applyPromoCode();
              renderApp();
              showToast('Kode promo HEMATNUSA disalin & diterapkan!');
            }
          })
        ])
      ]),
      el('div', { className: 'hero-carousel' }, [
        el('div', { className: 'carousel-top' }, [
          el('span', { className: 'carousel-label', textContent: '✦ PENAWARAN SPESIAL HARI INI' }),
          el('div', { className: 'carousel-nav' }, [
            el('button', {
              className: 'carousel-arrow',
              textContent: '‹',
              onClick: () => {
                state.bannerIndex = (state.bannerIndex - 1 + BANNERS.length) % BANNERS.length;
                renderApp();
              }
            }),
            el('button', {
              className: 'carousel-arrow',
              textContent: '›',
              onClick: () => {
                state.bannerIndex = (state.bannerIndex + 1) % BANNERS.length;
                renderApp();
              }
            })
          ])
        ]),
        el('div', { className: 'carousel-card' }, [
          el('div', { className: 'carousel-card-head' }, [
            el('span', { className: 'carousel-tag', textContent: activeBanner.tag }),
            el('span', { className: 'carousel-code', textContent: `Kode: ${activeBanner.code}` })
          ]),
          el('div', { className: 'carousel-title', textContent: activeBanner.title }),
          el('div', { className: 'carousel-desc', textContent: activeBanner.desc })
        ]),
        el('div', { className: 'carousel-dots' }, BANNERS.map((_, idx) =>
          el('button', {
            className: `carousel-dot ${idx === state.bannerIndex ? 'active' : ''}`,
            onClick: () => { state.bannerIndex = idx; renderApp(); }
          })
        ))
      ])
    ]);
  }

  // === RENDER CATEGORY SELECTOR ===
  function renderCategories() {
    return el('section', { className: 'card-box' }, [
      el('div', { className: 'section-header' }, [
        el('div', { className: 'section-title-group' }, [
          el('div', { className: 'accent-bar' }),
          el('div', {}, [
            el('h2', { className: 'section-title', textContent: 'Pilih Layanan Top Up & PPOB' }),
            el('p', { className: 'section-subtitle', textContent: 'Klik kategori layanan di bawah untuk langsung melakukan pengisian atau cek tagihan' })
          ])
        ]),
        el('div', { className: 'guarantee-pill', textContent: '🛡️ Garansi Uang Kembali 100%' })
      ]),
      el('div', { className: 'category-grid' }, CATEGORIES.map((cat) =>
        el('button', {
          className: `category-item ${state.categoryId === cat.id ? 'active' : ''}`,
          onClick: () => {
            state.categoryId = cat.id;
            state.subTabId = cat.tabs[0].id;
            state.selectedProduct = null;
            state.targetValue = '';
            state.billInfo = null;
            renderApp();
          }
        }, [
          el('span', { className: 'cat-badge', textContent: cat.badge }),
          el('div', { className: 'cat-icon', innerHTML: getIconSVG(cat.id) }),
          el('span', { className: 'cat-name', textContent: cat.name })
        ])
      ))
    ]);
  }

  // === RENDER WORKSPACE (STEP 1, 2, 3) ===
  function renderWorkspace() {
    const cat = getCurrentCategory();
    const activeTab = cat.tabs.find((t) => t.id === state.subTabId) || cat.tabs[0];
    const detectedOp = cat.id === 'pulsa' ? detectOperator(state.targetValue) : null;

    const step1Card = el('div', { className: 'card-box' }, [
      el('div', { className: 'step-header' }, [
        el('div', { className: 'step-title-wrap' }, [
          el('span', { className: 'step-num', textContent: '1' }),
          el('h3', { className: 'step-title', textContent: cat.inputLabel })
        ]),
        el('span', {
          id: 'step1-op-badge',
          className: 'operator-pill',
          style: detectedOp ? '' : 'display:none;',
          textContent: detectedOp ? `📶 ${detectedOp}` : ''
        })
      ]),
      el('div', { className: 'input-group' }, [
        el('span', { className: 'input-icon', innerHTML: getIconSVG(cat.id) }),
        el('input', {
          className: 'target-input',
          type: 'text',
          value: state.targetValue,
          placeholder: cat.placeholder,
          onInput: (e) => {
            state.targetValue = e.target.value;
            const summaryTarget = document.getElementById('summary-target-val');
            if (summaryTarget) summaryTarget.textContent = state.targetValue.trim() || '-';
            const opBadge = document.getElementById('step1-op-badge');
            if (cat.id === 'pulsa' && opBadge) {
              const op = detectOperator(state.targetValue);
              opBadge.textContent = op ? `📶 ${op}` : '';
              opBadge.style.display = op ? 'inline-block' : 'none';
            }
          }
        }),
        el('button', {
          className: 'btn-sample',
          textContent: 'Contoh',
          onClick: () => {
            state.targetValue = cat.sample;
            renderApp();
          }
        }),
        cat.billCheckable ? el('button', {
          className: 'btn-check-bill',
          textContent: 'Cek Tagihan',
          onClick: () => {
            if (!state.targetValue.trim()) {
              showToast('Masukkan nomor pelanggan terlebih dahulu.');
              return;
            }
            state.billInfo = {
              customerName: 'FEBRIANY RENATA G.',
              period: 'Desember 2026',
              status: 'Tagihan Tersedia'
            };
            if (!state.selectedProduct) {
              state.selectedProduct = activeTab.items[0];
            }
            if (state.appliedPromo) {
              applyPromoCode();
            }
            renderApp();
            showToast('Data tagihan pelanggan ditemukan!');
          }
        }) : null
      ]),
      el('div', { className: 'input-hint', textContent: `ℹ️ ${cat.hint}` }),
      state.billInfo ? el('div', { className: 'bill-info-box' }, [
        el('div', {}, [
          el('div', { style: 'font-size:0.74rem;color:#059669;font-weight:700;', textContent: 'PELANGGAN TERVERIFIKASI' }),
          el('strong', { textContent: `${state.billInfo.customerName} (${state.targetValue})` })
        ]),
        el('span', { className: 'tx-status', textContent: state.billInfo.period })
      ]) : null
    ]);

    const step2Card = el('div', { className: 'card-box' }, [
      el('div', { className: 'step-header' }, [
        el('div', { className: 'step-title-wrap' }, [
          el('span', { className: 'step-num green', textContent: '2' }),
          el('h3', { className: 'step-title', textContent: 'Pilih Nominal / Paket' })
        ]),
        el('span', { className: 'count-pill', textContent: `Tersedia ${activeTab.items.length} pilihan` })
      ]),
      el('div', { className: 'subtabs' }, cat.tabs.map((tab) =>
        el('button', {
          className: `subtab-btn ${tab.id === activeTab.id ? 'active' : ''}`,
          textContent: tab.label,
          onClick: () => {
            state.subTabId = tab.id;
            state.selectedProduct = null;
            if (state.appliedPromo) {
              applyPromoCode();
            }
            renderApp();
          }
        })
      )),
      el('div', { className: 'product-grid' }, activeTab.items.map((item) => {
        const isSelected = state.selectedProduct && state.selectedProduct.id === item.id;
        return el('button', {
          className: `product-card ${isSelected ? 'selected' : ''}`,
          onClick: () => {
            state.selectedProduct = item;
            if (state.appliedPromo) {
              applyPromoCode();
            }
            renderApp();
          }
        }, [
          item.badge ? el('span', { className: 'product-badge', textContent: item.badge }) : null,
          el('div', {}, [
            el('div', { className: 'product-name', textContent: item.name }),
            el('div', { className: 'product-desc', textContent: item.desc })
          ]),
          el('div', { className: 'product-footer' }, [
            el('div', {}, [
              item.oldPrice ? el('div', { className: 'product-old-price', textContent: formatRp(item.oldPrice) }) : null,
              el('div', { className: 'product-price', textContent: formatRp(item.price) })
            ]),
            el('span', {
              className: 'product-select-label',
              textContent: isSelected ? '✓ Terpilih' : 'Pilih'
            })
          ])
        ]);
      }))
    ]);

    const discountVal = getDiscountValue();
    const totalVal = getTotalAmount();

    const step3Card = el('div', { className: 'card-box checkout-card' }, [
      el('div', { className: 'step-header' }, [
        el('div', { className: 'step-title-wrap' }, [
          el('span', { className: 'step-num green', textContent: '3' }),
          el('h3', { className: 'step-title', textContent: 'Metode Pembayaran' })
        ])
      ]),
      el('div', { className: 'payment-list' }, PAYMENT_METHODS.map((pm) => {
        const subText = pm.sub === 'dynamic_balance' ? `Sisa Saldo: ${formatRp(state.balance)}` : pm.sub;
        return el('button', {
          className: `payment-item ${state.paymentId === pm.id ? 'active' : ''}`,
          onClick: () => { state.paymentId = pm.id; renderApp(); }
        }, [
          el('div', { className: 'payment-left' }, [
            el('div', { className: 'payment-icon', innerHTML: getIconSVG(pm.icon) }),
            el('div', {}, [
              el('div', { className: 'payment-name', textContent: pm.name }),
              el('div', { className: 'payment-sub', textContent: subText })
            ])
          ]),
          el('span', { className: 'payment-radio' })
        ]);
      })),
      el('div', { className: 'promo-section' }, [
        el('label', { className: 'promo-label', textContent: 'Punya Kode Promo?' }),
        el('div', { className: 'promo-row' }, [
          el('input', {
            className: 'promo-input',
            type: 'text',
            placeholder: 'CONTOH: HEMATNUSA',
            value: state.promoCode,
            onInput: (e) => { state.promoCode = e.target.value; }
          }),
          el('button', {
            className: 'btn-apply-promo',
            textContent: 'Pakai',
            onClick: () => {
              applyPromoCode();
              renderApp();
            }
          })
        ]),
        state.promoMessage ? el('div', {
          className: `promo-feedback ${state.promoStatus}`,
          textContent: state.promoMessage
        }) : null
      ]),
      el('div', { className: 'summary-box' }, [
        el('div', { className: 'summary-row' }, [
          el('span', { textContent: 'Layanan' }),
          el('strong', { textContent: cat.name })
        ]),
        el('div', { className: 'summary-row' }, [
          el('span', { textContent: 'Nomor / ID' }),
          el('strong', { id: 'summary-target-val', textContent: state.targetValue.trim() || '-' })
        ]),
        el('div', { className: 'summary-row' }, [
          el('span', { textContent: 'Produk' }),
          el('strong', { textContent: state.selectedProduct ? state.selectedProduct.name : 'Belum dipilih' })
        ]),
        el('div', { className: 'summary-row' }, [
          el('span', { textContent: 'Harga Produk' }),
          el('strong', { textContent: formatRp(state.selectedProduct ? state.selectedProduct.price : 0) })
        ]),
        el('div', { className: 'summary-row' }, [
          el('span', { textContent: 'Biaya Admin' }),
          el('strong', { textContent: formatRp(state.selectedProduct ? state.selectedProduct.admin : 0) })
        ]),
        discountVal > 0 ? el('div', { className: 'summary-row discount' }, [
          el('span', { textContent: `Diskon (${state.appliedPromo})` }),
          el('strong', { textContent: `-${formatRp(discountVal)}` })
        ]) : null,
        el('div', { className: 'summary-total' }, [
          el('span', { textContent: 'Total Bayar' }),
          el('strong', { textContent: formatRp(totalVal) })
        ])
      ]),
      el('button', {
        className: 'btn-checkout',
        onClick: handleCheckout
      }, [
        el('span', { innerHTML: getIconSVG('lock') }),
        el('span', { textContent: 'Beli & Bayar Sekarang' })
      ])
    ]);

    return el('div', { id: 'workspace-anchor', className: 'workspace-grid' }, [
      el('div', {}, [step1Card, step2Card]),
      step3Card
    ]);
  }

  function applyPromoCode() {
    const code = state.promoCode.trim().toUpperCase();
    if (!code) {
      state.appliedPromo = null;
      state.promoMessage = 'Masukkan kode promo terlebih dahulu.';
      state.promoStatus = 'error';
      return;
    }
    if (!PROMOS[code]) {
      state.appliedPromo = null;
      state.promoMessage = 'Kode promo tidak valid atau sudah kedaluwarsa.';
      state.promoStatus = 'error';
      return;
    }

    const promo = PROMOS[code];
    state.appliedPromo = code;

    if (state.selectedProduct && state.selectedProduct.price < promo.minTx) {
      state.promoStatus = 'error';
      state.promoMessage = `Kode ${code} butuh min. transaksi ${formatRp(promo.minTx)}.`;
      return;
    }

    state.promoStatus = 'success';
    state.promoMessage = `✓ Kode ${code} aktif (${promo.label})`;
  }

  function handleCheckout() {
    if (!state.targetValue.trim()) {
      showToast('⚠️ Mohon masukkan Nomor HP atau ID Pelanggan tujuan.');
      return;
    }
    if (!state.selectedProduct) {
      showToast('⚠️ Silakan pilih nominal atau paket produk terlebih dahulu.');
      return;
    }
    const total = getTotalAmount();
    if (state.paymentId === 'saldo' && state.balance < total) {
      showToast('⚠️ Saldo JaiStore tidak mencukupi. Klik tombol + untuk isi saldo.');
      return;
    }

    if (state.paymentId === 'saldo') {
      state.balance -= total;
    }

    const cat = getCurrentCategory();
    const pm = PAYMENT_METHODS.find((m) => m.id === state.paymentId);
    const randomDigits = () => Math.floor(1000 + Math.random() * 9000);
    const snCode = cat.id === 'pln'
      ? `${randomDigits()}-${randomDigits()}-${randomDigits()}-${randomDigits()}-${randomDigits()}`
      : `SN-${randomDigits()}-${randomDigits()}-${randomDigits()}`;

    const newTx = {
      id: `INV-${Date.now().toString().slice(-8)}`,
      date: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) + ' WIB',
      category: cat.name,
      product: state.selectedProduct.name,
      target: state.targetValue.trim(),
      method: pm ? pm.name : 'Saldo JaiStore',
      total,
      sn: snCode,
      status: 'BERHASIL'
    };

    state.transactions.unshift(newTx);
    saveState();
    renderApp();
    openReceiptModal(newTx);
  }

  // === MODALS (TOP UP & STRUK DIGITAL) ===
  function openTopupModal() {
    const nominals = [50000, 100000, 250000, 500000];
    const backdrop = el('div', {
      className: 'modal-backdrop',
      onClick: (e) => { if (e.target === backdrop) backdrop.remove(); }
    }, [
      el('div', { className: 'modal-card' }, [
        el('h3', { className: 'section-title', style: 'margin-bottom:6px;', textContent: 'Isi Saldo JaiStore' }),
        el('p', { className: 'section-subtitle', style: 'margin-bottom:18px;', textContent: 'Pilih nominal deposit instan tanpa biaya admin' }),
        el('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px;' },
          nominals.map((amt) => el('button', {
            className: 'product-card',
            style: 'min-height:auto;padding:14px;text-align:center;',
            onClick: () => {
              state.balance += amt;
              saveState();
              backdrop.remove();
              renderApp();
              showToast(`✓ Saldo JaiStore bertambah ${formatRp(amt)}`);
            }
          }, [
            el('div', { className: 'product-price', textContent: formatRp(amt) }),
            el('div', { style: 'font-size:0.72rem;color:#64748b;', textContent: 'Top Up Instan' })
          ]))
        ),
        el('button', {
          className: 'btn-apply-promo',
          style: 'width:100%;padding:12px;',
          textContent: 'Tutup',
          onClick: () => backdrop.remove()
        })
      ])
    ]);
    document.body.appendChild(backdrop);
  }

  function openReceiptModal(tx) {
    const backdrop = el('div', {
      className: 'modal-backdrop',
      onClick: (e) => { if (e.target === backdrop) backdrop.remove(); }
    }, [
      el('div', { className: 'modal-card' }, [
        el('div', { className: 'receipt-check', textContent: '✓' }),
        el('h3', { style: 'text-align:center;font-size:1.18rem;font-weight:800;color:#0f172a;', textContent: 'Transaksi Berhasil!' }),
        el('p', { style: 'text-align:center;font-size:0.8rem;color:#64748b;margin-bottom:12px;', textContent: `${tx.id} • ${tx.date}` }),
        el('div', { className: 'sn-box' }, [
          el('div', { style: 'font-size:0.7rem;font-weight:700;color:#64748b;margin-bottom:4px;', textContent: 'NOMOR SERIAL (SN) / KODE TOKEN' }),
          el('div', { className: 'sn-code', textContent: tx.sn })
        ]),
        el('div', { className: 'summary-box' }, [
          el('div', { className: 'summary-row' }, [el('span', { textContent: 'Layanan' }), el('strong', { textContent: tx.category })]),
          el('div', { className: 'summary-row' }, [el('span', { textContent: 'Produk' }), el('strong', { textContent: tx.product })]),
          el('div', { className: 'summary-row' }, [el('span', { textContent: 'Nomor / ID' }), el('strong', { textContent: tx.target })]),
          el('div', { className: 'summary-row' }, [el('span', { textContent: 'Metode Bayar' }), el('strong', { textContent: tx.method })]),
          el('div', { className: 'summary-total' }, [el('span', { textContent: 'Total Dibayar' }), el('strong', { textContent: formatRp(tx.total) })])
        ]),
        el('div', { style: 'display:flex;gap:10px;' }, [
          el('button', {
            className: 'btn-apply-promo',
            style: 'flex:1;padding:12px;',
            textContent: 'Salin SN',
            onClick: () => {
              navigator.clipboard?.writeText(tx.sn).catch(() => {});
              showToast('Nomor SN berhasil disalin!');
            }
          }),
          el('button', {
            className: 'btn-checkout',
            style: 'flex:1;padding:12px;',
            textContent: 'Selesai',
            onClick: () => backdrop.remove()
          })
        ])
      ])
    ]);
    document.body.appendChild(backdrop);
  }

  // === RENDER SECONDARY VIEWS (TRANSAKSI, PROMO, BANTUAN) ===
  function renderSecondaryView() {
    if (state.view === 'transaksi') {
      return el('section', { className: 'card-box' }, [
        el('div', { className: 'section-header' }, [
          el('div', { className: 'section-title-group' }, [
            el('div', { className: 'accent-bar' }),
            el('div', {}, [
              el('h2', { className: 'section-title', textContent: 'Riwayat & Cek Status Transaksi' }),
              el('p', { className: 'section-subtitle', textContent: 'Klik kartu transaksi untuk melihat ulang struk digital & nomor SN' })
            ])
          ])
        ]),
        el('div', { className: 'view-grid' }, state.transactions.map((tx) =>
          el('div', {
            className: 'tx-item',
            style: 'cursor:pointer;',
            onClick: () => openReceiptModal(tx)
          }, [
            el('div', { className: 'tx-item-head' }, [
              el('strong', { style: 'font-size:0.82rem;color:#2563eb;', textContent: tx.id }),
              el('span', { className: 'tx-status', textContent: tx.status })
            ]),
            el('div', {}, [
              el('div', { style: 'font-weight:800;color:#0f172a;', textContent: `${tx.product} (${tx.category})` }),
              el('div', { style: 'font-size:0.8rem;color:#64748b;', textContent: `Tujuan: ${tx.target}` })
            ]),
            el('div', { className: 'tx-item-head', style: 'border-top:1px dashed #e2e8f0;padding-top:10px;' }, [
              el('span', { style: 'font-size:0.75rem;color:#94a3b8;', textContent: tx.date }),
              el('strong', { style: 'color:#0f172a;', textContent: formatRp(tx.total) })
            ])
          ])
        ))
      ]);
    }

    if (state.view === 'promo') {
      return el('section', { className: 'card-box' }, [
        el('div', { className: 'section-header' }, [
          el('div', { className: 'section-title-group' }, [
            el('div', { className: 'accent-bar' }),
            el('div', {}, [
              el('h2', { className: 'section-title', textContent: 'Promo & Voucher Cashback Aktif' }),
              el('p', { className: 'section-subtitle', textContent: 'Gunakan kode promo berikut saat checkout untuk hemat lebih banyak' })
            ])
          ])
        ]),
        el('div', { className: 'view-grid' }, Object.entries(PROMOS).map(([code, info]) =>
          el('div', { className: 'tx-item' }, [
            el('div', { className: 'tx-item-head' }, [
              el('span', { className: 'carousel-tag', textContent: `KODE: ${code}` }),
              el('span', { style: 'font-size:0.75rem;color:#64748b;', textContent: `Min. ${formatRp(info.minTx)}` })
            ]),
            el('div', { style: 'font-weight:800;font-size:1rem;color:#0f172a;', textContent: info.label }),
            el('button', {
              className: 'btn-checkout',
              style: 'padding:10px;font-size:0.84rem;',
              textContent: 'Gunakan Kode Ini',
              onClick: () => {
                state.promoCode = code;
                applyPromoCode();
                state.view = 'beranda';
                renderApp();
                showToast(`Kode ${code} siap digunakan!`);
              }
            })
          ])
        ))
      ]);
    }

    return el('section', { className: 'card-box' }, [
      el('div', { className: 'section-header' }, [
        el('div', { className: 'section-title-group' }, [
          el('div', { className: 'accent-bar' }),
          el('div', {}, [
            el('h2', { className: 'section-title', textContent: 'Pusat Bantuan & Layanan Pelanggan 24 Jam' }),
            el('p', { className: 'section-subtitle', textContent: 'Panduan singkat transaksi otomatis di JaiStore PPOB' })
          ])
        ])
      ]),
      el('div', { className: 'view-grid' }, [
        el('div', { className: 'tx-item' }, [
          el('strong', { textContent: '1. Bagaimana cara transaksi?' }),
          el('p', { style: 'font-size:0.84rem;color:#64748b;', textContent: 'Pilih kategori layanan, masukkan nomor HP atau ID pelanggan, pilih nominal produk, lalu klik Beli & Bayar Sekarang.' })
        ]),
        el('div', { className: 'tx-item' }, [
          el('strong', { textContent: '2. Berapa lama produk masuk?' }),
          el('p', { style: 'font-size:0.84rem;color:#64748b;', textContent: 'Seluruh transaksi diproses secara otomatis 24/7 dalam hitungan 1–5 detik dengan nomor SN resmi.' })
        ]),
        el('div', { className: 'tx-item' }, [
          el('strong', { textContent: '3. Hubungi CS WhatsApp 24 Jam' }),
          el('p', { style: 'font-size:0.84rem;color:#059669;font-weight:700;', textContent: 'WhatsApp Official: 0831-7142-6800' })
        ])
      ])
    ]);
  }

  // === RENDER FOOTER ===
  function renderFooter() {
    return el('footer', { className: 'footer' }, [
      el('div', { className: 'container' }, [
        el('div', { className: 'footer-grid' }, [
          el('div', {}, [
            el('div', {
              className: 'brand',
              style: 'display:flex;align-items:center;gap:10px;margin-bottom:10px;'
            }, [
              createBrandLogo(36),
              el('span', { className: 'brand-name', style: 'font-size:1.1rem;', textContent: 'JaiStore PPOB' })
            ]),
            el('p', {
              className: 'footer-desc',
              textContent: 'Platform layanan pembayaran digital dan top up serba ada di Indonesia. Transaksi instan 24 jam dengan dukungan berbagai metode pembayaran resmi.'
            }),
            el('div', { className: 'bank-badges' }, ['QRIS', 'BCA', 'Mandiri', 'BNI', 'BRI', 'E-Wallet'].map((b) =>
              el('span', { className: 'bank-badge', textContent: b })
            ))
          ]),
          el('div', {}, [
            el('h4', { className: 'footer-heading', textContent: 'Layanan Populer' }),
            el('ul', { className: 'footer-links' }, [
              el('li', { textContent: 'Pulsa & Paket Data', onClick: () => { state.view = 'beranda'; state.categoryId = 'pulsa'; renderApp(); } }),
              el('li', { textContent: 'Token & Tagihan PLN', onClick: () => { state.view = 'beranda'; state.categoryId = 'pln'; renderApp(); } }),
              el('li', { textContent: 'Top Up E-Wallet', onClick: () => { state.view = 'beranda'; state.categoryId = 'ewallet'; renderApp(); } }),
              el('li', { textContent: 'Voucher & Top Up Game', onClick: () => { state.view = 'beranda'; state.categoryId = 'game'; renderApp(); } })
            ])
          ]),
          el('div', {}, [
            el('h4', { className: 'footer-heading', textContent: 'Pusat Bantuan' }),
            el('ul', { className: 'footer-links' }, [
              el('li', { textContent: 'Cara Transaksi', onClick: () => { state.view = 'bantuan'; renderApp(); } }),
              el('li', { textContent: 'Cek Status Pembayaran', onClick: () => { state.view = 'transaksi'; renderApp(); } }),
              el('li', { textContent: '💬 CS 24 Jam: 0831-7142-6800', onClick: () => showToast('Menghubungkan ke CS 0831-7142-6800...') })
            ])
          ])
        ]),
        el('div', { className: 'footer-bottom' }, [
          el('span', { textContent: '© 2026 JaiStore PPOB Indonesia. Hak Cipta Dilindungi.' }),
          el('span', { textContent: '🔒 Terenkripsi & Aman' })
        ])
      ])
    ]);
  }

  // === MAIN RENDER ===
  function renderApp() {
    document.body.innerHTML = '';
    const main = el('main', { className: 'container main-content' },
      state.view === 'beranda'
        ? [renderHero(), renderCategories(), renderWorkspace()]
        : [renderSecondaryView()]
    );
    document.body.appendChild(renderHeader());
    document.body.appendChild(main);
    document.body.appendChild(renderFooter());
  }

  setInterval(() => {
    const activeTag = document.activeElement?.tagName;
    const hasModal = Boolean(document.querySelector('.modal-backdrop'));
    if (state.view === 'beranda' && !hasModal && activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
      state.bannerIndex = (state.bannerIndex + 1) % BANNERS.length;
      renderApp();
    }
  }, 5000);

  renderApp();
});

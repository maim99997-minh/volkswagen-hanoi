(() => {
    const fmt = (n) => new Intl.NumberFormat('vi-VN').format(Math.round(Number(n) || 0)) + ' ₫';
    let activeTab = 'overview';
    let editingCarSlug = null;
    let editingNewsSlug = null;
    let carSearchQuery = '';
    let leadFilter = 'all';
    let cachedLeads = [];

    const THEME_PRESETS = [
        { name: 'Volkswagen Xanh Chuẩn', navy: '#071A34', primary: '#0057B8', accent: '#DC2626' },
        { name: 'Xanh Đêm Châu Âu', navy: '#001E50', primary: '#0284C7', accent: '#E11D48' },
        { name: 'Đen Sang Trọng & Vàng Gold', navy: '#0F172A', primary: '#B45309', accent: '#DC2626' },
        { name: 'Thể Thao GTI Đen - Đỏ', navy: '#111827', primary: '#B91C1C', accent: '#DC2626' }
    ];

    const TAB_TITLES = {
        overview: 'Tổng Quan Hệ Thống',
        cars: 'Quản Lý Dòng Xe & Giá Bán',
        hero: 'Quản Lý Banner Trang Chủ',
        news: 'Quản Lý Tin Tức & Khuyến Mãi',
        appearance: 'Logo, Màu Sắc & Câu Chữ Trang Chủ',
        settings: 'Hotline, Email & Địa Chỉ Showroom',
        leads: 'Danh Sách Khách Hàng Đăng Ký',
        account: 'Tài Khoản & Đồng Bộ Dữ Liệu'
    };

    function slugify(str) {
        return (str || '')
            .toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '') || ('item-' + Date.now());
    }

    function esc(str) {
        return (str ?? '').toString()
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    let toastTimer = null;
    function showToast(type, text) {
        const el = document.getElementById('adminToast');
        if (!el) return;
        el.className = `admin-toast ${type} show`;
        el.textContent = text;
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 3600);
    }

    async function render() {
        const root = document.getElementById('adminApp');
        if (!root) return;
        const session = await window.VWStore.getSession();
        if (!session) {
            renderLogin(root);
            return;
        }
        try {
            cachedLeads = await window.VWStore.getLeads();
        } catch {
            cachedLeads = [];
        }
        renderWorkspace(root, session);
    }

    function renderLogin(root, errorMsg = '') {
        const isOnline = window.VWStore.isSupabaseEnabled();
        const c = window.VWStore.getContact();
        root.innerHTML = `
        <div class="adm-login-wrap">
            <div class="adm-login-card">
                <div class="adm-login-brand">
                    <svg width="56" height="56" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="24" cy="24" r="22" fill="#001E50" stroke="#38BDF8" stroke-width="2" />
                        <circle cx="24" cy="24" r="18" stroke="#FFFFFF" stroke-width="2" />
                        <path d="M13 13L19.8 29.5L24 20.5L28.2 29.5L35 13" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M16.8 11.5L24 25.5L31.2 11.5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M15.5 28.5L21 39.5M32.5 28.5L27 39.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" />
                    </svg>
                    <h1>Quản Trị ${esc(c.brandName)}</h1>
                    <p>Chỉ tài khoản được cấp phép mới có quyền đăng nhập và chỉnh sửa</p>
                </div>

                ${errorMsg ? `<div class="admin-alert error">${esc(errorMsg)}</div>` : ''}
                ${!isOnline ? `<div class="admin-alert info" style="font-size:0.82rem;">Hệ thống đang chờ kết nối khóa Supabase trong <code>wwwroot/js/supabase-config.js</code> để xác thực đúng tài khoản bạn cấp cho khách.</div>` : ''}

                <form id="adminLoginForm" autocomplete="on">
                    <div class="form-group">
                        <label class="form-label">Email tài khoản</label>
                        <input type="email" id="admEmail" name="username" autocomplete="username" class="form-control" placeholder="Nhập email được cấp" required />
                    </div>
                    <div class="form-group">
                        <label class="form-label">Mật khẩu</label>
                        <input type="password" id="admPass" name="password" autocomplete="current-password" class="form-control" placeholder="Nhập mật khẩu" required />
                    </div>
                    <button type="submit" class="btn btn-primary btn-lg" style="width:100%;margin-top:6px;">Đăng Nhập Quản Trị</button>
                </form>
            </div>
        </div>`;

        document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.textContent = 'Đang xác thực...';
            try {
                await window.VWStore.signIn(
                    document.getElementById('admEmail').value,
                    document.getElementById('admPass').value
                );
                await window.VWStore.loadAll();
                showToast('success', 'Đăng nhập thành công!');
                await render();
            } catch (err) {
                renderLogin(root, err.message || 'Email hoặc mật khẩu không đúng.');
            }
        });
    }

    function renderWorkspace(root, session) {
        const isOnline = window.VWStore.isSupabaseEnabled();
        const c = window.VWStore.getContact();
        const newLeadCount = cachedLeads.filter(l => (l.status || 'Mới') === 'Mới').length;

        let bodyHtml = '';
        if (activeTab === 'overview') bodyHtml = renderOverviewTab();
        else if (activeTab === 'cars') bodyHtml = renderCarsTab();
        else if (activeTab === 'hero') bodyHtml = renderHeroTab();
        else if (activeTab === 'news') bodyHtml = renderNewsTab();
        else if (activeTab === 'appearance') bodyHtml = renderAppearanceTab();
        else if (activeTab === 'settings') bodyHtml = renderSettingsTab();
        else if (activeTab === 'leads') bodyHtml = renderLeadsTab();
        else if (activeTab === 'account') bodyHtml = renderAccountTab(session);

        root.innerHTML = `
        <div class="adm-layout">
            <aside class="adm-sidebar" id="admSidebar">
                <div class="adm-sidebar-top">
                    <div class="adm-sidebar-brand">${esc(c.brandName)}</div>
                    <div class="adm-sidebar-sub">Hệ thống quản trị website</div>
                </div>

                <nav class="adm-nav">
                    <button type="button" class="adm-nav-btn ${activeTab === 'overview' ? 'active' : ''}" data-nav="overview"><span>📊 Tổng quan</span></button>

                    <div class="adm-nav-group-label">Nội dung Website</div>
                    <button type="button" class="adm-nav-btn ${activeTab === 'cars' ? 'active' : ''}" data-nav="cars"><span>🚘 Dòng xe &amp; Giá bán</span></button>
                    <button type="button" class="adm-nav-btn ${activeTab === 'hero' ? 'active' : ''}" data-nav="hero"><span>🖼️ Banner trang chủ</span></button>
                    <button type="button" class="adm-nav-btn ${activeTab === 'news' ? 'active' : ''}" data-nav="news"><span>📰 Tin tức &amp; Ưu đãi</span></button>

                    <div class="adm-nav-group-label">Thương hiệu &amp; Hiển thị</div>
                    <button type="button" class="adm-nav-btn ${activeTab === 'appearance' ? 'active' : ''}" data-nav="appearance"><span>🎨 Logo, Màu &amp; Câu chữ</span></button>
                    <button type="button" class="adm-nav-btn ${activeTab === 'settings' ? 'active' : ''}" data-nav="settings"><span>☎ Hotline &amp; Địa chỉ</span></button>

                    <div class="adm-nav-group-label">Khách hàng &amp; Bảo mật</div>
                    <button type="button" class="adm-nav-btn ${activeTab === 'leads' ? 'active' : ''}" data-nav="leads">
                        <span>📋 Khách đăng ký</span>
                        ${newLeadCount > 0 ? `<span class="adm-badge-count">${newLeadCount}</span>` : ''}
                    </button>
                    <button type="button" class="adm-nav-btn ${activeTab === 'account' ? 'active' : ''}" data-nav="account"><span>🔐 Tài khoản &amp; Đồng bộ</span></button>
                </nav>

                <div class="adm-sidebar-footer">
                    <div style="font-size:0.78rem;color:#94A3B8;word-break:break-all;">👤 ${esc(session.email)}</div>
                    <a href="./index.html" target="_blank" rel="noopener" class="btn btn-outline-light btn-sm" style="width:100%;">↗ Mở xem Website</a>
                    <button type="button" id="admLogoutBtn" class="btn btn-danger btn-sm" style="width:100%;">Đăng xuất</button>
                </div>
            </aside>

            <div class="adm-main">
                <header class="adm-topbar">
                    <div class="adm-topbar-left">
                        <button type="button" class="adm-mobile-toggle" id="admMobileToggle" aria-label="Mở menu">☰</button>
                        <h1 class="adm-page-title">${TAB_TITLES[activeTab] || 'Quản Trị'}</h1>
                    </div>
                    <div style="display:flex;align-items:center;gap:10px;">
                        <span class="admin-status-badge ${isOnline ? 'online' : 'local'}">
                            ${isOnline ? '● Đang trực tuyến' : '● Thử nghiệm cục bộ'}
                        </span>
                        <a href="./index.html" target="_blank" rel="noopener" class="btn btn-outline btn-sm">↗ Xem web</a>
                    </div>
                </header>

                <main class="adm-content">
                    ${bodyHtml}
                </main>
            </div>
        </div>`;

        document.querySelectorAll('[data-nav]').forEach(btn => {
            btn.addEventListener('click', () => {
                activeTab = btn.dataset.nav;
                editingCarSlug = null;
                editingNewsSlug = null;
                render();
            });
        });

        const mobBtn = document.getElementById('admMobileToggle');
        const sidebar = document.getElementById('admSidebar');
        if (mobBtn && sidebar) {
            mobBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
        }

        document.getElementById('admLogoutBtn').addEventListener('click', async () => {
            await window.VWStore.signOut();
            showToast('info', 'Đã đăng xuất khỏi trang quản trị.');
            render();
        });

        bindTabHandlers();
    }

    function renderOverviewTab() {
        const cars = window.VWStore.getCars();
        const news = window.VWStore.getNews();
        const c = window.VWStore.getContact();
        const newLeads = cachedLeads.filter(l => (l.status || 'Mới') === 'Mới').length;
        const totalVariants = cars.reduce((sum, x) => sum + ((x.variants || []).length), 0);

        return `
        <div class="adm-stats-grid">
            <div class="adm-stat-card">
                <div class="adm-stat-label">Tổng số dòng xe</div>
                <div class="adm-stat-value">${cars.length}</div>
                <div style="font-size:0.78rem;color:#64748B;margin-top:4px;">${totalVariants} phiên bản giá</div>
            </div>
            <div class="adm-stat-card">
                <div class="adm-stat-label">Khách mới đăng ký</div>
                <div class="adm-stat-value" style="color:#DC2626;">${newLeads}</div>
                <div style="font-size:0.78rem;color:#64748B;margin-top:4px;">Tổng cộng ${cachedLeads.length} lượt</div>
            </div>
            <div class="adm-stat-card">
                <div class="adm-stat-label">Bài viết tin tức</div>
                <div class="adm-stat-value">${news.length}</div>
                <div style="font-size:0.78rem;color:#64748B;margin-top:4px;">Khuyến mãi &amp; đánh giá</div>
            </div>
            <div class="adm-stat-card">
                <div class="adm-stat-label">Hotline đang hiển thị</div>
                <div class="adm-stat-value" style="font-size:1.25rem;color:#0057B8;margin-top:10px;">${esc(c.phoneDisplay)}</div>
                <div style="font-size:0.76rem;color:#64748B;margin-top:4px;word-break:break-all;">${esc(c.email)}</div>
            </div>
        </div>

        <div class="admin-card">
            <h2 style="margin:0 0 6px;color:#071A34;font-size:1.12rem;">Bạn muốn chỉnh sửa gì hôm nay?</h2>
            <p style="margin:0 0 18px;font-size:0.88rem;color:#64748B;">Chọn nhanh một mục bên dưới — mọi thay đổi sau khi bấm <strong>Lưu</strong> sẽ cập nhật ngay trên trang web.</p>
            <div class="adm-quick-grid">
                <button type="button" class="adm-quick-card" data-jump="cars">
                    <div class="adm-quick-icon">🚘</div>
                    <div>
                        <div style="font-weight:800;color:#071A34;">Sửa giá xe / Thêm dòng xe mới</div>
                        <div style="font-size:0.82rem;color:#64748B;">Đổi giá niêm yết, khuyến mãi, ảnh và thông số từng xe</div>
                    </div>
                </button>
                <button type="button" class="adm-quick-card" data-jump="settings">
                    <div class="adm-quick-icon">☎</div>
                    <div>
                        <div style="font-weight:800;color:#071A34;">Đổi Hotline, Email &amp; Địa chỉ Showroom</div>
                        <div style="font-size:0.82rem;color:#64748B;">Tự động cập nhật toàn bộ nút gọi, Zalo và footer</div>
                    </div>
                </button>
                <button type="button" class="adm-quick-card" data-jump="appearance">
                    <div class="adm-quick-icon">🎨</div>
                    <div>
                        <div style="font-weight:800;color:#071A34;">Đổi Logo, Màu sắc &amp; Câu chữ khuyến mãi</div>
                        <div style="font-size:0.82rem;color:#64748B;">Tải logo đại lý, đổi màu chủ đạo, bật/tắt khối trang chủ</div>
                    </div>
                </button>
                <button type="button" class="adm-quick-card" data-jump="leads">
                    <div class="adm-quick-icon" style="background:#FEF2F2;color:#DC2626;">📋</div>
                    <div>
                        <div style="font-weight:800;color:#071A34;">Xem khách vừa để lại số điện thoại</div>
                        <div style="font-size:0.82rem;color:#64748B;">Bấm gọi lại hoặc đánh dấu trạng thái chăm sóc</div>
                    </div>
                </button>
            </div>
        </div>`;
    }

    function renderCarsTab() {
        const cars = window.VWStore.getCars();
        if (editingCarSlug !== null) {
            const isNew = editingCarSlug === '__NEW__';
            const car = isNew
                ? {
                    slug: '',
                    name: '',
                    tagline: '',
                    segment: 'SUV 5 Chỗ',
                    categoryKey: 'suv-coupe-hang-sang',
                    fuelType: 'Xăng 2.0L TSI',
                    isPureElectric: false,
                    seats: 5,
                    badge: 'Mới',
                    imageUrl: './wwwroot/images/vw-tiguan.jpg',
                    summary: '',
                    promotionHighlight: '',
                    highlights: [],
                    variants: [{ id: 'v-' + Date.now(), name: 'Bản Tiêu Chuẩn', listPrice: 1500000000, engine: '2.0L TSI', power: '220 PS', transmission: '7DSG', promoNote: '' }],
                    colors: [{ name: 'Trắng Ngọc Trai', hex: '#F8FAFC' }, { name: 'Đen Huyền Bí', hex: '#111827' }],
                    specs: [{ group: 'Thông số cơ bản', items: [['Kích thước (DxRxC)', '4.800 x 1.900 x 1.700 mm'], ['Động cơ', '2.0L TSI Turbo']] }]
                }
                : cars.find(c => c.slug === editingCarSlug) || cars[0];

            const flatSpecs = [];
            (car.specs || []).forEach(g => (g.items || []).forEach(([k, v]) => flatSpecs.push({ group: g.group, label: k, value: v })));

            return `
            <div style="margin-bottom:16px;">
                <button type="button" class="btn btn-outline btn-sm" id="cancelCarEditBtn">← Quay lại danh sách xe</button>
            </div>
            <form id="carEditorForm">
                <div class="admin-card">
                    <h2 class="adm-step-title"><span class="adm-step-num">1</span> Thông tin chung &amp; Khuyến mãi của xe</h2>
                    <div class="form-grid">
                        <div class="form-group"><label class="form-label">Tên dòng xe *</label><input type="text" id="cfName" class="form-control" value="${esc(car.name)}" placeholder="Ví dụ: Volkswagen Viloran" required /></div>
                        <div class="form-group"><label class="form-label">Phân khúc</label><input type="text" id="cfSegment" class="form-control" value="${esc(car.segment)}" placeholder="Ví dụ: MPV Hạng Sang 7 Chỗ" /></div>
                        <div class="form-group"><label class="form-label">Nhóm hiển thị khi lọc</label>
                            <select id="cfCat" class="form-control">
                                <option value="mpv-hang-sang" ${car.categoryKey === 'mpv-hang-sang' ? 'selected' : ''}>MPV Hạng Sang</option>
                                <option value="suv-co-lon" ${car.categoryKey === 'suv-co-lon' ? 'selected' : ''}>SUV Cỡ Lớn 6-7 Chỗ</option>
                                <option value="suv-coupe-hang-sang" ${car.categoryKey === 'suv-coupe-hang-sang' ? 'selected' : ''}>SUV Coupé &amp; Đầu Bảng</option>
                                <option value="suv-do-thi-hatchback" ${car.categoryKey === 'suv-do-thi-hatchback' ? 'selected' : ''}>SUV Đô Thị &amp; Hatchback</option>
                            </select>
                        </div>
                        <div class="form-group"><label class="form-label">Nhãn nổi bật trên ảnh (Badge)</label><input type="text" id="cfBadge" class="form-control" value="${esc(car.badge)}" placeholder="Ví dụ: Bán Chạy Nhất" /></div>
                        <div class="form-group"><label class="form-label">Động cơ / Nhiên liệu</label><input type="text" id="cfFuel" class="form-control" value="${esc(car.fuelType)}" /></div>
                        <div class="form-group"><label class="form-label">Số chỗ ngồi</label><input type="number" id="cfSeats" class="form-control" value="${car.seats || 5}" min="2" max="16" /></div>
                        <div class="form-group full"><label class="form-label">Câu khẩu hiệu ngắn (Tagline)</label><input type="text" id="cfTagline" class="form-control" value="${esc(car.tagline)}" /></div>
                        <div class="form-group full"><label class="form-label">🎁 Câu chữ khuyến mãi tháng này</label><input type="text" id="cfPromo" class="form-control" value="${esc(car.promotionHighlight)}" /></div>
                        <div class="form-group full"><label class="form-label">Mô tả giới thiệu xe</label><textarea id="cfSummary" rows="3" class="form-control">${esc(car.summary)}</textarea></div>
                        <div class="form-group full"><label class="form-label">Các điểm nổi bật (mỗi dòng 1 ý)</label><textarea id="cfHighlights" rows="4" class="form-control">${esc((car.highlights || []).join('\n'))}</textarea></div>
                        <input type="hidden" id="cfSlug" value="${esc(car.slug)}" />
                    </div>
                </div>

                <div class="admin-card">
                    <h2 class="adm-step-title"><span class="adm-step-num">2</span> Ảnh đại diện của xe</h2>
                    <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;">
                        <img id="cfImgPreview" src="${esc(car.imageUrl)}" class="admin-img-preview" alt="Preview" />
                        <div style="flex:1;min-width:240px;">
                            <label class="form-label" style="display:block;margin-bottom:6px;">Chọn ảnh từ máy tính / điện thoại:</label>
                            <input type="file" id="cfImageFile" accept="image/*" class="form-control" style="margin-bottom:10px;" />
                            <label class="form-label" style="display:block;margin-bottom:6px;">Hoặc đường dẫn ảnh:</label>
                            <input type="text" id="cfImageUrl" class="form-control" value="${esc(car.imageUrl)}" />
                        </div>
                    </div>
                </div>

                <div class="admin-card">
                    <div class="admin-toolbar" style="margin-bottom:10px;">
                        <h2 class="adm-step-title" style="margin:0;"><span class="adm-step-num">3</span> Bảng giá các phiên bản</h2>
                        <button type="button" class="btn btn-primary btn-sm" id="addVariantRowBtn">+ Thêm phiên bản</button>
                    </div>
                    <p class="adm-helper">Nhập giá niêm yết bằng số VNĐ (ví dụ <code>2088000000</code> cho 2 tỷ 088 triệu). Website sẽ tự định dạng dấu chấm và tự tính giá lăn bánh.</p>
                    <div id="variantsContainer">
                        ${(car.variants || []).map(v => variantRowHtml(v)).join('')}
                    </div>
                </div>

                <div class="admin-card">
                    <div class="admin-toolbar" style="margin-bottom:10px;">
                        <h2 class="adm-step-title" style="margin:0;"><span class="adm-step-num">4</span> Màu sắc &amp; Thông số kỹ thuật (Tùy chọn)</h2>
                        <div style="display:flex;gap:8px;">
                            <button type="button" class="btn btn-outline btn-sm" id="addColorRowBtn">+ Thêm màu</button>
                            <button type="button" class="btn btn-outline btn-sm" id="addSpecRowBtn">+ Thêm thông số</button>
                        </div>
                    </div>
                    <div style="font-size:0.84rem;font-weight:700;color:#475569;margin-bottom:8px;">Màu ngoại thất:</div>
                    <div id="colorsContainer" style="margin-bottom:16px;">
                        ${(car.colors || []).map(col => colorRowHtml(col)).join('')}
                    </div>
                    <div style="font-size:0.84rem;font-weight:700;color:#475569;margin-bottom:8px;">Thông số kỹ thuật (Nhóm • Tên thông số • Giá trị):</div>
                    <div id="specsContainer">
                        ${flatSpecs.map(sp => specRowHtml(sp)).join('')}
                    </div>
                </div>

                <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
                    <button type="submit" class="btn btn-danger btn-lg">💾 Lưu Dòng Xe Này</button>
                    <button type="button" class="btn btn-outline" id="cancelCarEditBtn2">Hủy bỏ</button>
                </div>
            </form>`;
        }

        const filtered = cars.filter(c => !carSearchQuery || c.name.toLowerCase().includes(carSearchQuery.toLowerCase()) || (c.segment || '').toLowerCase().includes(carSearchQuery.toLowerCase()));

        return `
        <div class="admin-card">
            <div class="admin-toolbar">
                <input type="search" id="carSearchInput" class="form-control" style="max-width:320px;" placeholder="🔍 Tìm tên dòng xe..." value="${esc(carSearchQuery)}" />
                <button type="button" class="btn btn-primary" id="addNewCarBtn">+ Thêm Dòng Xe Mới</button>
            </div>
            <div class="admin-item-list">
                ${filtered.map(c => {
                    const minP = c.variants && c.variants.length ? Math.min(...c.variants.map(v => Number(v.listPrice) || 0)) : 0;
                    return `
                    <div class="admin-car-row">
                        <img src="${esc(c.imageUrl)}" alt="${esc(c.name)}" class="admin-car-thumb" />
                        <div style="flex:1;min-width:0;">
                            <div style="font-weight:800;color:#071A34;">${esc(c.name)}</div>
                            <div style="font-size:0.8rem;color:#64748B;">${esc(c.segment)} • ${(c.variants || []).length} phiên bản</div>
                            <div style="font-size:0.9rem;font-weight:800;color:#DC2626;margin-top:2px;">Từ ${fmt(minP)}</div>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:6px;">
                            <button type="button" class="btn btn-primary btn-sm" data-edit-car="${esc(c.slug)}">Sửa xe &amp; giá</button>
                            <button type="button" class="btn btn-outline btn-sm" style="color:#DC2626;border-color:#FECACA;" data-del-car="${esc(c.slug)}">Xóa</button>
                        </div>
                    </div>`;
                }).join('')}
            </div>
        </div>`;
    }

    function variantRowHtml(v = {}) {
        return `
        <div class="admin-variant-row" data-vid="${esc(v.id || ('v-' + Math.random().toString(36).slice(2, 7)))}">
            <input type="text" class="form-control v-name" placeholder="Tên phiên bản *" value="${esc(v.name)}" required />
            <input type="number" class="form-control v-price" placeholder="Giá VNĐ *" value="${v.listPrice || 0}" step="1000000" required />
            <input type="text" class="form-control v-engine" placeholder="Động cơ" value="${esc(v.engine)}" />
            <input type="text" class="form-control v-power" placeholder="Công suất" value="${esc(v.power)}" />
            <input type="text" class="form-control v-promo" placeholder="Ghi chú ưu đãi" value="${esc(v.promoNote)}" />
            <button type="button" class="btn btn-danger btn-sm" title="Xóa phiên bản" onclick="this.closest('.admin-variant-row').remove()">✕</button>
        </div>`;
    }

    function colorRowHtml(col = { name: '', hex: '#FFFFFF' }) {
        return `
        <div class="admin-variant-row color-edit-row" style="grid-template-columns:1fr 90px auto;">
            <input type="text" class="form-control c-name" placeholder="Tên màu (vd: Trắng Ngọc Trai)" value="${esc(col.name)}" />
            <input type="color" class="form-control c-hex" style="height:42px;padding:3px;" value="${esc(col.hex || '#FFFFFF')}" />
            <button type="button" class="btn btn-danger btn-sm" onclick="this.closest('.color-edit-row').remove()">✕</button>
        </div>`;
    }

    function specRowHtml(sp = { group: 'Thông số cơ bản', label: '', value: '' }) {
        return `
        <div class="admin-variant-row spec-edit-row" style="grid-template-columns:1fr 1fr 1.3fr auto;">
            <input type="text" class="form-control s-group" placeholder="Nhóm thông số" value="${esc(sp.group)}" />
            <input type="text" class="form-control s-label" placeholder="Tên thông số" value="${esc(sp.label)}" />
            <input type="text" class="form-control s-value" placeholder="Giá trị" value="${esc(sp.value)}" />
            <button type="button" class="btn btn-danger btn-sm" onclick="this.closest('.spec-edit-row').remove()">✕</button>
        </div>`;
    }

    function renderHeroSlideCard(s, i) {
        return `
        <div class="admin-card" data-slide-card>
            <div class="admin-toolbar" style="margin-bottom:12px;">
                <h2 class="adm-step-title" style="margin:0;"><span class="adm-step-num">${i + 1}</span> Banner Trang Chủ #${i + 1}</h2>
                <button type="button" class="btn btn-outline btn-sm" style="color:#DC2626;border-color:#FECACA;" onclick="this.closest('[data-slide-card]').remove()">Xóa banner này</button>
            </div>
            <div class="form-grid">
                <div class="form-group"><label class="form-label">Nhãn nhỏ phía trên</label><input type="text" class="form-control h-pill" value="${esc(s.pill)}" /></div>
                <div class="form-group"><label class="form-label">Giá hiển thị</label><input type="text" class="form-control h-price" value="${esc(s.priceText)}" /></div>
                <div class="form-group full"><label class="form-label">Tiêu đề lớn</label><input type="text" class="form-control h-title" value="${esc(s.title)}" /></div>
                <div class="form-group full"><label class="form-label">Mô tả ngắn</label><textarea rows="2" class="form-control h-desc">${esc(s.desc)}</textarea></div>
                <div class="form-group"><label class="form-label">Câu khuyến mãi</label><input type="text" class="form-control h-promo" value="${esc(s.promoText)}" /></div>
                <div class="form-group"><label class="form-label">Tên xe gắn nút Báo giá</label><input type="text" class="form-control h-car" value="${esc(s.carName)}" /></div>
                <div class="form-group full">
                    <label class="form-label">Ảnh nền Banner</label>
                    <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">
                        <img src="${esc(s.imageUrl)}" class="admin-img-preview h-prev" />
                        <div style="flex:1;min-width:220px;">
                            <input type="file" accept="image/*" class="form-control h-file" style="margin-bottom:8px;" />
                            <input type="text" class="form-control h-img" value="${esc(s.imageUrl)}" />
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
    }

    function renderHeroTab() {
        const slides = window.VWStore.getHeroSlides();
        return `
        <div class="admin-toolbar">
            <div style="font-size:0.9rem;color:#475569;">Chỉnh sửa ảnh và chữ chạy trên đầu trang chủ.</div>
            <button type="button" class="btn btn-primary btn-sm" id="addHeroSlideBtn">+ Thêm Banner Mới</button>
        </div>
        <form id="heroForm">
            <div id="heroSlidesList">${slides.map((s, i) => renderHeroSlideCard(s, i)).join('')}</div>
            <button type="submit" class="btn btn-danger btn-lg">💾 Lưu Tất Cả Banner</button>
        </form>`;
    }

    function renderAppearanceTab() {
        const c = window.VWStore.getContact();
        const th = c.theme || { navy: '#071A34', primary: '#0057B8', accent: '#DC2626' };
        const sec = c.sections || {};
        const cp = c.homeCopy || {};

        return `
        <form id="appearanceForm">
            <div class="admin-card">
                <h2 class="adm-step-title"><span class="adm-step-num">1</span> Logo Đại Lý &amp; Ảnh Showroom</h2>
                <div class="form-grid">
                    <div class="form-group">
                        <label class="form-label">Logo riêng (chọn file ảnh từ máy, để trống sẽ dùng logo VW mặc định)</label>
                        <div style="display:flex;gap:12px;align-items:center;margin-bottom:8px;">
                            <img id="apLogoPrev" src="${esc(c.logoUrl || './wwwroot/images/showroom-3s.jpg')}" style="height:54px;max-width:160px;object-fit:contain;border:1px solid #CBD5E1;border-radius:8px;padding:4px;background:#F8FAFC;${c.logoUrl ? '' : 'opacity:0.25;'}" />
                            <button type="button" class="btn btn-outline btn-sm" id="resetLogoBtn">Dùng logo mặc định</button>
                        </div>
                        <input type="file" id="apLogoFile" accept="image/*" class="form-control" style="margin-bottom:6px;" />
                        <input type="text" id="apLogoUrl" class="form-control" value="${esc(c.logoUrl || '')}" placeholder="Hoặc dán link ảnh logo..." />
                    </div>
                    <div class="form-group">
                        <label class="form-label">Ảnh Showroom (hiển thị tại Trang chủ, Giới thiệu &amp; Liên hệ)</label>
                        <div style="margin-bottom:8px;"><img id="apShowroomPrev" src="${esc(c.showroomImageUrl || './wwwroot/images/showroom-3s.jpg')}" class="admin-img-preview" /></div>
                        <input type="file" id="apShowroomFile" accept="image/*" class="form-control" style="margin-bottom:6px;" />
                        <input type="text" id="apShowroomUrl" class="form-control" value="${esc(c.showroomImageUrl || './wwwroot/images/showroom-3s.jpg')}" />
                    </div>
                </div>
            </div>

            <div class="admin-card">
                <h2 class="adm-step-title"><span class="adm-step-num">2</span> Màu Sắc Giao Diện &amp; Ẩn/Hiện Khối Trang Chủ</h2>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
                    ${THEME_PRESETS.map((p, idx) => `<button type="button" class="btn btn-outline btn-sm theme-preset-btn" data-preset="${idx}">🎨 ${p.name}</button>`).join('')}
                </div>
                <div class="form-grid" style="grid-template-columns:repeat(3,1fr);">
                    <div class="form-group"><label class="form-label">Màu nền tối (Header / Footer)</label><input type="color" id="thNavy" class="form-control" style="height:44px;padding:4px;" value="${esc(th.navy)}" /></div>
                    <div class="form-group"><label class="form-label">Màu xanh chủ đạo</label><input type="color" id="thPrimary" class="form-control" style="height:44px;padding:4px;" value="${esc(th.primary)}" /></div>
                    <div class="form-group"><label class="form-label">Màu nổi bật (Giá / Báo giá)</label><input type="color" id="thAccent" class="form-control" style="height:44px;padding:4px;" value="${esc(th.accent)}" /></div>
                </div>
                <div style="margin-top:14px;padding-top:14px;border-top:1px solid #E2E8F0;display:flex;gap:20px;flex-wrap:wrap;">
                    <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" id="secQuick" ${sec.showQuickStrip !== false ? 'checked' : ''} /> Thanh 4 nút nhanh</label>
                    <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" id="secConsult" ${sec.showConsultBlock !== false ? 'checked' : ''} /> Khối Ưu đãi &amp; Form báo giá</label>
                    <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" id="secShowroom" ${sec.showShowroomBlock !== false ? 'checked' : ''} /> Khối Showroom</label>
                    <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" id="secNews" ${sec.showNewsBlock !== false ? 'checked' : ''} /> Khối Tin tức</label>
                </div>
            </div>

            <div class="admin-card">
                <h2 class="adm-step-title"><span class="adm-step-num">3</span> Câu Chữ Khuyến Mãi, Tiêu Đề &amp; Giới Thiệu</h2>
                <div class="form-grid">
                    <div class="form-group"><label class="form-label">Nhãn mục Sản phẩm</label><input type="text" id="cpCatEye" class="form-control" value="${esc(cp.catalogEyebrow)}" /></div>
                    <div class="form-group"><label class="form-label">Tiêu đề mục Sản phẩm</label><input type="text" id="cpCatTitle" class="form-control" value="${esc(cp.catalogTitle)}" /></div>
                    <div class="form-group full"><label class="form-label">Mô tả mục Sản phẩm</label><input type="text" id="cpCatSub" class="form-control" value="${esc(cp.catalogSubtitle)}" /></div>

                    <div class="form-group"><label class="form-label">Nhãn khối Khuyến mãi / Trả góp</label><input type="text" id="cpProEye" class="form-control" value="${esc(cp.promoEyebrow)}" /></div>
                    <div class="form-group"><label class="form-label">Tiêu đề khối Khuyến mãi / Trả góp</label><input type="text" id="cpProTitle" class="form-control" value="${esc(cp.promoTitle)}" /></div>
                    <div class="form-group full"><label class="form-label">Mô tả khối Khuyến mãi</label><textarea rows="2" id="cpProSub" class="form-control">${esc(cp.promoSubtitle)}</textarea></div>

                    <div class="form-group"><label class="form-label">Ô quyền lợi 1 (Tiêu đề)</label><input type="text" id="cpB1T" class="form-control" value="${esc(cp.benefit1Title)}" /></div>
                    <div class="form-group"><label class="form-label">Ô quyền lợi 1 (Nội dung)</label><input type="text" id="cpB1D" class="form-control" value="${esc(cp.benefit1Desc)}" /></div>
                    <div class="form-group"><label class="form-label">Ô quyền lợi 2 (Tiêu đề)</label><input type="text" id="cpB2T" class="form-control" value="${esc(cp.benefit2Title)}" /></div>
                    <div class="form-group"><label class="form-label">Ô quyền lợi 2 (Nội dung)</label><input type="text" id="cpB2D" class="form-control" value="${esc(cp.benefit2Desc)}" /></div>
                    <div class="form-group"><label class="form-label">Ô quyền lợi 3 (Tiêu đề)</label><input type="text" id="cpB3T" class="form-control" value="${esc(cp.benefit3Title)}" /></div>
                    <div class="form-group"><label class="form-label">Ô quyền lợi 3 (Nội dung)</label><input type="text" id="cpB3D" class="form-control" value="${esc(cp.benefit3Desc)}" /></div>

                    <div class="form-group"><label class="form-label">Nhãn khối Showroom</label><input type="text" id="cpShEye" class="form-control" value="${esc(cp.showroomEyebrow)}" /></div>
                    <div class="form-group"><label class="form-label">Tiêu đề khối Showroom</label><input type="text" id="cpShHead" class="form-control" value="${esc(cp.showroomHeading)}" /></div>
                    <div class="form-group full"><label class="form-label">Mô tả Showroom</label><textarea rows="2" id="cpShDesc" class="form-control">${esc(cp.showroomDesc)}</textarea></div>

                    <div class="form-group full"><label class="form-label">Tiêu đề Trang Giới Thiệu</label><input type="text" id="cpAbHead" class="form-control" value="${esc(cp.aboutHeading)}" /></div>
                    <div class="form-group full"><label class="form-label">Nội dung Trang Giới Thiệu</label><textarea rows="3" id="cpAbBody" class="form-control">${esc(cp.aboutBody)}</textarea></div>
                    <div class="form-group full"><label class="form-label">Đoạn giới thiệu ở Chân trang (Footer)</label><textarea rows="2" id="cpFooterDesc" class="form-control">${esc(c.footerDesc)}</textarea></div>
                </div>
            </div>
            <button type="submit" class="btn btn-danger btn-lg">💾 Lưu Toàn Bộ Giao Diện &amp; Nội Dung</button>
        </form>`;
    }

    function renderSettingsTab() {
        const c = window.VWStore.getContact();
        return `
        <div class="admin-card">
            <h2 class="adm-step-title"><span class="adm-step-num">☎</span> Thông Tin Liên Hệ &amp; Địa Chỉ Showroom</h2>
            <p class="adm-helper">Sửa tại đây sẽ tự động cập nhật tất cả nút Gọi điện, Zalo, SMS, Email và Địa chỉ trên toàn website.</p>
            <form id="settingsForm">
                <div class="form-grid">
                    <div class="form-group"><label class="form-label">Tên đại lý (Header)</label><input type="text" id="sfBrand" class="form-control" value="${esc(c.brandName)}" required /></div>
                    <div class="form-group"><label class="form-label">Dòng phụ dưới Logo</label><input type="text" id="sfSub" class="form-control" value="${esc(c.brandSub)}" /></div>
                    <div class="form-group full"><label class="form-label">Tên đầy đủ Showroom</label><input type="text" id="sfTitle" class="form-control" value="${esc(c.showroomTitle)}" /></div>
                    <div class="form-group"><label class="form-label">Số điện thoại / Zalo (viết liền không dấu)</label><input type="text" id="sfPhoneRaw" class="form-control" value="${esc(c.phoneRaw)}" required /></div>
                    <div class="form-group"><label class="form-label">Số điện thoại hiển thị</label><input type="text" id="sfPhoneDisp" class="form-control" value="${esc(c.phoneDisplay)}" required /></div>
                    <div class="form-group"><label class="form-label">Email nhận báo giá</label><input type="email" id="sfEmail" class="form-control" value="${esc(c.email)}" required /></div>
                    <div class="form-group"><label class="form-label">Giờ làm việc</label><input type="text" id="sfHours" class="form-control" value="${esc(c.workingHours)}" /></div>
                    <div class="form-group full"><label class="form-label">Địa chỉ Showroom trưng bày</label><input type="text" id="sfAddr" class="form-control" value="${esc(c.showroomAddress)}" /></div>
                    <div class="form-group full"><label class="form-label">Địa chỉ Xưởng dịch vụ</label><input type="text" id="sfSvcAddr" class="form-control" value="${esc(c.serviceAddress)}" /></div>
                </div>
                <button type="submit" class="btn btn-danger btn-lg">💾 Lưu Thông Tin Liên Hệ</button>
            </form>
        </div>`;
    }

    function renderNewsTab() {
        const news = window.VWStore.getNews();
        if (editingNewsSlug !== null) {
            const isNew = editingNewsSlug === '__NEW__';
            const art = isNew
                ? { slug: '', title: '', category: 'Khuyến Mãi', date: new Date().toLocaleDateString('vi-VN'), imageUrl: './wwwroot/images/vw-hero-viloran.jpg', excerpt: '', body: [] }
                : news.find(n => n.slug === editingNewsSlug) || news[0];
            return `
            <div style="margin-bottom:14px;"><button type="button" class="btn btn-outline btn-sm" id="cancelNewsBtn">← Quay lại danh sách bài viết</button></div>
            <div class="admin-card">
                <h2 style="margin-top:0;color:#071A34;">${isNew ? 'Đăng Bài Viết Mới' : 'Chỉnh Sửa Bài Viết'}</h2>
                <form id="newsEditorForm">
                    <div class="form-grid">
                        <div class="form-group full"><label class="form-label">Tiêu đề bài viết *</label><input type="text" id="nfTitle" class="form-control" value="${esc(art.title)}" required /></div>
                        <div class="form-group"><label class="form-label">Chuyên mục</label><input type="text" id="nfCat" class="form-control" value="${esc(art.category)}" /></div>
                        <div class="form-group"><label class="form-label">Ngày đăng</label><input type="text" id="nfDate" class="form-control" value="${esc(art.date)}" /></div>
                        <div class="form-group full"><label class="form-label">Tóm tắt ngắn</label><textarea id="nfExcerpt" rows="2" class="form-control">${esc(art.excerpt)}</textarea></div>
                        <div class="form-group full"><label class="form-label">Nội dung bài viết (xuống dòng để tách đoạn)</label><textarea id="nfBody" rows="6" class="form-control">${esc((art.body || []).join('\n\n'))}</textarea></div>
                        <div class="form-group full">
                            <label class="form-label">Ảnh bìa bài viết</label>
                            <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">
                                <img id="nfImgPreview" src="${esc(art.imageUrl)}" class="admin-img-preview" />
                                <div style="flex:1;min-width:220px;">
                                    <input type="file" id="nfImageFile" accept="image/*" class="form-control" style="margin-bottom:8px;" />
                                    <input type="text" id="nfImageUrl" class="form-control" value="${esc(art.imageUrl)}" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <button type="submit" class="btn btn-danger btn-lg">💾 Lưu Bài Viết</button>
                </form>
            </div>`;
        }

        return `
        <div class="admin-card">
            <div class="admin-toolbar">
                <div style="font-weight:700;color:#071A34;">Tổng cộng ${news.length} bài viết</div>
                <button type="button" class="btn btn-primary" id="addNewsBtn">+ Đăng Bài Mới</button>
            </div>
            <div class="admin-item-list">
                ${news.map(n => `
                <div class="admin-car-row">
                    <img src="${esc(n.imageUrl)}" class="admin-car-thumb" alt="${esc(n.title)}" />
                    <div style="flex:1;min-width:0;">
                        <div style="font-size:0.76rem;color:#0057B8;font-weight:700;">${esc(n.category)} • ${esc(n.date)}</div>
                        <div style="font-weight:700;color:#071A34;font-size:0.92rem;">${esc(n.title)}</div>
                    </div>
                    <div style="display:flex;flex-direction:column;gap:6px;">
                        <button type="button" class="btn btn-primary btn-sm" data-edit-news="${esc(n.slug)}">Sửa</button>
                        <button type="button" class="btn btn-outline btn-sm" style="color:#DC2626;border-color:#FECACA;" data-del-news="${esc(n.slug)}">Xóa</button>
                    </div>
                </div>`).join('')}
            </div>
        </div>`;
    }

    function renderLeadsTab() {
        const list = cachedLeads.filter(l => leadFilter === 'all' || (l.status || 'Mới') === leadFilter);
        return `
        <div class="admin-card">
            <div class="admin-toolbar">
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    ${['all', 'Mới', 'Đã gọi', 'Hẹn lái thử', 'Đã chốt'].map(st => `
                        <button type="button" class="btn btn-sm ${leadFilter === st ? 'btn-primary' : 'btn-outline'}" data-lead-filter="${st}">
                            ${st === 'all' ? `Tất cả (${cachedLeads.length})` : st}
                        </button>`).join('')}
                </div>
            </div>
            ${list.length === 0
                ? '<p style="color:#64748B;">Không có khách hàng nào ở mục này.</p>'
                : `<div class="table-wrap"><table class="price-table">
                    <thead><tr><th>Khách hàng</th><th>Số điện thoại</th><th>Dòng xe &amp; Nhu cầu</th><th>Trạng thái</th><th></th></tr></thead>
                    <tbody>
                        ${list.map(l => `
                        <tr>
                            <td>
                                <strong>${esc(l.fullName)}</strong>
                                <div style="font-size:0.78rem;color:#64748B;">#${esc(l.id)} • ${esc(l.createdAt)}</div>
                            </td>
                            <td>
                                <a href="tel:${esc(l.phone)}" class="btn btn-danger btn-sm" style="padding:5px 10px;font-size:0.8rem;">☎ ${esc(l.phone)}</a>
                                ${l.email ? `<div style="font-size:0.78rem;margin-top:4px;">${esc(l.email)}</div>` : ''}
                            </td>
                            <td>
                                <strong>${esc(l.carModel || 'Chưa chọn')}</strong> <span class="car-meta-pill">${esc(l.requestType)}</span>
                                <div style="font-size:0.8rem;color:#64748B;margin-top:2px;">${esc(l.province)} ${l.paymentMethod ? '• ' + esc(l.paymentMethod) : ''}</div>
                                ${l.note ? `<div style="font-size:0.82rem;color:#0F172A;margin-top:4px;">"${esc(l.note)}"</div>` : ''}
                            </td>
                            <td>
                                <select class="status-select" data-lead-status="${esc(l.id)}">
                                    <option ${l.status === 'Mới' ? 'selected' : ''}>Mới</option>
                                    <option ${l.status === 'Đã gọi' ? 'selected' : ''}>Đã gọi</option>
                                    <option ${l.status === 'Hẹn lái thử' ? 'selected' : ''}>Hẹn lái thử</option>
                                    <option ${l.status === 'Đã chốt' ? 'selected' : ''}>Đã chốt</option>
                                </select>
                            </td>
                            <td><button type="button" class="btn btn-outline btn-sm" style="color:#DC2626;" data-del-lead="${esc(l.id)}">Xóa</button></td>
                        </tr>`).join('')}
                    </tbody>
                </table></div>`}
        </div>`;
    }

    function renderAccountTab(session) {
        const isOnline = window.VWStore.isSupabaseEnabled();
        return `
        <div class="calc-grid">
            <div class="admin-card">
                <h2 class="adm-step-title"><span class="adm-step-num">🔐</span> Đổi Mật Khẩu Đăng Nhập</h2>
                <p class="adm-helper">Tài khoản đang dùng: <strong>${esc(session.email)}</strong></p>
                <form id="changePassForm">
                    <div class="form-group"><label class="form-label">Mật khẩu mới (ít nhất 6 ký tự)</label><input type="password" id="newPass1" class="form-control" minlength="6" required /></div>
                    <div class="form-group"><label class="form-label">Nhập lại mật khẩu mới</label><input type="password" id="newPass2" class="form-control" minlength="6" required /></div>
                    <button type="submit" class="btn btn-primary">Cập Nhật Mật Khẩu</button>
                </form>
            </div>
            <div class="admin-card">
                <h2 class="adm-step-title"><span class="adm-step-num">☁</span> Đồng Bộ Lên Supabase</h2>
                <p style="font-size:0.88rem;color:#475569;">
                    ${isOnline
                        ? 'Đã kết nối Supabase thành công! Bấm nút bên dưới 1 lần đầu tiên để đẩy toàn bộ dữ liệu xe, tin tức và giao diện mặc định lên máy chủ.'
                        : 'Hiện đang chạy ở chế độ dùng thử trên máy. Điền <strong>Project URL</strong> và <strong>anon key</strong> vào <code>wwwroot/js/supabase-config.js</code> để bật đồng bộ trực tuyến.'}
                </p>
                <button type="button" class="btn btn-danger" id="seedSupabaseBtn" ${isOnline ? '' : 'disabled'}>☁ Đẩy Dữ Liệu Lên Supabase</button>
            </div>
        </div>`;
    }

    function bindHeroFileInputs() {
        document.querySelectorAll('#heroSlidesList .h-file').forEach(inp => {
            if (inp.dataset.bound) return;
            inp.dataset.bound = '1';
            inp.addEventListener('change', async () => {
                const file = inp.files[0];
                if (!file) return;
                const card = inp.closest('[data-slide-card]');
                try {
                    const url = await window.VWStore.uploadImage(file);
                    card.querySelector('.h-img').value = url;
                    card.querySelector('.h-prev').src = url;
                    showToast('success', 'Đã tải ảnh banner xong! Hãy bấm Lưu để áp dụng.');
                } catch (err) { showToast('error', 'Lỗi tải ảnh: ' + err.message); }
            });
        });
    }

    function bindTabHandlers() {
        // Overview shortcuts
        document.querySelectorAll('[data-jump]').forEach(btn => {
            btn.addEventListener('click', () => {
                activeTab = btn.dataset.jump;
                render();
            });
        });

        // Car search
        const searchInp = document.getElementById('carSearchInput');
        if (searchInp) {
            searchInp.addEventListener('input', () => {
                carSearchQuery = searchInp.value;
                const pos = searchInp.selectionStart;
                render().then(() => {
                    const el = document.getElementById('carSearchInput');
                    if (el) { el.focus(); el.setSelectionRange(pos, pos); }
                });
            });
        }

        // Cars list
        const addCarBtn = document.getElementById('addNewCarBtn');
        if (addCarBtn) addCarBtn.addEventListener('click', () => { editingCarSlug = '__NEW__'; render(); });
        document.querySelectorAll('[data-edit-car]').forEach(b => b.addEventListener('click', () => { editingCarSlug = b.dataset.editCar; render(); }));
        document.querySelectorAll('[data-del-car]').forEach(b => b.addEventListener('click', async () => {
            if (!confirm('Bạn chắc chắn muốn xóa dòng xe này?')) return;
            try {
                await window.VWStore.deleteCar(b.dataset.delCar);
                showToast('success', 'Đã xóa dòng xe!');
                render();
            } catch (err) { showToast('error', err.message); }
        }));

        // Car editor
        [document.getElementById('cancelCarEditBtn'), document.getElementById('cancelCarEditBtn2')].forEach(b => b && b.addEventListener('click', () => { editingCarSlug = null; render(); }));
        const addVar = document.getElementById('addVariantRowBtn');
        if (addVar) addVar.addEventListener('click', () => document.getElementById('variantsContainer').insertAdjacentHTML('beforeend', variantRowHtml()));
        const addCol = document.getElementById('addColorRowBtn');
        if (addCol) addCol.addEventListener('click', () => document.getElementById('colorsContainer').insertAdjacentHTML('beforeend', colorRowHtml()));
        const addSp = document.getElementById('addSpecRowBtn');
        if (addSp) addSp.addEventListener('click', () => document.getElementById('specsContainer').insertAdjacentHTML('beforeend', specRowHtml()));

        const cfFile = document.getElementById('cfImageFile');
        if (cfFile) cfFile.addEventListener('change', async () => {
            const file = cfFile.files[0];
            if (!file) return;
            try {
                const url = await window.VWStore.uploadImage(file);
                document.getElementById('cfImageUrl').value = url;
                document.getElementById('cfImgPreview').src = url;
                showToast('success', 'Đã tải ảnh xe xong!');
            } catch (err) { showToast('error', 'Lỗi tải ảnh: ' + err.message); }
        });

        const carForm = document.getElementById('carEditorForm');
        if (carForm) carForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const existing = window.VWStore.getCars().find(c => c.slug === editingCarSlug);
            const name = document.getElementById('cfName').value.trim();
            const slug = (document.getElementById('cfSlug').value.trim()) || slugify(name);
            const variants = Array.from(document.querySelectorAll('#variantsContainer .admin-variant-row')).map(row => ({
                id: row.dataset.vid || slugify(row.querySelector('.v-name').value),
                name: row.querySelector('.v-name').value.trim(),
                listPrice: Number(row.querySelector('.v-price').value) || 0,
                engine: row.querySelector('.v-engine').value.trim(),
                power: row.querySelector('.v-power').value.trim(),
                transmission: '7DSG',
                promoNote: row.querySelector('.v-promo').value.trim()
            })).filter(v => v.name);
            if (!variants.length) { showToast('error', 'Cần ít nhất 1 phiên bản giá xe.'); return; }

            const colors = Array.from(document.querySelectorAll('#colorsContainer .color-edit-row')).map(row => ({
                name: row.querySelector('.c-name').value.trim(),
                hex: row.querySelector('.c-hex').value || '#FFFFFF'
            })).filter(c => c.name);

            const specMap = new Map();
            Array.from(document.querySelectorAll('#specsContainer .spec-edit-row')).forEach(row => {
                const g = row.querySelector('.s-group').value.trim() || 'Thông số kỹ thuật';
                const l = row.querySelector('.s-label').value.trim();
                const v = row.querySelector('.s-value').value.trim();
                if (!l) return;
                if (!specMap.has(g)) specMap.set(g, []);
                specMap.get(g).push([l, v]);
            });
            const specs = Array.from(specMap.entries()).map(([group, items]) => ({ group, items }));

            const carObj = {
                ...(existing || {}),
                slug, name,
                tagline: document.getElementById('cfTagline').value.trim(),
                segment: document.getElementById('cfSegment').value.trim(),
                categoryKey: document.getElementById('cfCat').value,
                fuelType: document.getElementById('cfFuel').value.trim(),
                seats: Number(document.getElementById('cfSeats').value) || 5,
                badge: document.getElementById('cfBadge').value.trim(),
                promotionHighlight: document.getElementById('cfPromo').value.trim(),
                summary: document.getElementById('cfSummary').value.trim(),
                highlights: document.getElementById('cfHighlights').value.split('\n').map(x => x.trim()).filter(Boolean),
                imageUrl: document.getElementById('cfImageUrl').value.trim(),
                variants,
                colors: colors.length ? colors : [{ name: 'Trắng Ngọc Trai', hex: '#F8FAFC' }],
                specs
            };

            try {
                await window.VWStore.upsertCar(carObj);
                editingCarSlug = null;
                showToast('success', `Đã lưu "${carObj.name}" thành công!`);
                render();
            } catch (err) { showToast('error', 'Lỗi lưu xe: ' + err.message); }
        });

        // Appearance
        document.querySelectorAll('.theme-preset-btn').forEach(btn => btn.addEventListener('click', () => {
            const p = THEME_PRESETS[Number(btn.dataset.preset)];
            if (!p) return;
            document.getElementById('thNavy').value = p.navy;
            document.getElementById('thPrimary').value = p.primary;
            document.getElementById('thAccent').value = p.accent;
            showToast('info', `Đã chọn bộ màu: ${p.name}. Bấm Lưu để áp dụng!`);
        }));

        const resetLogoBtn = document.getElementById('resetLogoBtn');
        if (resetLogoBtn) resetLogoBtn.addEventListener('click', () => {
            document.getElementById('apLogoUrl').value = '';
            document.getElementById('apLogoPrev').style.opacity = '0.25';
        });

        const apLogoFile = document.getElementById('apLogoFile');
        if (apLogoFile) apLogoFile.addEventListener('change', async () => {
            const file = apLogoFile.files[0];
            if (!file) return;
            try {
                const url = await window.VWStore.uploadImage(file);
                document.getElementById('apLogoUrl').value = url;
                const p = document.getElementById('apLogoPrev');
                p.src = url; p.style.opacity = '1';
                showToast('success', 'Đã tải logo lên!');
            } catch (err) { showToast('error', err.message); }
        });

        const apShFile = document.getElementById('apShowroomFile');
        if (apShFile) apShFile.addEventListener('change', async () => {
            const file = apShFile.files[0];
            if (!file) return;
            try {
                const url = await window.VWStore.uploadImage(file);
                document.getElementById('apShowroomUrl').value = url;
                document.getElementById('apShowroomPrev').src = url;
                showToast('success', 'Đã tải ảnh showroom lên!');
            } catch (err) { showToast('error', err.message); }
        });

        const appForm = document.getElementById('appearanceForm');
        if (appForm) appForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            try {
                await window.VWStore.saveSettings({
                    logoUrl: document.getElementById('apLogoUrl').value.trim(),
                    showroomImageUrl: document.getElementById('apShowroomUrl').value.trim(),
                    footerDesc: document.getElementById('cpFooterDesc').value.trim(),
                    theme: {
                        navy: document.getElementById('thNavy').value,
                        primary: document.getElementById('thPrimary').value,
                        accent: document.getElementById('thAccent').value
                    },
                    sections: {
                        showQuickStrip: document.getElementById('secQuick').checked,
                        showConsultBlock: document.getElementById('secConsult').checked,
                        showShowroomBlock: document.getElementById('secShowroom').checked,
                        showNewsBlock: document.getElementById('secNews').checked
                    },
                    homeCopy: {
                        catalogEyebrow: document.getElementById('cpCatEye').value.trim(),
                        catalogTitle: document.getElementById('cpCatTitle').value.trim(),
                        catalogSubtitle: document.getElementById('cpCatSub').value.trim(),
                        promoEyebrow: document.getElementById('cpProEye').value.trim(),
                        promoTitle: document.getElementById('cpProTitle').value.trim(),
                        promoSubtitle: document.getElementById('cpProSub').value.trim(),
                        benefit1Title: document.getElementById('cpB1T').value.trim(),
                        benefit1Desc: document.getElementById('cpB1D').value.trim(),
                        benefit2Title: document.getElementById('cpB2T').value.trim(),
                        benefit2Desc: document.getElementById('cpB2D').value.trim(),
                        benefit3Title: document.getElementById('cpB3T').value.trim(),
                        benefit3Desc: document.getElementById('cpB3D').value.trim(),
                        showroomEyebrow: document.getElementById('cpShEye').value.trim(),
                        showroomHeading: document.getElementById('cpShHead').value.trim(),
                        showroomDesc: document.getElementById('cpShDesc').value.trim(),
                        aboutHeading: document.getElementById('cpAbHead').value.trim(),
                        aboutBody: document.getElementById('cpAbBody').value.trim()
                    }
                });
                showToast('success', 'Đã lưu Logo, Màu sắc & Câu chữ! Mở xem Website để kiểm tra.');
            } catch (err) { showToast('error', err.message); }
        });

        // Settings
        const setForm = document.getElementById('settingsForm');
        if (setForm) setForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            try {
                await window.VWStore.saveSettings({
                    brandName: document.getElementById('sfBrand').value.trim(),
                    brandSub: document.getElementById('sfSub').value.trim(),
                    showroomTitle: document.getElementById('sfTitle').value.trim(),
                    phoneRaw: document.getElementById('sfPhoneRaw').value.replace(/[^\d]/g, ''),
                    phoneDisplay: document.getElementById('sfPhoneDisp').value.trim(),
                    email: document.getElementById('sfEmail').value.trim(),
                    workingHours: document.getElementById('sfHours').value.trim(),
                    showroomAddress: document.getElementById('sfAddr').value.trim(),
                    serviceAddress: document.getElementById('sfSvcAddr').value.trim()
                });
                showToast('success', 'Đã cập nhật Hotline, Email & Địa chỉ Showroom!');
                render();
            } catch (err) { showToast('error', err.message); }
        });

        // Hero
        bindHeroFileInputs();
        const addHero = document.getElementById('addHeroSlideBtn');
        if (addHero) addHero.addEventListener('click', () => {
            const list = document.getElementById('heroSlidesList');
            const idx = list.querySelectorAll('[data-slide-card]').length;
            list.insertAdjacentHTML('beforeend', renderHeroSlideCard({
                pill: '★ Ưu Đãi Mới', title: 'Tiêu Đề Banner Mới', desc: 'Mô tả ngắn chương trình ưu đãi.',
                priceText: 'Liên hệ', promoText: 'Ưu đãi đặc biệt tháng này', carName: '', carSlug: '',
                imageUrl: './wwwroot/images/vw-hero-viloran.jpg'
            }, idx));
            bindHeroFileInputs();
        });

        const heroForm = document.getElementById('heroForm');
        if (heroForm) heroForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const cards = Array.from(document.querySelectorAll('#heroSlidesList [data-slide-card]'));
            if (!cards.length) { showToast('error', 'Cần giữ ít nhất 1 Banner.'); return; }
            const updated = cards.map(card => ({
                pill: card.querySelector('.h-pill').value.trim(),
                priceText: card.querySelector('.h-price').value.trim(),
                title: card.querySelector('.h-title').value.trim(),
                desc: card.querySelector('.h-desc').value.trim(),
                promoText: card.querySelector('.h-promo').value.trim(),
                carName: card.querySelector('.h-car').value.trim(),
                carSlug: '',
                imageUrl: card.querySelector('.h-img').value.trim()
            }));
            try {
                await window.VWStore.saveSettings({ heroSlides: updated });
                showToast('success', `Đã lưu ${updated.length} Banner trang chủ!`);
            } catch (err) { showToast('error', err.message); }
        });

        // News
        const addNews = document.getElementById('addNewsBtn');
        if (addNews) addNews.addEventListener('click', () => { editingNewsSlug = '__NEW__'; render(); });
        const cancelNews = document.getElementById('cancelNewsBtn');
        if (cancelNews) cancelNews.addEventListener('click', () => { editingNewsSlug = null; render(); });
        document.querySelectorAll('[data-edit-news]').forEach(b => b.addEventListener('click', () => { editingNewsSlug = b.dataset.editNews; render(); }));
        document.querySelectorAll('[data-del-news]').forEach(b => b.addEventListener('click', async () => {
            if (!confirm('Xóa bài viết này?')) return;
            await window.VWStore.deleteNews(b.dataset.delNews);
            showToast('success', 'Đã xóa bài viết!');
            render();
        }));
        const nfFile = document.getElementById('nfImageFile');
        if (nfFile) nfFile.addEventListener('change', async () => {
            const file = nfFile.files[0];
            if (!file) return;
            try {
                const url = await window.VWStore.uploadImage(file);
                document.getElementById('nfImageUrl').value = url;
                document.getElementById('nfImgPreview').src = url;
                showToast('success', 'Đã tải ảnh bìa xong!');
            } catch (err) { showToast('error', err.message); }
        });
        const newsForm = document.getElementById('newsEditorForm');
        if (newsForm) newsForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const title = document.getElementById('nfTitle').value.trim();
            const slug = (editingNewsSlug && editingNewsSlug !== '__NEW__') ? editingNewsSlug : slugify(title);
            try {
                await window.VWStore.upsertNews({
                    slug, title,
                    category: document.getElementById('nfCat').value.trim() || 'Tin Tức',
                    date: document.getElementById('nfDate').value.trim(),
                    excerpt: document.getElementById('nfExcerpt').value.trim(),
                    body: document.getElementById('nfBody').value.split(/\n+/).map(x => x.trim()).filter(Boolean),
                    imageUrl: document.getElementById('nfImageUrl').value.trim()
                });
                editingNewsSlug = null;
                showToast('success', 'Đã lưu bài viết!');
                render();
            } catch (err) { showToast('error', err.message); }
        });

        // Leads
        document.querySelectorAll('[data-lead-filter]').forEach(b => b.addEventListener('click', () => { leadFilter = b.dataset.leadFilter; render(); }));
        document.querySelectorAll('[data-lead-status]').forEach(sel => sel.addEventListener('change', async () => {
            try {
                await window.VWStore.updateLeadStatus(sel.dataset.leadStatus, sel.value);
                const found = cachedLeads.find(x => x.id === sel.dataset.leadStatus);
                if (found) found.status = sel.value;
                showToast('success', 'Đã cập nhật trạng thái khách hàng!');
            } catch (err) { showToast('error', err.message); }
        }));
        document.querySelectorAll('[data-del-lead]').forEach(b => b.addEventListener('click', async () => {
            if (!confirm('Xóa thông tin khách hàng này?')) return;
            await window.VWStore.deleteLead(b.dataset.delLead);
            showToast('success', 'Đã xóa!');
            render();
        }));

        // Account
        const passForm = document.getElementById('changePassForm');
        if (passForm) passForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const p1 = document.getElementById('newPass1').value;
            const p2 = document.getElementById('newPass2').value;
            if (p1 !== p2) { showToast('error', 'Hai mật khẩu nhập lại không khớp.'); return; }
            try {
                await window.VWStore.updatePassword(p1);
                showToast('success', 'Đã đổi mật khẩu thành công!');
                passForm.reset();
            } catch (err) { showToast('error', err.message); }
        });
        const seedBtn = document.getElementById('seedSupabaseBtn');
        if (seedBtn) seedBtn.addEventListener('click', async () => {
            seedBtn.disabled = true;
            seedBtn.textContent = 'Đang đồng bộ...';
            try {
                await window.VWStore.seedDefaultsToSupabase();
                showToast('success', 'Đã đồng bộ toàn bộ dữ liệu lên Supabase thành công!');
            } catch (err) { showToast('error', err.message); }
            render();
        });
    }

    window.addEventListener('DOMContentLoaded', async () => {
        if (window.VWStore.isSupabaseEnabled()) {
            await window.VWStore.loadAll();
        }
        await render();
    });
})();

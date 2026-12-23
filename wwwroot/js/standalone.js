(() => {
    const fmt = (n) => new Intl.NumberFormat('vi-VN').format(Math.round(n)) + ' ₫';
    const minPrice = (c) => (c.variants && c.variants.length) ? Math.min(...c.variants.map(v => Number(v.listPrice) || 0)) : 0;

    function C() { return window.VWStore.getContact(); }
    function CARS() { return window.VWStore.getCars(); }
    function NEWS() { return window.VWStore.getNews(); }
    function HEROES() { return window.VWStore.getHeroSlides(); }

    function calcRolling(carSlug, variantId, region = 'hanoi', includePhys = true) {
        const cars = CARS();
        const car = cars.find(c => c.slug === carSlug) || cars[0];
        const variant = (car.variants || []).find(v => v.id === variantId) || car.variants[0];
        let regionLabel = 'Hà Nội', taxRate = car.isPureElectric ? 0 : 0.12, plateFee = 20000000;
        if (region === 'hcm') { regionLabel = 'TP. Hồ Chí Minh'; taxRate = car.isPureElectric ? 0 : 0.10; plateFee = 20000000; }
        if (region === 'province') { regionLabel = 'Các tỉnh / thành phố khác'; taxRate = car.isPureElectric ? 0 : 0.10; plateFee = 1000000; }

        const listPrice = Number(variant.listPrice) || 0;
        const regTax = Math.round(listPrice * taxRate);
        const inspectFee = 340000;
        const roadFee = 1560000;
        const civilFee = (Number(car.seats) || 5) >= 6 ? 873400 : 480700;
        const physFee = includePhys ? Math.round(listPrice * 0.015) : 0;
        return {
            carName: car.name,
            variantName: variant.name,
            regionLabel,
            isPureElectric: !!car.isPureElectric,
            listPrice,
            taxRatePct: Math.round(taxRate * 100),
            regTax, plateFee, inspectFee, roadFee, civilFee, physFee,
            totalRolling: listPrice + regTax + plateFee + inspectFee + roadFee + civilFee + physFee
        };
    }

    function calcLoan(price, downPct, years, annualRate) {
        const p = Math.max(Number(price) || 100000000, 100000000);
        const dp = Math.min(Math.max(Number(downPct) || 20, 15), 80);
        const yr = Math.min(Math.max(Number(years) || 5, 1), 8);
        const rate = Math.min(Math.max(Number(annualRate) || 7.5, 1), 20);
        const downAmt = Math.round(p * dp / 100);
        const loanAmt = p - downAmt;
        const months = yr * 12;
        const mRate = (rate / 100) / 12;
        const mPrin = loanAmt / months;
        let totalInt = 0, firstM = 0, lastM = 0;
        for (let m = 1; m <= months; m++) {
            const rem = loanAmt - mPrin * (m - 1);
            const intr = rem * mRate;
            const pay = mPrin + intr;
            totalInt += intr;
            if (m === 1) firstM = pay;
            if (m === months) lastM = pay;
        }
        return {
            downAmt, loanAmt,
            firstMonth: Math.round(firstM),
            lastMonth: Math.round(lastM),
            totalInt: Math.round(totalInt),
            totalPayable: Math.round(p + totalInt)
        };
    }

    function buildMailto(item) {
        const contact = C();
        const subj = `[${contact.brandName}] ${item.requestType} - ${item.fullName} (${item.phone})`;
        const lines = [
            `YÊU CẦU TƯ VẤN TỪ WEBSITE ${contact.brandName.toUpperCase()}`,
            `Mã yêu cầu: #${item.id}`,
            `Loại yêu cầu: ${item.requestType}`,
            `Họ tên: ${item.fullName}`,
            `Số điện thoại: ${item.phone}`,
            item.email ? `Email: ${item.email}` : '',
            item.carModel ? `Dòng xe: ${item.carModel}` : '',
            item.province ? `Khu vực: ${item.province}` : '',
            item.paymentMethod ? `Hình thức: ${item.paymentMethod}` : '',
            item.preferredDate ? `Ngày hẹn: ${item.preferredDate}` : '',
            item.note ? `Ghi chú: ${item.note}` : ''
        ].filter(Boolean).join('\n');
        return `mailto:${contact.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(lines)}`;
    }

    function carOptionsHtml(selectedName = '') {
        return CARS().map(c => `<option value="${c.name}" ${c.name === selectedName ? 'selected' : ''}>${c.name} (Từ ${Math.round(minPrice(c) / 1e6).toLocaleString('vi-VN')} tr)</option>`).join('');
    }

    const DEFAULT_LOGO_SVG = `<svg class="brand-emblem" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="22" fill="#001E50" stroke="#38BDF8" stroke-width="2" />
        <circle cx="24" cy="24" r="18" stroke="#FFFFFF" stroke-width="2" />
        <path d="M13 13L19.8 29.5L24 20.5L28.2 29.5L35 13" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M16.8 11.5L24 25.5L31.2 11.5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M15.5 28.5L21 39.5M32.5 28.5L27 39.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" />
    </svg>`;

    function syncChrome() {
        const contact = C();
        const cars = CARS();
        document.title = `${contact.brandName} - Đại Lý Ô Tô Chính Hãng | Hotline ${contact.phoneDisplay}`;

        // Apply custom theme colors from Admin
        if (contact.theme) {
            const root = document.documentElement.style;
            if (contact.theme.navy) root.setProperty('--geely-navy', contact.theme.navy);
            if (contact.theme.primary) root.setProperty('--geely-blue', contact.theme.primary);
            if (contact.theme.accent) root.setProperty('--geely-red', contact.theme.accent);
        }

        // Apply custom uploaded logo or default VW SVG
        const logoSlot = document.getElementById('brandLogoVisual');
        if (logoSlot) {
            if (contact.logoUrl && contact.logoUrl.trim()) {
                logoSlot.innerHTML = `<img src="${contact.logoUrl}" alt="${contact.brandName}" style="height:44px;max-width:130px;object-fit:contain;border-radius:6px;" />`;
            } else {
                logoSlot.innerHTML = DEFAULT_LOGO_SVG;
            }
        }

        document.querySelectorAll('[data-bind-text]').forEach(el => {
            const key = el.dataset.bindText;
            if (contact[key] !== undefined) el.textContent = contact[key];
        });
        document.querySelectorAll('[data-bind-phone]').forEach(el => {
            el.href = contact.phoneHref;
            if (el.dataset.prefix !== undefined) el.textContent = `${el.dataset.prefix}${contact.phoneDisplay}`;
        });
        document.querySelectorAll('[data-bind-zalo]').forEach(el => {
            el.href = contact.zaloUrl;
            if (el.dataset.prefix !== undefined) el.textContent = `${el.dataset.prefix}${contact.phoneDisplay}`;
        });
        document.querySelectorAll('[data-bind-sms]').forEach(el => {
            el.href = contact.smsHref;
        });
        document.querySelectorAll('[data-bind-email]').forEach(el => {
            el.href = contact.emailHref;
            if (el.dataset.prefix !== undefined) el.textContent = `${el.dataset.prefix}${contact.email}`;
        });

        const dd = document.getElementById('navCarsDropdown');
        if (dd) {
            dd.innerHTML = cars.map(c => `
                <a href="#xe/${c.slug}" class="dropdown-car-link">
                    <div><div class="dropdown-car-title">${c.name}</div><div class="dropdown-car-sub">${c.segment}</div></div>
                    <div class="dropdown-car-price">Từ ${Math.round(minPrice(c) / 1e6).toLocaleString('vi-VN')} tr</div>
                </a>`).join('');
        }
        const mSel = document.getElementById('modalCarModel');
        if (mSel) mSel.innerHTML = carOptionsHtml();
        const fCars = document.getElementById('footerCarsList');
        if (fCars) fCars.innerHTML = cars.map(c => `<li><a href="#xe/${c.slug}">${c.name} (${c.segment})</a></li>`).join('');
    }

    function carCardHtml(car) {
        return `
        <article class="car-card" data-category="${car.categoryKey}">
            <a href="#xe/${car.slug}" class="car-card-media">
                <img src="${car.imageUrl}" alt="${car.name}" />
                <span class="car-badge">${car.badge || ''}</span>
            </a>
            <div class="car-card-body">
                <div class="car-segment">${car.segment}</div>
                <a href="#xe/${car.slug}"><h3 class="car-title">${car.name}</h3></a>
                <div class="car-price-row">
                    <span class="car-price-label">Giá từ:</span>
                    <span class="car-price">${fmt(minPrice(car))}</span>
                </div>
                <div class="car-meta-pills">
                    <span class="car-meta-pill">${car.fuelType}</span>
                    <span class="car-meta-pill">${car.seats} chỗ</span>
                    <span class="car-meta-pill">${(car.variants || []).length} phiên bản</span>
                </div>
                <div class="car-promo">🎁 ${car.promotionHighlight || ''}</div>
                <div class="car-card-actions">
                    <a href="#xe/${car.slug}" class="btn btn-outline btn-sm">Chi tiết xe</a>
                    <button type="button" class="btn btn-primary btn-sm" onclick="openLeadModal('Báo giá lăn bánh','${car.name.replace(/'/g, "\\'")}')">Nhận báo giá</button>
                </div>
            </div>
        </article>`;
    }

    function renderHome() {
        const contact = C();
        const cars = CARS();
        const news = NEWS();
        const heroes = HEROES();
        const sec = contact.sections || {};
        const cp = contact.homeCopy || {};
        const showroomImg = contact.showroomImageUrl || './wwwroot/images/showroom-3s.jpg';

        return `
        <section class="hero-section">
            ${heroes.map((h, i) => `
            <div class="hero-slide ${i === 0 ? 'active' : ''}" style="background-image:url('${h.imageUrl}');">
                <div class="hero-overlay"></div>
                <div class="container"><div class="hero-content">
                    <span class="hero-pill">${h.pill}</span>
                    <h1 class="hero-title">${h.title}</h1>
                    <p class="hero-desc">${h.desc}</p>
                    <div class="hero-price-strip">
                        <div><div style="font-size:0.78rem;color:#CBD5E1;">Giá niêm yết từ</div><div class="hero-price-val">${h.priceText}</div></div>
                        <div style="border-left:1px solid rgba(255,255,255,0.22);padding-left:16px;font-size:0.86rem;">${h.promoText}</div>
                    </div>
                    <div class="hero-cta-group">
                        <button type="button" class="btn btn-danger btn-lg" onclick="openLeadModal('Báo giá lăn bánh','${(h.carName || '').replace(/'/g, "\\'")}')">Nhận Báo Giá Lăn Bánh</button>
                        <a href="${contact.phoneHref}" class="btn btn-outline-light btn-lg">☎ Gọi ${contact.phoneDisplay}</a>
                        ${h.carSlug ? `<a href="#xe/${h.carSlug}" class="btn btn-outline-light">Xem chi tiết →</a>` : ''}
                    </div>
                </div></div>
            </div>`).join('')}
            ${heroes.length > 1 ? `<div class="hero-controls">
                ${heroes.map((_, i) => `<button type="button" class="hero-dot ${i === 0 ? 'active' : ''}" data-slide="${i}"></button>`).join('')}
            </div>` : ''}
        </section>

        ${sec.showQuickStrip !== false ? `
        <section class="quick-strip"><div class="container"><div class="quick-strip-grid">
            <a href="javascript:void(0)" class="quick-strip-item" onclick="openLeadModal('Báo giá lăn bánh')">
                <div class="quick-icon">₫</div>
                <div><div class="quick-title">Yêu Cầu Báo Giá</div><div class="quick-sub">Nhận giá lăn bánh &amp; ưu đãi mật</div></div>
            </a>
            <a href="#du-toan" class="quick-strip-item">
                <div class="quick-icon">🧮</div>
                <div><div class="quick-title">Dự Toán Lăn Bánh</div><div class="quick-sub">Tính thuế biển số &amp; trả góp</div></div>
            </a>
            <a href="#lai-thu" class="quick-strip-item">
                <div class="quick-icon">🚘</div>
                <div><div class="quick-title">Đăng Ký Lái Thử</div><div class="quick-sub">Trải nghiệm thực tế tận nhà</div></div>
            </a>
            <a href="${contact.phoneHref}" class="quick-strip-item">
                <div class="quick-icon" style="background:rgba(220,38,38,0.12);color:#DC2626;">☎</div>
                <div><div class="quick-title">Hotline ${contact.phoneDisplay}</div><div class="quick-sub">Tư vấn &amp; Zalo hỗ trợ 24/7</div></div>
            </a>
        </div></div></section>` : ''}

        <section class="section"><div class="container">
            <div class="section-header">
                <span class="section-eyebrow">${cp.catalogEyebrow || 'Sản Phẩm Chính Hãng Đức'}</span>
                <h2 class="section-title">${cp.catalogTitle || `Các Dòng Xe Phân Phối Tại ${contact.brandName}`}</h2>
                <p class="section-subtitle">${cp.catalogSubtitle || ''}</p>
            </div>
            <div class="filter-tabs">
                <button type="button" class="filter-tab active" data-filter="all">Tất cả (${cars.length})</button>
                <button type="button" class="filter-tab" data-filter="mpv-hang-sang">MPV Hạng Sang</button>
                <button type="button" class="filter-tab" data-filter="suv-co-lon">SUV Cỡ Lớn 6-7 Chỗ</button>
                <button type="button" class="filter-tab" data-filter="suv-coupe-hang-sang">SUV Coupé &amp; Đầu Bảng</button>
                <button type="button" class="filter-tab" data-filter="suv-do-thi-hatchback">SUV Đô Thị &amp; Hatchback</button>
            </div>
            <div class="cars-grid">${cars.map(carCardHtml).join('')}</div>
        </div></section>

        ${sec.showConsultBlock !== false ? `
        <section class="section section-dark"><div class="container"><div class="consult-grid">
            <div>
                <span class="section-eyebrow">${cp.promoEyebrow || `Ưu Đãi Độc Quyền ${contact.brandName}`}</span>
                <h2 class="section-title" style="text-align:left;">${cp.promoTitle || 'Nhận Báo Giá Tốt Nhất & Hỗ Trợ Trả Góp Tới 85%'}</h2>
                <p class="section-subtitle" style="text-align:left;">${cp.promoSubtitle || ''}</p>
                <div class="benefits-grid">
                    <div class="benefit-box"><h4>${cp.benefit1Title || '💰 Cam Kết Giá Tốt Nhất'}</h4><p>${cp.benefit1Desc || ''}</p></div>
                    <div class="benefit-box"><h4>${cp.benefit2Title || '🏦 Trả Góp Lãi Suất Ưu Đãi'}</h4><p>${cp.benefit2Desc || ''}</p></div>
                    <div class="benefit-box"><h4>${cp.benefit3Title || '🚘 Lái Thử Tận Nhà Miễn Phí'}</h4><p>${cp.benefit3Desc || ''}</p></div>
                    <div class="benefit-box"><h4>☎ Liên Hệ Nhanh 24/7</h4><p>Gọi/Zalo: <a href="${contact.phoneHref}" style="color:#FDE047;font-weight:700;">${contact.phoneDisplay}</a><br/>Email: <a href="${contact.emailHref}" style="color:#38BDF8;word-break:break-all;">${contact.email}</a></p></div>
                </div>
            </div>
            <div class="consult-card">
                <h3 style="margin:0 0 6px;color:#071A34;font-size:1.25rem;">Đăng Ký Nhận Báo Giá Lăn Bánh</h3>
                <p style="margin:0 0 18px;font-size:0.86rem;color:#475569;">Điền thông tin hoặc gọi trực tiếp <a href="${contact.phoneHref}" style="color:#DC2626;font-weight:800;">${contact.phoneDisplay}</a></p>
                <form data-local-form>
                    <input type="hidden" name="RequestType" value="Báo giá lăn bánh" />
                    <div class="form-group"><label class="form-label">Họ và tên *</label><input type="text" name="FullName" class="form-control" placeholder="Nhập họ tên quý khách" required /></div>
                    <div class="form-grid">
                        <div class="form-group"><label class="form-label">Số điện thoại *</label><input type="tel" name="Phone" class="form-control" placeholder="09xx xxx xxx" required /></div>
                        <div class="form-group"><label class="form-label">Email</label><input type="email" name="Email" class="form-control" placeholder="email@cuaban.com" /></div>
                    </div>
                    <div class="form-grid">
                        <div class="form-group"><label class="form-label">Dòng xe quan tâm</label><select name="CarModel" class="form-control">${carOptionsHtml()}</select></div>
                        <div class="form-group"><label class="form-label">Hình thức mua</label><select name="PaymentMethod" class="form-control"><option>Trả thẳng</option><option>Trả góp ngân hàng</option></select></div>
                    </div>
                    <button type="submit" class="btn btn-danger btn-lg" style="width:100%;">Nhận Báo Giá &amp; Ưu Đãi Ngay</button>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
                        <a href="${contact.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo btn-sm">💬 Zalo ${contact.phoneDisplay}</a>
                        <a href="${contact.emailHref}" class="btn btn-outline btn-sm">✉ ${contact.email}</a>
                    </div>
                    <div class="form-feedback"></div>
                </form>
            </div>
        </div></div></section>` : ''}

        ${sec.showShowroomBlock !== false ? `
        <section class="section section-white"><div class="container"><div class="consult-grid">
            <div style="border-radius:20px;overflow:hidden;box-shadow:0 16px 36px rgba(7,26,52,0.12);"><img src="${showroomImg}" alt="Showroom" /></div>
            <div>
                <span class="section-eyebrow">${cp.showroomEyebrow || 'Showroom Chuẩn 4S Toàn Cầu'}</span>
                <h2 class="section-title" style="text-align:left;">${cp.showroomHeading || 'Không Gian Trưng Bày Hiện Đại & Dịch Vụ Chuẩn Đức'}</h2>
                <p style="color:#475569;">${cp.showroomDesc || ''}</p>
                <ul style="padding-left:18px;color:#334155;display:flex;flex-direction:column;gap:8px;margin-bottom:24px;">
                    <li><strong>Địa chỉ Showroom:</strong> ${contact.showroomAddress}</li>
                    <li><strong>Giờ mở cửa:</strong> ${contact.workingHours}</li>
                    <li><strong>Hotline &amp; Zalo:</strong> <a href="${contact.phoneHref}" style="color:#DC2626;font-weight:800;">${contact.phoneDisplay}</a></li>
                    <li><strong>Email chính thức:</strong> <a href="${contact.emailHref}" style="color:#0057B8;font-weight:700;">${contact.email}</a></li>
                </ul>
                <div style="display:flex;gap:12px;flex-wrap:wrap;">
                    <a href="#lai-thu" class="btn btn-primary">Đặt Lịch Ghé Showroom</a>
                    <a href="#lien-he" class="btn btn-outline">Thông Tin Liên Hệ</a>
                </div>
            </div>
        </div></div></section>` : ''}

        ${sec.showNewsBlock !== false ? `
        <section class="section"><div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Tin Tức &amp; Khuyến Mãi</span>
                <h2 class="section-title">Cập Nhật Mới Nhất Từ ${contact.brandName}</h2>
            </div>
            <div class="news-grid">
                ${news.map(n => `
                <article class="news-card">
                    <a href="#tin-tuc/${n.slug}" class="news-thumb"><img src="${n.imageUrl}" alt="${n.title}" /></a>
                    <div class="news-body">
                        <div class="news-cat">${n.category} • ${n.date}</div>
                        <a href="#tin-tuc/${n.slug}"><h3 class="news-title">${n.title}</h3></a>
                        <p class="news-excerpt">${n.excerpt}</p>
                        <a href="#tin-tuc/${n.slug}" style="color:#0057B8;font-weight:700;font-size:0.88rem;">Đọc chi tiết →</a>
                    </div>
                </article>`).join('')}
            </div>
        </div></section>` : ''}`;
    }

    function renderCarDetail(slug) {
        const contact = C();
        const cars = CARS();
        const car = cars.find(c => c.slug === slug) || cars[0];
        const first = car.variants[0];
        const initRoll = calcRolling(car.slug, first.id, 'hanoi', true);
        const related = cars.filter(c => c.slug !== car.slug).slice(0, 3);
        const colors = car.colors && car.colors.length ? car.colors : [{ name: 'Trắng', hex: '#FFFFFF' }];
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <a href="#san-pham">Các dòng xe</a> / <span>${car.name}</span></div>
            <h1>${car.name}</h1><p>${car.tagline || ''}</p>
        </div></section>
        <section class="section"><div class="container">
            <div class="detail-hero-grid">
                <div>
                    <div class="detail-image-box"><img src="${car.imageUrl}" alt="${car.name}" style="width:100%;" /></div>
                    <div class="detail-summary-card" style="margin-top:24px;">
                        <h3 style="margin-top:0;color:#071A34;">Điểm Nổi Bật Trên ${car.name}</h3>
                        <p style="color:#475569;">${car.summary || ''}</p>
                        <ul style="padding-left:20px;color:#1E293B;display:flex;flex-direction:column;gap:10px;">
                            ${(car.highlights || []).map(h => `<li><strong>${h}</strong></li>`).join('')}
                        </ul>
                    </div>
                </div>
                <div class="detail-summary-card">
                    <span class="car-badge" style="position:static;display:inline-block;margin-bottom:10px;">${car.badge || ''}</span>
                    <h2 style="margin:0 0 6px;color:#071A34;font-size:1.55rem;">${car.name}</h2>
                    <div style="font-size:0.88rem;color:#475569;margin-bottom:14px;">${car.segment} • ${car.fuelType} • ${car.seats} chỗ</div>
                    <div style="background:#FEF2F2;border:1px solid #FECACA;border-radius:12px;padding:14px 16px;margin-bottom:16px;">
                        <div style="font-size:0.8rem;color:#7F1D1D;">Giá niêm yết phiên bản đang chọn:</div>
                        <div id="dtListPrice" style="font-size:1.65rem;font-weight:800;color:#DC2626;">${fmt(first.listPrice)}</div>
                        <div style="font-size:0.84rem;color:#0F172A;margin-top:4px;">Dự tính lăn bánh Hà Nội: <strong id="dtRollPrice">${fmt(initRoll.totalRolling)}</strong></div>
                    </div>
                    <div class="car-promo">🎁 ${car.promotionHighlight || ''}</div>
                    <div style="font-size:0.84rem;font-weight:700;color:#071A34;">Màu sắc ngoại thất (<span id="dtColorName">${colors[0].name}</span>):</div>
                    <div class="color-swatches">
                        ${colors.map((col, i) => `<button type="button" class="color-swatch ${i === 0 ? 'active' : ''}" style="background:${col.hex};" title="${col.name}" data-color="${col.name}"></button>`).join('')}
                    </div>
                    <div style="font-size:0.84rem;font-weight:700;color:#071A34;">Chọn phiên bản (${car.variants.length}):</div>
                    <div class="variant-list">
                        ${car.variants.map((v, i) => `
                        <div class="variant-option ${i === 0 ? 'active' : ''}" data-car="${car.slug}" data-vid="${v.id}" data-vprice="${v.listPrice}">
                            <div><div style="font-weight:700;color:#071A34;">${v.name}</div><div style="font-size:0.78rem;color:#475569;">${v.engine || ''} • ${v.power || ''} • ${v.transmission || ''}</div></div>
                            <div style="font-weight:800;color:#DC2626;white-space:nowrap;">${fmt(v.listPrice)}</div>
                        </div>`).join('')}
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">
                        <button type="button" class="btn btn-danger" onclick="openLeadModal('Báo giá lăn bánh','${car.name.replace(/'/g, "\\'")}')">Nhận Báo Giá</button>
                        <button type="button" class="btn btn-primary" onclick="openLeadModal('Đăng ký lái thử','${car.name.replace(/'/g, "\\'")}')">Đăng Ký Lái Thử</button>
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">
                        <a href="${contact.phoneHref}" class="btn btn-outline btn-sm">☎ Gọi ${contact.phoneDisplay}</a>
                        <a href="${contact.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo btn-sm">💬 Zalo ${contact.phoneDisplay}</a>
                    </div>
                    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:12px;border-top:1px solid #E2E8F0;font-size:0.84rem;">
                        <a href="#du-toan" style="color:#0057B8;font-weight:700;">🧮 Tính trả góp &amp; lăn bánh chi tiết →</a>
                        <a href="${contact.emailHref}" style="color:#475569;">✉ ${contact.email}</a>
                    </div>
                </div>
            </div>
            ${(car.specs && car.specs.length) ? `
            <div style="margin-top:46px;">
                <div class="section-header" style="margin-bottom:26px;"><span class="section-eyebrow">Thông Số Kỹ Thuật</span><h2 class="section-title">Chi Tiết Trang Bị ${car.name}</h2></div>
                <div class="spec-cards-grid">
                    ${car.specs.map(g => `<div class="spec-card"><h3>${g.group}</h3>${(g.items || []).map(([k, v]) => `<div class="spec-row"><span class="spec-label">${k}</span><span class="spec-value">${v}</span></div>`).join('')}</div>`).join('')}
                </div>
            </div>` : ''}
            <div style="margin-top:54px;">
                <div class="section-header" style="margin-bottom:26px;"><span class="section-eyebrow">Khám Phá Thêm</span><h2 class="section-title">Các Dòng Xe Khác</h2></div>
                <div class="cars-grid">${related.map(carCardHtml).join('')}</div>
            </div>
        </div></section>`;
    }

    function renderPriceList() {
        const contact = C();
        const cars = CARS();
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Bảng giá xe</span></div>
            <h1>Bảng Giá Xe Chính Hãng &amp; Dự Tính Lăn Bánh Hà Nội</h1>
            <p>Cập nhật giá niêm yết mới nhất tại ${contact.brandName}. Gọi ngay <strong>${contact.phoneDisplay}</strong> để nhận giá ưu đãi tốt nhất!</p>
        </div></section>
        <section class="section"><div class="container">
            ${cars.map(car => `
            <div style="margin-bottom:36px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:14px;">
                    <div>
                        <h2 style="margin:0;color:#071A34;font-size:1.45rem;">${car.name} <span style="font-size:0.9rem;color:#0057B8;">(${car.segment})</span></h2>
                        <div style="font-size:0.86rem;color:#065F46;margin-top:4px;">🎁 ${car.promotionHighlight || ''}</div>
                    </div>
                    <div style="display:flex;gap:8px;">
                        <a href="#xe/${car.slug}" class="btn btn-outline btn-sm">Xem chi tiết</a>
                        <button type="button" class="btn btn-danger btn-sm" onclick="openLeadModal('Báo giá lăn bánh','${car.name.replace(/'/g, "\\'")}')">Nhận ưu đãi</button>
                    </div>
                </div>
                <div class="table-wrap"><table class="price-table">
                    <thead><tr><th>Phiên bản</th><th>Động cơ &amp; Hộp số</th><th>Giá niêm yết</th><th>Lăn bánh Hà Nội</th><th>Ưu đãi</th></tr></thead>
                    <tbody>
                        ${(car.variants || []).map(v => {
                            const r = calcRolling(car.slug, v.id, 'hanoi', false);
                            return `<tr>
                                <td><strong>${v.name}</strong></td>
                                <td>${v.engine || ''} • ${v.power || ''} • ${v.transmission || ''}</td>
                                <td class="text-price">${fmt(v.listPrice)}</td>
                                <td class="text-rolling">${fmt(r.totalRolling)}</td>
                                <td style="font-size:0.84rem;color:#475569;">${v.promoNote || ''}</td>
                            </tr>`;
                        }).join('')}
                    </tbody>
                </table></div>
            </div>`).join('')}
        </div></section>`;
    }

    function renderEstimator() {
        const contact = C();
        const cars = CARS();
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Dự toán chi phí</span></div>
            <h1>Công Cụ Tính Giá Lăn Bánh &amp; Dự Toán Trả Góp</h1>
            <p>Tự động tính chính xác lệ phí trước bạ, phí biển số theo khu vực và lịch trả góp ngân hàng theo dư nợ giảm dần.</p>
        </div></section>
        <section class="section"><div class="container"><div class="calc-grid">
            <div class="calc-card">
                <span class="section-eyebrow">Công Cụ 1</span>
                <h2 style="margin:0 0 18px;color:#071A34;">Tính Giá Lăn Bánh Chi Tiết</h2>
                <div class="form-group"><label class="form-label">Chọn dòng xe</label><select id="rcCar" class="form-control">${cars.map(c => `<option value="${c.slug}">${c.name}</option>`).join('')}</select></div>
                <div class="form-group"><label class="form-label">Chọn phiên bản</label><select id="rcVar" class="form-control"></select></div>
                <div class="form-group"><label class="form-label">Khu vực đăng ký</label><select id="rcReg" class="form-control"><option value="hanoi">Hà Nội (Trước bạ 12% • Biển 20tr)</option><option value="hcm">TP. Hồ Chí Minh (Trước bạ 10% • Biển 20tr)</option><option value="province">Tỉnh thành khác (Trước bạ 10% • Biển 1tr)</option></select></div>
                <div class="form-group" style="flex-direction:row;align-items:center;gap:10px;"><input type="checkbox" id="rcPhys" checked style="width:18px;height:18px;" /><label for="rcPhys" style="font-size:0.88rem;">Bao gồm bảo hiểm vật chất thân vỏ (1.5%)</label></div>
                <div class="calc-result-box" id="rcOut"></div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
                    <button type="button" class="btn btn-danger" style="flex:1;" onclick="openLeadModal('Báo giá lăn bánh')">Nhận Giá Ưu Đãi Thực Tế</button>
                    <a id="rcMailBtn" href="${contact.emailHref}" class="btn btn-outline">✉ Gửi qua Email</a>
                </div>
            </div>
            <div class="calc-card">
                <span class="section-eyebrow">Công Cụ 2 • Dư Nợ Giảm Dần</span>
                <h2 style="margin:0 0 18px;color:#071A34;">Dự Toán Mua Xe Trả Góp</h2>
                <div class="form-group"><label class="form-label">Giá trị xe (VNĐ)</label><input type="number" id="lnPrice" class="form-control" value="2088000000" step="1000000" /></div>
                <div class="form-grid">
                    <div class="form-group"><label class="form-label">Trả trước (%)</label><select id="lnDown" class="form-control"><option value="15">15% (Vay 85%)</option><option value="20" selected>20% (Vay 80%)</option><option value="30">30% (Vay 70%)</option><option value="40">40%</option><option value="50">50%</option></select></div>
                    <div class="form-group"><label class="form-label">Thời hạn vay</label><select id="lnYears" class="form-control"><option value="3">3 năm</option><option value="5" selected>5 năm</option><option value="7">7 năm</option><option value="8">8 năm</option></select></div>
                </div>
                <div class="form-group"><label class="form-label">Lãi suất tham khảo (%/năm)</label><input type="number" id="lnRate" class="form-control" value="7.5" step="0.1" /></div>
                <div class="calc-result-box" id="lnOut"></div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
                    <a href="${contact.phoneHref}" class="btn btn-primary" style="flex:1;">☎ Tư Vấn Vay: ${contact.phoneDisplay}</a>
                    <a href="${contact.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo">💬 Chat Zalo</a>
                </div>
            </div>
        </div></div></section>`;
    }

    function renderTestDrive() {
        const contact = C();
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Đăng ký lái thử</span></div>
            <h1>Đăng Ký Lái Thử Tại Showroom Hoặc Tận Nhà</h1>
            <p>Trải nghiệm cảm giác lái thực tế hoàn toàn miễn phí. Hotline hỗ trợ: <strong>${contact.phoneDisplay}</strong>.</p>
        </div></section>
        <section class="section"><div class="container"><div class="consult-grid">
            <div class="calc-card">
                <h2 style="margin-top:0;color:#071A34;">Đặt Lịch Lái Thử Nhanh</h2>
                <form data-local-form>
                    <input type="hidden" name="RequestType" value="Đăng ký lái thử" />
                    <div class="form-grid">
                        <div class="form-group"><label class="form-label">Họ và tên *</label><input type="text" name="FullName" class="form-control" required /></div>
                        <div class="form-group"><label class="form-label">Số điện thoại *</label><input type="tel" name="Phone" class="form-control" required /></div>
                        <div class="form-group"><label class="form-label">Email</label><input type="email" name="Email" class="form-control" /></div>
                        <div class="form-group"><label class="form-label">Dòng xe muốn lái thử</label><select name="CarModel" class="form-control">${carOptionsHtml()}</select></div>
                        <div class="form-group"><label class="form-label">Ngày dự kiến</label><input type="date" name="PreferredDate" class="form-control" /></div>
                        <div class="form-group"><label class="form-label">Hình thức</label><select name="Province" class="form-control"><option>Tại Showroom ${contact.brandName}</option><option>Mang xe lái thử tận nhà</option></select></div>
                        <div class="form-group full"><label class="form-label">Ghi chú địa chỉ / khung giờ</label><textarea name="Note" rows="3" class="form-control"></textarea></div>
                    </div>
                    <button type="submit" class="btn btn-danger btn-lg" style="width:100%;">Xác Nhận Đăng Ký Lái Thử</button>
                    <div class="form-feedback"></div>
                </form>
            </div>
            <div class="detail-summary-card" style="background:#071A34;color:#FFFFFF;">
                <h3 style="margin-top:0;color:#FFFFFF;">Đặt Lịch Nhanh Qua Hotline / Zalo / Email</h3>
                <p style="color:#CBD5E1;">Hỗ trợ mang xe lái thử tận nhà hoặc đón khách tại showroom:</p>
                <div style="display:flex;flex-direction:column;gap:10px;margin-top:16px;">
                    <a href="${contact.phoneHref}" class="btn btn-danger">☎ Gọi ngay: ${contact.phoneDisplay}</a>
                    <a href="${contact.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo">💬 Nhắn Zalo: ${contact.phoneDisplay}</a>
                    <a href="${contact.emailHref}" class="btn btn-outline-light">✉ Email: ${contact.email}</a>
                </div>
            </div>
        </div></div></section>`;
    }

    function renderContact() {
        const contact = C();
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Liên hệ</span></div>
            <h1>Liên Hệ ${contact.brandName}</h1>
            <p>Mọi phương thức liên hệ đều kết nối trực tiếp qua số điện thoại <strong>${contact.phoneDisplay}</strong> và email <strong>${contact.email}</strong>.</p>
        </div></section>
        <section class="section"><div class="container">
            <div class="cars-grid" style="margin-bottom:36px;">
                <div class="spec-card" style="text-align:center;">
                    <div style="font-size:2rem;margin-bottom:8px;">☎</div>
                    <h3 style="border:none;padding:0;margin-bottom:6px;">Hotline Kinh Doanh 24/7</h3>
                    <p style="color:#475569;font-size:0.88rem;margin:0 0 14px;">Gọi trực tiếp nhận báo giá lăn bánh tốt nhất</p>
                    <a href="${contact.phoneHref}" class="btn btn-danger" style="width:100%;">${contact.phoneDisplay}</a>
                </div>
                <div class="spec-card" style="text-align:center;">
                    <div style="font-size:2rem;margin-bottom:8px;">💬</div>
                    <h3 style="border:none;padding:0;margin-bottom:6px;">Tư Vấn Qua Zalo / SMS</h3>
                    <p style="color:#475569;font-size:0.88rem;margin:0 0 14px;">Nhận ảnh xe thực tế, bảng giá &amp; trả góp qua Zalo</p>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                        <a href="${contact.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo">Chat Zalo</a>
                        <a href="${contact.smsHref}" class="btn btn-outline">Nhắn SMS</a>
                    </div>
                </div>
                <div class="spec-card" style="text-align:center;">
                    <div style="font-size:2rem;margin-bottom:8px;">✉</div>
                    <h3 style="border:none;padding:0;margin-bottom:6px;">Gửi Email Trực Tiếp</h3>
                    <p style="color:#475569;font-size:0.88rem;margin:0 0 14px;word-break:break-all;">${contact.email}</p>
                    <a href="${contact.emailHref}" class="btn btn-primary" style="width:100%;">Soạn Email Ngay</a>
                </div>
            </div>
            <div class="consult-grid">
                <div class="calc-card">
                    <h2 style="margin-top:0;color:#071A34;">Gửi Yêu Cầu Tư Vấn Online</h2>
                    <form data-local-form>
                        <input type="hidden" name="RequestType" value="Liên hệ tư vấn" />
                        <div class="form-grid">
                            <div class="form-group"><label class="form-label">Họ và tên *</label><input type="text" name="FullName" class="form-control" required /></div>
                            <div class="form-group"><label class="form-label">Số điện thoại *</label><input type="tel" name="Phone" class="form-control" required /></div>
                            <div class="form-group"><label class="form-label">Email của bạn</label><input type="email" name="Email" class="form-control" /></div>
                            <div class="form-group"><label class="form-label">Dòng xe quan tâm</label><select name="CarModel" class="form-control">${carOptionsHtml()}</select></div>
                            <div class="form-group full"><label class="form-label">Nội dung tư vấn</label><textarea name="Note" rows="4" class="form-control"></textarea></div>
                        </div>
                        <button type="submit" class="btn btn-danger btn-lg" style="width:100%;">Gửi Liên Hệ Ngay</button>
                        <div class="form-feedback"></div>
                    </form>
                </div>
                <div class="detail-summary-card">
                    <h3 style="margin-top:0;color:#071A34;">Thông Tin Showroom ${contact.brandName}</h3>
                    <div class="spec-row"><span class="spec-label">Showroom</span><span class="spec-value">${contact.showroomAddress}</span></div>
                    <div class="spec-row"><span class="spec-label">Xưởng 4S</span><span class="spec-value">${contact.serviceAddress}</span></div>
                    <div class="spec-row"><span class="spec-label">Giờ làm việc</span><span class="spec-value">${contact.workingHours}</span></div>
                    <div class="spec-row"><span class="spec-label">Hotline / Zalo</span><span class="spec-value"><a href="${contact.phoneHref}" style="color:#DC2626;">${contact.phoneDisplay}</a></span></div>
                    <div class="spec-row"><span class="spec-label">Email</span><span class="spec-value"><a href="${contact.emailHref}" style="color:#0057B8;">${contact.email}</a></span></div>
                    <div style="margin-top:16px;border-radius:14px;overflow:hidden;"><img src="${contact.showroomImageUrl || './wwwroot/images/showroom-3s.jpg'}" alt="Showroom" /></div>
                </div>
            </div>
        </div></section>`;
    }

    function renderAbout() {
        const contact = C();
        const cp = contact.homeCopy || {};
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Giới thiệu</span></div>
            <h1>Giới Thiệu ${contact.brandName}</h1>
            <p>${contact.showroomTitle}</p>
        </div></section>
        <section class="section section-white"><div class="container"><div class="consult-grid">
            <div>
                <span class="section-eyebrow">${cp.showroomEyebrow || 'Về Thương Hiệu'}</span>
                <h2 class="section-title" style="text-align:left;">${cp.aboutHeading || 'Tập Đoàn Ô Tô Hàng Đầu Châu Âu & Toàn Cầu'}</h2>
                <p style="color:#475569;white-space:pre-line;">${cp.aboutBody || ''}</p>
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px;">
                    <a href="${contact.phoneHref}" class="btn btn-danger">☎ Hotline ${contact.phoneDisplay}</a>
                    <a href="${contact.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo">💬 Chat Zalo</a>
                    <a href="${contact.emailHref}" class="btn btn-outline">✉ ${contact.email}</a>
                </div>
            </div>
            <div style="border-radius:20px;overflow:hidden;"><img src="${contact.showroomImageUrl || './wwwroot/images/showroom-3s.jpg'}" alt="Showroom" /></div>
        </div></div></section>`;
    }

    function renderNews(slug) {
        const contact = C();
        const news = NEWS();
        if (slug) {
            const art = news.find(n => n.slug === slug) || news[0];
            return `
            <section class="page-banner"><div class="container">
                <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <a href="#tin-tuc">Tin tức</a> / <span>${art.category}</span></div>
                <h1>${art.title}</h1><p>${art.category} • ${art.date}</p>
            </div></section>
            <section class="section"><div class="container"><div class="detail-summary-card" style="max-width:860px;margin:0 auto;">
                <div style="border-radius:14px;overflow:hidden;margin-bottom:20px;"><img src="${art.imageUrl}" alt="${art.title}" style="width:100%;" /></div>
                ${(art.body || []).map(p => `<p style="color:#334155;font-size:1rem;">${p}</p>`).join('')}
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px;padding-top:16px;border-top:1px solid #E2E8F0;">
                    <a href="${contact.phoneHref}" class="btn btn-danger btn-sm">☎ Gọi ${contact.phoneDisplay}</a>
                    <a href="${contact.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo btn-sm">💬 Zalo ${contact.phoneDisplay}</a>
                    <a href="${contact.emailHref}" class="btn btn-outline btn-sm">✉ ${contact.email}</a>
                </div>
            </div></div></section>`;
        }
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Tin tức &amp; Khuyến mãi</span></div>
            <h1>Tin Tức &amp; Ưu Đãi ${contact.brandName}</h1>
        </div></section>
        <section class="section"><div class="container"><div class="news-grid">
            ${news.map(n => `
            <article class="news-card">
                <a href="#tin-tuc/${n.slug}" class="news-thumb"><img src="${n.imageUrl}" alt="${n.title}" /></a>
                <div class="news-body">
                    <div class="news-cat">${n.category} • ${n.date}</div>
                    <a href="#tin-tuc/${n.slug}"><h2 class="news-title">${n.title}</h2></a>
                    <p class="news-excerpt">${n.excerpt}</p>
                    <a href="#tin-tuc/${n.slug}" style="color:#0057B8;font-weight:700;">Xem bài viết →</a>
                </div>
            </article>`).join('')}
        </div></div></section>`;
    }

    function renderProducts() {
        const cars = CARS();
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Các dòng xe</span></div>
            <h1>Các Dòng Xe Phân Phối Chính Hãng</h1>
            <p>Khám phá đầy đủ các dòng xe Volkswagen nhập khẩu chuẩn Đức sẵn xe giao ngay.</p>
        </div></section>
        <section class="section"><div class="container">
            <div class="filter-tabs">
                <button type="button" class="filter-tab active" data-filter="all">Tất cả (${cars.length})</button>
                <button type="button" class="filter-tab" data-filter="mpv-hang-sang">MPV Hạng Sang</button>
                <button type="button" class="filter-tab" data-filter="suv-co-lon">SUV Cỡ Lớn 6-7 Chỗ</button>
                <button type="button" class="filter-tab" data-filter="suv-coupe-hang-sang">SUV Coupé &amp; Đầu Bảng</button>
                <button type="button" class="filter-tab" data-filter="suv-do-thi-hatchback">SUV Đô Thị &amp; Hatchback</button>
            </div>
            <div class="cars-grid">${cars.map(carCardHtml).join('')}</div>
        </div></section>`;
    }

    let sliderInterval = null;
    function bindPageEvents() {
        const contact = C();
        if (sliderInterval) clearInterval(sliderInterval);
        const slides = document.querySelectorAll('.hero-slide');
        const dots = document.querySelectorAll('.hero-dot');
        if (slides.length > 1) {
            let cur = 0;
            const show = (i) => {
                slides.forEach((s, idx) => s.classList.toggle('active', idx === i));
                dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
                cur = i;
            };
            dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
            sliderInterval = setInterval(() => show((cur + 1) % slides.length), 6000);
        }

        const tabs = document.querySelectorAll('.filter-tab');
        const cards = document.querySelectorAll('.car-card[data-category]');
        tabs.forEach(t => t.addEventListener('click', () => {
            const f = t.dataset.filter;
            tabs.forEach(x => x.classList.remove('active'));
            t.classList.add('active');
            cards.forEach(c => c.style.display = (f === 'all' || c.dataset.category === f) ? 'flex' : 'none');
        }));

        document.querySelectorAll('.color-swatch[data-color]').forEach(sw => sw.addEventListener('click', () => {
            document.querySelectorAll('.color-swatch').forEach(x => x.classList.remove('active'));
            sw.classList.add('active');
            const lbl = document.getElementById('dtColorName');
            if (lbl) lbl.textContent = sw.dataset.color;
        }));
        document.querySelectorAll('.variant-option[data-vid]').forEach(vo => vo.addEventListener('click', () => {
            document.querySelectorAll('.variant-option').forEach(x => x.classList.remove('active'));
            vo.classList.add('active');
            const r = calcRolling(vo.dataset.car, vo.dataset.vid, 'hanoi', true);
            const lp = document.getElementById('dtListPrice');
            const rp = document.getElementById('dtRollPrice');
            if (lp) lp.textContent = fmt(r.listPrice);
            if (rp) rp.textContent = fmt(r.totalRolling);
        }));

        const rcCar = document.getElementById('rcCar');
        if (rcCar) {
            const rcVar = document.getElementById('rcVar');
            const rcReg = document.getElementById('rcReg');
            const rcPhys = document.getElementById('rcPhys');
            const rcOut = document.getElementById('rcOut');
            const rcMail = document.getElementById('rcMailBtn');
            const lnPrice = document.getElementById('lnPrice');
            const lnDown = document.getElementById('lnDown');
            const lnYears = document.getElementById('lnYears');
            const lnRate = document.getElementById('lnRate');
            const lnOut = document.getElementById('lnOut');

            const fillVars = () => {
                const car = CARS().find(c => c.slug === rcCar.value) || CARS()[0];
                rcVar.innerHTML = car.variants.map(v => `<option value="${v.id}" data-price="${v.listPrice}">${v.name} — ${fmt(v.listPrice)}</option>`).join('');
                lnPrice.value = car.variants[0].listPrice;
            };
            const updateRoll = () => {
                const d = calcRolling(rcCar.value, rcVar.value, rcReg.value, rcPhys.checked);
                rcOut.innerHTML = `
                    <div class="spec-row"><span class="spec-label">Giá niêm yết</span><span class="spec-value">${fmt(d.listPrice)}</span></div>
                    <div class="spec-row"><span class="spec-label">Lệ phí trước bạ (${d.taxRatePct}%)</span><span class="spec-value">${fmt(d.regTax)}</span></div>
                    <div class="spec-row"><span class="spec-label">Phí cấp biển số</span><span class="spec-value">${fmt(d.plateFee)}</span></div>
                    <div class="spec-row"><span class="spec-label">Phí đăng kiểm</span><span class="spec-value">${fmt(d.inspectFee)}</span></div>
                    <div class="spec-row"><span class="spec-label">Phí đường bộ (1 năm)</span><span class="spec-value">${fmt(d.roadFee)}</span></div>
                    <div class="spec-row"><span class="spec-label">Bảo hiểm TNDS</span><span class="spec-value">${fmt(d.civilFee)}</span></div>
                    <div class="spec-row"><span class="spec-label">Bảo hiểm vật chất</span><span class="spec-value">${fmt(d.physFee)}</span></div>
                    <div class="calc-total-row"><span>TỔNG LĂN BÁNH DỰ TÍNH</span><span>${fmt(d.totalRolling)}</span></div>`;
                const subj = `[${contact.brandName}] Báo giá lăn bánh ${d.carName} - ${d.variantName}`;
                const body = `Chào ${contact.brandName},\nTôi muốn nhận báo giá ưu đãi cho ${d.carName} (${d.variantName}) tại ${d.regionLabel}.\nGiá niêm yết: ${fmt(d.listPrice)}\nDự tính lăn bánh: ${fmt(d.totalRolling)}`;
                rcMail.href = `mailto:${contact.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
            };
            const updateLoan = () => {
                const d = calcLoan(lnPrice.value, lnDown.value, lnYears.value, lnRate.value);
                lnOut.innerHTML = `
                    <div class="spec-row"><span class="spec-label">Số tiền trả trước</span><span class="spec-value">${fmt(d.downAmt)}</span></div>
                    <div class="spec-row"><span class="spec-label">Số tiền vay ngân hàng</span><span class="spec-value">${fmt(d.loanAmt)}</span></div>
                    <div class="spec-row"><span class="spec-label">Trả tháng đầu (cao nhất)</span><span class="spec-value" style="color:#DC2626;">${fmt(d.firstMonth)}</span></div>
                    <div class="spec-row"><span class="spec-label">Trả tháng cuối</span><span class="spec-value">${fmt(d.lastMonth)}</span></div>
                    <div class="spec-row"><span class="spec-label">Tổng lãi dự tính</span><span class="spec-value">${fmt(d.totalInt)}</span></div>
                    <div class="calc-total-row"><span>TỔNG GỐC + LÃI</span><span>${fmt(d.totalPayable)}</span></div>`;
            };
            rcCar.addEventListener('change', () => { fillVars(); updateRoll(); updateLoan(); });
            rcVar.addEventListener('change', () => {
                const opt = rcVar.options[rcVar.selectedIndex];
                if (opt && opt.dataset.price) lnPrice.value = opt.dataset.price;
                updateRoll(); updateLoan();
            });
            rcReg.addEventListener('change', updateRoll);
            rcPhys.addEventListener('change', updateRoll);
            [lnPrice, lnDown, lnYears, lnRate].forEach(el => el.addEventListener('input', updateLoan));
            fillVars(); updateRoll(); updateLoan();
        }

        document.querySelectorAll('form[data-local-form]').forEach(form => {
            if (form.dataset.bound) return;
            form.dataset.bound = '1';
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const submitBtn = form.querySelector('button[type="submit"]');
                const origBtnText = submitBtn ? submitBtn.innerHTML : '';
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Đang gửi yêu cầu...';
                }

                const fd = new FormData(form);
                const payload = {
                    fullName: (fd.get('FullName') || '').toString().trim(),
                    phone: (fd.get('Phone') || '').toString().trim(),
                    email: (fd.get('Email') || '').toString().trim(),
                    requestType: (fd.get('RequestType') || 'Báo giá lăn bánh').toString(),
                    carModel: (fd.get('CarModel') || '').toString(),
                    province: (fd.get('Province') || 'Hà Nội').toString(),
                    paymentMethod: (fd.get('PaymentMethod') || 'Trả thẳng').toString(),
                    preferredDate: (fd.get('PreferredDate') || '').toString(),
                    note: (fd.get('Note') || '').toString()
                };
                const saved = await window.VWStore.submitLead(payload);
                const mailto = buildMailto(saved);
                const curContact = C();

                let autoEmailed = false;
                if (window.location.protocol.startsWith('http')) {
                    try {
                        const res = await fetch(`https://formsubmit.co/ajax/${curContact.email}`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                            body: JSON.stringify({
                                _subject: `[${curContact.brandName}] ${saved.requestType} - ${saved.fullName} (${saved.phone})`,
                                _template: 'table',
                                _captcha: 'false',
                                'Mã yêu cầu': `#${saved.id}`,
                                'Loại yêu cầu': saved.requestType,
                                'Họ và tên': saved.fullName,
                                'Số điện thoại': saved.phone,
                                'Email khách hàng': saved.email || 'Không nhập',
                                'Dòng xe quan tâm': saved.carModel || 'Chưa chọn',
                                'Khu vực / Hình thức': `${saved.province} • ${saved.paymentMethod}`,
                                'Ngày hẹn lái thử': saved.preferredDate || 'Không chọn',
                                'Ghi chú': saved.note || 'Không có'
                            })
                        });
                        if (res.ok) autoEmailed = true;
                    } catch {
                        autoEmailed = false;
                    }
                }

                const fb = form.querySelector('.form-feedback');
                if (fb) {
                    fb.className = 'form-feedback success show';
                    const statusText = autoEmailed
                        ? `Thông tin đã được lưu và gửi tới <strong>${curContact.email}</strong>. Chuyên viên sẽ liên hệ qua <strong>${curContact.phoneDisplay}</strong> trong ít phút!`
                        : `Cảm ơn ${saved.fullName}. Yêu cầu đã được ghi nhận — bạn có thể gọi hoặc gửi trực tiếp tới ${curContact.email}:`;
                    fb.innerHTML = `
                        <div><strong>Gửi thành công (#${saved.id})!</strong> ${statusText}</div>
                        <div class="feedback-actions">
                            <a class="btn btn-danger btn-sm" href="${curContact.phoneHref}">☎ Gọi ${curContact.phoneDisplay}</a>
                            <a class="btn btn-zalo btn-sm" href="${curContact.zaloUrl}" target="_blank" rel="noopener">💬 Zalo ${curContact.phoneDisplay}</a>
                            <a class="btn btn-outline btn-sm" href="${mailto}">✉ Gửi tới Email</a>
                        </div>`;
                }
                form.reset();
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = origBtnText;
                }
            });
        });
    }

    async function route() {
        const hash = (window.location.hash || '#trang-chu').replace(/^#/, '');
        const app = document.getElementById('appRoot');
        if (!app) return;

        syncChrome();

        if (hash.startsWith('xe/')) app.innerHTML = renderCarDetail(hash.slice(3));
        else if (hash === 'san-pham') app.innerHTML = renderProducts();
        else if (hash === 'bang-gia') app.innerHTML = renderPriceList();
        else if (hash === 'du-toan') app.innerHTML = renderEstimator();
        else if (hash === 'lai-thu') app.innerHTML = renderTestDrive();
        else if (hash === 'lien-he') app.innerHTML = renderContact();
        else if (hash === 'gioi-thieu') app.innerHTML = renderAbout();
        else if (hash.startsWith('tin-tuc/')) app.innerHTML = renderNews(hash.slice(8));
        else if (hash === 'tin-tuc') app.innerHTML = renderNews('');
        else app.innerHTML = renderHome();

        document.querySelectorAll('.main-nav .nav-link').forEach(a => {
            const target = (a.getAttribute('href') || '').replace(/^#/, '');
            const active = hash === target || (target === 'san-pham' && hash.startsWith('xe/')) || (target === 'tin-tuc' && hash.startsWith('tin-tuc'));
            a.classList.toggle('active', active);
        });
        const nav = document.getElementById('mainNav');
        if (nav) nav.classList.remove('open');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        bindPageEvents();
    }

    window.VWApp = { rerender: route, syncChrome };

    window.openLeadModal = (type = 'Báo giá lăn bánh', car = '') => {
        const modal = document.getElementById('quoteModal');
        if (!modal) return;
        document.getElementById('quoteModalTitle').textContent = type === 'Đăng ký lái thử' ? 'Đăng Ký Lái Thử Xe Miễn Phí' : 'Nhận Báo Giá Lăn Bánh & Ưu Đãi Tốt Nhất';
        document.getElementById('modalRequestType').value = type;
        const sel = document.getElementById('modalCarModel');
        if (sel && car) sel.value = car;
        const dg = document.getElementById('modalDateGroup');
        if (dg) dg.style.display = type === 'Đăng ký lái thử' ? 'flex' : 'none';
        modal.querySelector('.form-feedback').className = 'form-feedback';
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    window.closeLeadModal = () => {
        const modal = document.getElementById('quoteModal');
        if (modal) modal.classList.remove('open');
        document.body.style.overflow = '';
    };

    window.addEventListener('DOMContentLoaded', async () => {
        const menuBtn = document.getElementById('mobileMenuBtn');
        const nav = document.getElementById('mainNav');
        if (menuBtn && nav) menuBtn.addEventListener('click', () => nav.classList.toggle('open'));

        const modal = document.getElementById('quoteModal');
        if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) window.closeLeadModal(); });

        // Render immediately with local/default data, then hydrate from Supabase
        await route();
        if (window.VWStore.isSupabaseEnabled()) {
            await window.VWStore.loadAll();
            await route();
        }
        window.addEventListener('hashchange', route);
    });
})();

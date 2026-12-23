(() => {
    const LOCAL_KEYS = {
        settings: 'vw_store_settings_v1',
        cars: 'vw_store_cars_v1',
        news: 'vw_store_news_v1',
        leads: 'vw_hanoi_leads',
        demoAuth: 'vw_demo_admin_session'
    };

    const DEFAULT_SETTINGS = {
        brandName: 'Volkswagen Hà Nội',
        brandSub: 'Đại Lý Ủy Quyền 4S',
        showroomTitle: 'Showroom Volkswagen Hà Nội - Đại Lý Ủy Quyền 4S',
        phoneRaw: '0838602299',
        phoneDisplay: '0838.602.299',
        email: 'maiphamthanh240999@gmail.com',
        workingHours: '08:00 - 20:00 (Thứ 2 - Chủ Nhật)',
        showroomAddress: 'Số 68 Võ Chí Công, Quận Tây Hồ, TP. Hà Nội',
        serviceAddress: 'Xưởng Dịch Vụ Volkswagen 4S, Quận Long Biên, TP. Hà Nội',
        logoUrl: '',
        showroomImageUrl: './wwwroot/images/showroom-3s.jpg',
        footerDesc: 'Đại lý ủy quyền phân phối chính hãng các dòng xe ô tô Volkswagen nhập khẩu chuẩn Đức. Cam kết giá tốt nhất, giao xe sớm, hỗ trợ trả góp tới 85% và xưởng dịch vụ chuẩn 4S toàn cầu.',
        theme: {
            navy: '#071A34',
            primary: '#0057B8',
            accent: '#DC2626'
        },
        sections: {
            showQuickStrip: true,
            showConsultBlock: true,
            showShowroomBlock: true,
            showNewsBlock: true
        },
        homeCopy: {
            catalogEyebrow: 'Sản Phẩm Chính Hãng Đức',
            catalogTitle: 'Các Dòng Xe Phân Phối Tại Volkswagen Hà Nội',
            catalogSubtitle: 'Đầy đủ các dòng xe nhập khẩu chính hãng sẵn xe giao ngay với ưu đãi tốt nhất.',
            promoEyebrow: 'Ưu Đãi Độc Quyền Volkswagen Hà Nội',
            promoTitle: 'Nhận Báo Giá Tốt Nhất & Hỗ Trợ Trả Góp Tới 85%',
            promoSubtitle: 'Đội ngũ chuyên viên tư vấn sẵn sàng gửi bảng tính lăn bánh chi tiết từng khoản phí, hỗ trợ ngân hàng siêu tốc và lái thử tận nơi miễn phí.',
            benefit1Title: '💰 Cam Kết Giá Tốt Nhất',
            benefit1Desc: 'Ưu đãi tiền mặt, hỗ trợ lệ phí trước bạ và gói phụ kiện chính hãng.',
            benefit2Title: '🏦 Trả Góp Lãi Suất Ưu Đãi',
            benefit2Desc: 'Liên kết ngân hàng lớn, duyệt hồ sơ nhanh trong 24h, vay tới 8 năm.',
            benefit3Title: '🚘 Lái Thử Tận Nhà Miễn Phí',
            benefit3Desc: 'Đặt lịch mang xe trải nghiệm trực tiếp tại nhà hoặc cơ quan.',
            showroomEyebrow: 'Showroom Chuẩn 4S Toàn Cầu',
            showroomHeading: 'Không Gian Trưng Bày Hiện Đại & Dịch Vụ Chuẩn Đức',
            showroomDesc: 'Showroom được đầu tư đồng bộ theo tiêu chuẩn 4S toàn cầu: trưng bày xe hiện đại, phòng chờ thương gia và xưởng dịch vụ phụ tùng chính hãng.',
            aboutHeading: 'Tập Đoàn Ô Tô Hàng Đầu Châu Âu & Toàn Cầu',
            aboutBody: 'Volkswagen AG sở hữu những công nghệ vận hành hàng đầu thế giới như khung gầm MQB, MLB Evo, hộp số ly hợp kép DSG và dẫn động 4 bánh 4Motion. Tại Việt Nam, dải sản phẩm Viloran, Teramont X, Teramont, Teramont President, Touareg, Tiguan và Golf mang đến đẳng cấp an toàn và tiện nghi chuẩn Đức.'
        },
        heroSlides: [
            {
                pill: '★ MPV Hạng Thương Gia Chuẩn Đức • 7 Chỗ',
                title: 'VOLKSWAGEN VILORAN — Đẳng Cấp Chuyên Cơ Mặt Đất',
                desc: 'Hàng ghế thứ 2 thương gia tích hợp massage, đệm đỡ chân, sưởi & làm mát, cửa trượt điện thông minh và động cơ 2.0L TSI Turbo êm ái chuẩn Đức.',
                priceText: '2.088.000.000 ₫',
                promoText: 'Tặng bệ bước điện chính hãng & hỗ trợ vay tới 85%',
                carName: 'Volkswagen Viloran',
                carSlug: 'volkswagen-viloran',
                imageUrl: './wwwroot/images/vw-hero-viloran.jpg'
            },
            {
                pill: '⚡ SUV Coupé 5 Chỗ Thể Thao • R-Line 4Motion',
                title: 'VOLKSWAGEN TERAMONT X — Bản Lĩnh Khác Biệt',
                desc: 'Kiểu dáng Coupé Fastback mạnh mẽ, đèn IQ.Light LED Matrix hai tầng, dẫn động 4 bánh 4Motion và âm thanh 12 loa Harman Kardon.',
                priceText: '1.998.000.000 ₫',
                promoText: 'Ưu đãi 50% lệ phí trước bạ & quà tặng phụ kiện R-Line',
                carName: 'Volkswagen Teramont X',
                carSlug: 'volkswagen-teramont-x',
                imageUrl: './wwwroot/images/vw-hero-teramont-x.jpg'
            },
            {
                pill: '🔥 Hatchback Huyền Thoại Đức • eTSI / GTI / R',
                title: 'VOLKSWAGEN GOLF — Biểu Tượng Tốc Độ Châu Âu',
                desc: 'Từ 1.5 eTSI Mild-Hybrid tinh tế đến huyền thoại hiệu năng cao Golf GTI và Golf R Performance 4Motion 320 mã lực.',
                priceText: '798.000.000 ₫',
                promoText: 'Đa dạng 6 phiên bản từ Life, Style, R-Line đến GTI & Golf R',
                carName: 'Volkswagen Golf',
                carSlug: 'volkswagen-golf',
                imageUrl: './wwwroot/images/vw-golf.jpg'
            }
        ]
    };

    const DEFAULT_CARS = [
        {
            slug: 'volkswagen-viloran',
            name: 'Volkswagen Viloran',
            tagline: 'MPV hạng thương gia chuẩn Đức — Đẳng cấp chủ nhân tiên phong',
            segment: 'MPV Hạng Sang 7 Chỗ',
            categoryKey: 'mpv-hang-sang',
            fuelType: 'Xăng 2.0L TSI Turbo',
            isPureElectric: false,
            seats: 7,
            badge: 'Bán Chạy Nhất',
            imageUrl: './wwwroot/images/vw-viloran.jpg',
            summary: 'Volkswagen Viloran là mẫu MPV cỡ lớn hạng sang với chiều dài hơn 5,34m, cửa trượt điện thông minh, hàng ghế thứ 2 thương gia tích hợp massage, sưởi/làm mát, đệm đỡ chân và hệ thống an toàn chuẩn Đức.',
            promotionHighlight: 'Tặng bệ bước điện chính hãng + Gói bảo dưỡng định kỳ & hỗ trợ vay tới 85%',
            highlights: [
                'Hàng ghế thương gia chỉnh điện, massage 3 chế độ, làm mát & sưởi ấm',
                'Động cơ 2.0L TSI Turbo 220 mã lực / 350 Nm kết hợp hộp số DSG 7 cấp',
                'Cửa trượt điện thông minh, cửa sổ trời toàn cảnh Panorama siêu rộng',
                'Khung gầm MQB chuẩn Đức chắc chắn cùng hệ thống hỗ trợ lái IQ.Drive'
            ],
            variants: [
                { id: 'viloran-premium', name: 'Viloran Premium', listPrice: 2088000000, engine: '2.0L TSI Turbo', power: '220 PS / 350 Nm', transmission: '7DSG', promoNote: 'Tặng gói phụ kiện cao cấp + bảo hiểm thân vỏ' },
                { id: 'viloran-luxury', name: 'Viloran Luxury', listPrice: 2288000000, engine: '2.0L TSI Turbo', power: '220 PS / 350 Nm', transmission: '7DSG', promoNote: 'Đèn IQ.Light, mâm 20 inch, ghế thương gia full massage' }
            ],
            colors: [
                { name: 'Vàng Champagne Ánh Kim', hex: '#C8B89A' },
                { name: 'Đen Huyền Bí', hex: '#111827' },
                { name: 'Trắng Ngọc Trai', hex: '#F8FAFC' },
                { name: 'Đỏ Đô Sang Trọng', hex: '#7F1D1D' }
            ],
            specs: [
                { group: 'Kích thước & Không gian', items: [['Dài x Rộng x Cao', '5.346 x 1.976 x 1.781 mm'], ['Chiều dài cơ sở', '3.180 mm'], ['Cấu hình chỗ ngồi', '7 chỗ thương gia (2-2-3)'], ['Cửa sau', 'Cửa trượt điện 2 bên chống kẹt']] },
                { group: 'Động cơ & Vận hành', items: [['Động cơ', '2.0L TSI Turbo tăng áp'], ['Công suất cực đại', '220 mã lực'], ['Mô-men xoắn cực đại', '350 Nm'], ['Hộp số', 'Ly hợp kép ướt 7 cấp DSG']] },
                { group: 'An toàn & Tiện nghi', items: [['Hệ thống đèn', 'IQ.Light LED thích ứng tự động'], ['Hỗ trợ lái', 'ACC thích ứng, AEB, Điểm mù, Camera 360°'], ['Điều hòa', '3 vùng độc lập lọc bụi PM2.5'], ['Túi khí', '7 - 9 túi khí chuẩn Châu Âu']] }
            ]
        },
        {
            slug: 'volkswagen-teramont-x',
            name: 'Volkswagen Teramont X',
            tagline: 'SUV Coupé thể thao 5 chỗ — Bản lĩnh khác biệt mọi cung đường',
            segment: 'SUV Coupé 5 Chỗ',
            categoryKey: 'suv-coupe-hang-sang',
            fuelType: 'Xăng 2.0L TSI 4Motion',
            isPureElectric: false,
            seats: 5,
            badge: 'SUV Coupé Hot',
            imageUrl: './wwwroot/images/vw-teramont-x.jpg',
            summary: 'Volkswagen Teramont X sở hữu kiểu dáng SUV lai Coupé thể thao đầy cuốn hút với gói ngoại thất R-Line, đèn IQ.Light LED Matrix hai tầng, dẫn động 4 bánh 4Motion và âm thanh 12 loa Harman Kardon.',
            promotionHighlight: 'Ưu đãi 50% lệ phí trước bạ + Tặng gói phụ kiện R-Line chính hãng',
            highlights: [
                'Thiết kế SUV Coupé Fastback năng động với mâm thể thao 20 - 21 inch',
                'Động cơ 2.0L TSI 220 mã lực kết hợp dẫn động 4 bánh toàn thời gian 4Motion',
                'Hệ thống đèn IQ.Light LED Matrix 2 tầng kèm dải LED logo phát sáng',
                'Âm thanh vòm 12 loa Harman Kardon, HUD kính lái & đèn viền 30 màu'
            ],
            variants: [
                { id: 'teramont-x-luxury', name: 'Teramont X Luxury', listPrice: 1998000000, engine: '2.0L TSI Turbo', power: '220 PS / 350 Nm', transmission: '7DSG 4Motion', promoNote: 'Hỗ trợ lệ phí trước bạ + trả góp 85%' },
                { id: 'teramont-x-platinum', name: 'Teramont X Platinum', listPrice: 2168000000, engine: '2.0L TSI Turbo', power: '220 PS / 350 Nm', transmission: '7DSG 4Motion', promoNote: 'Gói ngoại thất R-Line đen bóng, 12 loa Harman Kardon' }
            ],
            colors: [
                { name: 'Trắng Ngọc Trai', hex: '#F8FAFC' },
                { name: 'Đen Obsidian', hex: '#0F172A' },
                { name: 'Xám Xi Măng', hex: '#64748B' },
                { name: 'Đỏ Kings Red', hex: '#B91C1C' }
            ],
            specs: [
                { group: 'Kích thước & Kiểu dáng', items: [['Dài x Rộng x Cao', '4.905 x 1.989 x 1.729 mm'], ['Chiều dài cơ sở', '2.980 mm'], ['Mâm & Lốp', '20 - 21 inch thể thao'], ['Số chỗ ngồi', '5 chỗ siêu rộng']] },
                { group: 'Động cơ & Dẫn động', items: [['Động cơ', '2.0L TSI Turbo (220 PS / 350 Nm)'], ['Hộp số', 'DSG 7 cấp'], ['Hệ dẫn động', '4Motion 4 bánh toàn thời gian'], ['Âm thanh', '12 loa Harman Kardon']] }
            ]
        },
        {
            slug: 'volkswagen-teramont',
            name: 'Volkswagen Teramont',
            tagline: 'SUV 7 chỗ cỡ lớn đích thực — Rộng rãi hàng đầu cho gia đình',
            segment: 'SUV 7 Chỗ Cỡ Lớn',
            categoryKey: 'suv-co-lon',
            fuelType: 'Xăng 2.0L TSI 4Motion',
            isPureElectric: false,
            seats: 7,
            badge: 'SUV 7 Chỗ Nhập Khẩu',
            imageUrl: './wwwroot/images/vw-teramont.jpg',
            summary: 'Volkswagen Teramont nổi tiếng với thân xe dài hơn 5 mét, 3 hàng ghế rộng rãi cho 7 người lớn thực thụ, khung gầm MQB vững chãi chuẩn an toàn 5 sao NHTSA và hệ dẫn động 4Motion mạnh mẽ.',
            promotionHighlight: 'Ưu đãi tiền mặt đặc biệt + Tặng bảo hiểm vật chất & bệ bước điện',
            highlights: [
                'Chiều dài 5.037 mm mang lại không gian 7 chỗ thực thụ hàng đầu phân khúc',
                'Hệ dẫn động 4 bánh 4Motion linh hoạt chinh phục mọi địa hình',
                'Đạt chứng nhận an toàn 5 sao cao nhất từ NHTSA (Mỹ)',
                'Phiên bản Limited Edition nâng cấp âm thanh Dynaudio, camera 360° & cốp điện'
            ],
            variants: [
                { id: 'teramont-base', name: 'Teramont Tiêu chuẩn', listPrice: 1788000000, engine: '2.0L TSI Turbo', power: '220 PS / 350 Nm', transmission: '8AT 4Motion', promoNote: 'Mức giá tốt nhất phân khúc SUV 7 chỗ Đức' },
                { id: 'teramont-limited', name: 'Teramont Limited Edition', listPrice: 2138000000, engine: '2.0L TSI Turbo', power: '220 PS / 350 Nm', transmission: '8AT 4Motion', promoNote: 'Nâng cấp loa Dynaudio, bệ bước điện, phim 3M' }
            ],
            colors: [
                { name: 'Xám Platinum', hex: '#4B5563' },
                { name: 'Đen Ngọc Trai', hex: '#111827' },
                { name: 'Trắng Tinh Khiết', hex: '#F9FAFB' },
                { name: 'Xanh Tourmaline', hex: '#1E3A8A' }
            ],
            specs: [
                { group: 'Kích thước & Không gian 7 chỗ', items: [['Dài x Rộng x Cao', '5.037 x 1.989 x 1.773 mm'], ['Chiều dài cơ sở', '2.980 mm'], ['Số chỗ ngồi', '7 chỗ rộng rãi (2-3-2)'], ['Khoang hành lý tối đa', '2.741 lít']] },
                { group: 'Động cơ & Vận hành', items: [['Động cơ', '2.0L TSI Turbo (220 PS / 350 Nm)'], ['Hệ dẫn động', '4Motion 4 bánh toàn thời gian'], ['Chế độ lái', 'Eco, Normal, Sport, Snow, Offroad'], ['Cửa sổ trời', 'Toàn cảnh Panorama']] }
            ]
        },
        {
            slug: 'volkswagen-teramont-president',
            name: 'Volkswagen Teramont President',
            tagline: 'SUV 6 chỗ thương gia — Quyền uy và tiện nghi hạng nhất',
            segment: 'SUV 6 Chỗ Thương Gia',
            categoryKey: 'suv-co-lon',
            fuelType: 'Xăng 2.0L TSI 4Motion',
            isPureElectric: false,
            seats: 6,
            badge: 'Phiên Bản 6 Chỗ VIP',
            imageUrl: './wwwroot/images/vw-teramont.jpg',
            summary: 'Volkswagen Teramont President kết hợp sự bề thế mạnh mẽ của SUV cỡ lớn cùng khoang nội thất 6 chỗ hạng thương gia (2-2-2), hàng ghế giữa tách biệt có massage, bệ đỡ chân và trang bị đẳng cấp doanh nhân.',
            promotionHighlight: 'Gói ưu đãi đặc quyền doanh nhân + Hỗ trợ đăng ký biển số trọn gói',
            highlights: [
                'Cấu hình 6 chỗ ngồi (2-2-2) với 2 ghế thương gia độc lập ở hàng giữa',
                'Ghế thương gia chỉnh điện, sưởi/làm mát, massage và tựa chân thư giãn',
                'Động cơ 2.0L TSI 220 mã lực kết hợp dẫn động 4 bánh 4Motion êm ái',
                'Hệ thống đèn IQ.Light, âm thanh cao cấp & gói hỗ trợ lái chủ động đầy đủ'
            ],
            variants: [
                { id: 'teramont-president', name: 'Teramont President (6 chỗ)', listPrice: 2488000000, engine: '2.0L TSI Turbo', power: '220 PS / 350 Nm', transmission: '7DSG 4Motion', promoNote: 'Khoang thương gia 6 chỗ sang trọng bậc nhất' },
                { id: 'teramont-pro', name: 'Teramont Pro / Pro Max', listPrice: 2799000000, engine: '2.0L TSI Evo5', power: '272 PS / 400 Nm', transmission: '7DSG 4Motion', promoNote: 'Thế hệ mới nhất, động cơ EA888 Evo5 mạnh mẽ' }
            ],
            colors: [
                { name: 'Đen Obsidian', hex: '#0F172A' },
                { name: 'Xám Titan', hex: '#475569' },
                { name: 'Trắng Ngọc Trai', hex: '#F8FAFC' }
            ],
            specs: [
                { group: 'Không gian & Tiện nghi VIP', items: [['Cấu hình ghế', '6 chỗ thương gia (2-2-2)'], ['Tiện ích hàng ghế 2', 'Chỉnh điện, massage, làm mát, sưởi, bệ đỡ chân'], ['Hệ truyền động', '2.0L TSI + 4Motion AWD'], ['An toàn', 'IQ.Drive, Camera 360°, AEB']] }
            ]
        },
        {
            slug: 'volkswagen-touareg',
            name: 'Volkswagen Touareg',
            tagline: 'Flagship SUV đầu bảng — Chung nền tảng khung gầm Porsche Cayenne & Audi Q7',
            segment: 'SUV Hạng Sang Đầu Bảng',
            categoryKey: 'suv-coupe-hang-sang',
            fuelType: 'Xăng 2.0L TSI 4Motion',
            isPureElectric: false,
            seats: 5,
            badge: 'Flagship Đầu Bảng',
            imageUrl: './wwwroot/images/vw-touareg.jpg',
            summary: 'Volkswagen Touareg là biểu tượng đỉnh cao công nghệ Đức, phát triển trên nền tảng khung gầm MLB Evo chung với Audi Q7 và Porsche Cayenne, nổi bật với treo khí nén nâng hạ gầm, khoang lái Innovision Cockpit 15 inch và 14 loa Dynaudio.',
            promotionHighlight: 'Ưu đãi cực lớn lên tới hàng trăm triệu đồng cho khách ký hợp đồng tháng này',
            highlights: [
                'Nền tảng khung gầm MLB Evo chung với Porsche Cayenne, Audi Q7 & Bentley Bentayga',
                'Hệ thống treo khí nén điện tử nâng hạ gầm chủ động êm ái đỉnh cao',
                'Khoang lái kỹ thuật số Innovision Cockpit với màn hình trung tâm 15 inch',
                'Hệ thống âm thanh 14 loa Dynaudio 730W, ghế massage & HUD kính lái'
            ],
            variants: [
                { id: 'touareg-elegance', name: 'Touareg Elegance', listPrice: 2368000000, engine: '2.0L TSI Turbo', power: '251 PS / 370 Nm', transmission: '8AT 4Motion', promoNote: 'SUV hạng sang nhập khẩu Châu Âu giá cực tốt' },
                { id: 'touareg-luxury', name: 'Touareg Luxury', listPrice: 2768000000, engine: '2.0L TSI Turbo', power: '251 PS / 370 Nm', transmission: '8AT 4Motion', promoNote: 'Treo khí nén, 14 loa Dynaudio, ghế da Savona' },
                { id: 'touareg-highline', name: 'Touareg Highline', listPrice: 3099000000, engine: '2.0L TSI Turbo', power: '251 PS / 370 Nm', transmission: '8AT 4Motion', promoNote: 'IQ.Light HD Matrix thế hệ mới nhất' },
                { id: 'touareg-rline', name: 'Touareg R-Line', listPrice: 3399000000, engine: '2.0L TSI Turbo', power: '251 PS / 370 Nm', transmission: '8AT 4Motion', promoNote: 'Gói thể thao R-Line cao cấp nhất đầu bảng' }
            ],
            colors: [
                { name: 'Xanh Lapiz Metallic', hex: '#1D4ED8' },
                { name: 'Đen Grenadilla', hex: '#0F172A' },
                { name: 'Bạc Ánh Kim', hex: '#CBD5E1' },
                { name: 'Trắng Oryx Pearl', hex: '#FFFFFF' }
            ],
            specs: [
                { group: 'Kích thước & Khung gầm MLB Evo', items: [['Dài x Rộng x Cao', '4.878 x 1.984 x 1.717 mm'], ['Chiều dài cơ sở', '2.894 mm'], ['Hệ thống treo', 'Treo khí nén điện tử nâng hạ gầm'], ['Số chỗ ngồi', '5 chỗ hạng sang']] },
                { group: 'Động cơ & Công nghệ đỉnh cao', items: [['Động cơ', '2.0L TSI Turbo (251 PS / 370 Nm)'], ['Hộp số & Dẫn động', '8AT Tiptronic • 4Motion AWD'], ['Khoang lái', 'Innovision Cockpit 12.3" + 15"'], ['Âm thanh', '14 loa Dynaudio 730W']] }
            ]
        },
        {
            slug: 'volkswagen-tiguan',
            name: 'Volkswagen Tiguan',
            tagline: 'SUV 5+2 chuẩn Đức thực dụng, linh hoạt cho đô thị và gia đình',
            segment: 'SUV 5+2 Đô Thị',
            categoryKey: 'suv-do-thi-hatchback',
            fuelType: 'Xăng 2.0L TSI 4Motion',
            isPureElectric: false,
            seats: 7,
            badge: 'SUV Đức Bán Chạy',
            imageUrl: './wwwroot/images/vw-tiguan.jpg',
            summary: 'Volkswagen Tiguan là dòng SUV bán chạy nhất toàn cầu của Volkswagen, kết hợp kích thước linh hoạt trong phố cùng cấu hình 5+2 chỗ tiện dụng, động cơ 2.0L TSI dẫn động 4Motion và độ bền bỉ chuẩn Đức.',
            promotionHighlight: 'Hỗ trợ 100% lệ phí trước bạ (tùy phiên bản) + Tặng gói phụ kiện Platinum',
            highlights: [
                'Cấu hình 5+2 linh hoạt, gập phẳng hàng ghế sau mở rộng khoang hành lý',
                'Động cơ 2.0L TSI 180 mã lực, hộp số DSG 7 cấp & dẫn động 4Motion',
                'Bản Platinum trang bị 10 loa Dynaudio, Camera 360°, sạc không dây & bệ bước',
                'Đèn IQ.Light LED thông minh, điều hòa 3 vùng độc lập chuẩn Châu Âu'
            ],
            variants: [
                { id: 'tiguan-facelift', name: 'Tiguan Facelift', listPrice: 1399000000, engine: '2.0L TSI Turbo', power: '180 PS / 320 Nm', transmission: '7DSG 4Motion', promoNote: 'Giá ưu đãi cực hấp dẫn cho SUV Đức 5+2' },
                { id: 'tiguan-luxury', name: 'Tiguan Luxury', listPrice: 1599000000, engine: '2.0L TSI Turbo', power: '180 PS / 320 Nm', transmission: '7DSG 4Motion', promoNote: 'Hỗ trợ trả góp tới 85% giá trị xe' },
                { id: 'tiguan-platinum', name: 'Tiguan Platinum', listPrice: 1688000000, engine: '2.0L TSI Turbo', power: '180 PS / 320 Nm', transmission: '7DSG 4Motion', promoNote: 'Full gói Platinum: 10 loa Dynaudio, Camera 360°' }
            ],
            colors: [
                { name: 'Bạc Reflex Silver', hex: '#CBD5E1' },
                { name: 'Trắng Pure White', hex: '#F8FAFC' },
                { name: 'Đen Deep Black', hex: '#111827' },
                { name: 'Xanh Nightshade', hex: '#1E3A5F' }
            ],
            specs: [
                { group: 'Kích thước & Thông số vận hành', items: [['Dài x Rộng x Cao', '4.701 x 1.839 x 1.674 mm'], ['Số chỗ ngồi', '5+2 chỗ linh hoạt'], ['Động cơ', '2.0L TSI Turbo (180 PS / 320 Nm)'], ['Hộp số & Dẫn động', '7DSG • 4Motion AWD']] }
            ]
        },
        {
            slug: 'volkswagen-golf',
            name: 'Volkswagen Golf',
            tagline: 'Biểu tượng Hatchback hiệu năng cao huyền thoại từ nước Đức',
            segment: 'Hatchback Thể Thao 5 Chỗ',
            categoryKey: 'suv-do-thi-hatchback',
            fuelType: '1.5 eTSI Mild-Hybrid / 2.0 TSI',
            isPureElectric: false,
            seats: 5,
            badge: 'Từ 798 Triệu • GTI / R',
            imageUrl: './wwwroot/images/vw-golf.jpg',
            summary: 'Volkswagen Golf — huyền thoại Hatchback Châu Âu nay phân phối chính hãng tại Việt Nam với đầy đủ các phiên bản từ 1.5 eTSI tiết kiệm đến hiệu năng đỉnh cao Golf GTI và Golf R Performance 4Motion trên 300 mã lực.',
            promotionHighlight: 'Nhận đặt cọc sớm các phiên bản eTSI, GTI & Golf R kèm ưu đãi phụ kiện chính hãng',
            highlights: [
                'Đa dạng lựa chọn: 1.5 eTSI Mild-Hybrid (150 PS), GTI (245 PS) & Golf R (320 PS)',
                'Cảm giác lái thuần chất thể thao Đức, vào cua chính xác với hộp số DSG 7 cấp',
                'Thiết kế Mk8.5 sắc sảo với đèn IQ.Light LED Matrix & khoang lái kỹ thuật số',
                'Phiên bản Golf R Performance trang bị hệ dẫn động 4Motion phân bổ mô-men xoắn'
            ],
            variants: [
                { id: 'golf-life', name: 'Golf 1.5 eTSI Life', listPrice: 798000000, engine: '1.5L eTSI Mild-Hybrid', power: '150 PS / 250 Nm', transmission: '7DSG', promoNote: 'Mẫu xe Đức nhập khẩu giá tốt nhất từ 798 triệu' },
                { id: 'golf-style', name: 'Golf 1.5 eTSI Style', listPrice: 898000000, engine: '1.5L eTSI Mild-Hybrid', power: '150 PS / 250 Nm', transmission: '7DSG', promoNote: 'Nâng cấp tiện nghi & hỗ trợ lái thông minh' },
                { id: 'golf-rline', name: 'Golf 1.5 eTSI R-Line', listPrice: 998000000, engine: '1.5L eTSI Mild-Hybrid', power: '150 PS / 250 Nm', transmission: '7DSG', promoNote: 'Bodykit thể thao R-Line, ghế ôm lưng' },
                { id: 'golf-gti-lite', name: 'Golf GTI Lite', listPrice: 1288000000, engine: '2.0L TSI Turbo', power: '245 PS / 370 Nm', transmission: '7DSG', promoNote: 'Hot-hatch huyền thoại tăng tốc phấn khích' },
                { id: 'golf-gti-perf', name: 'Golf GTI Performance', listPrice: 1468000000, engine: '2.0L TSI Turbo', power: '245 PS / 370 Nm', transmission: '7DSG', promoNote: 'Full trang bị hiệu năng cao GTI' },
                { id: 'golf-r', name: 'Golf R Performance 4Motion', listPrice: 1898000000, engine: '2.0L TSI R-Spec', power: '320 PS / 420 Nm', transmission: '7DSG 4Motion', promoNote: 'Đỉnh cao hiệu năng: 0-100 km/h dưới 4.7 giây' }
            ],
            colors: [
                { name: 'Đỏ Kings Red', hex: '#DC2626' },
                { name: 'Xanh Lapiz Blue', hex: '#1D4ED8' },
                { name: 'Trắng Pure White', hex: '#FFFFFF' },
                { name: 'Xám Moonstone', hex: '#6B7280' }
            ],
            specs: [
                { group: 'Động cơ & Hiệu năng', items: [['Bản 1.5 eTSI', 'Mild-Hybrid 48V • 150 PS / 250 Nm'], ['Bản Golf GTI', '2.0L TSI Turbo • 245 PS / 370 Nm'], ['Bản Golf R', '2.0L TSI • 320 PS • 4Motion AWD'], ['Hộp số', 'Ly hợp kép 7 cấp DSG thể thao']] }
            ]
        }
    ];

    const DEFAULT_NEWS = [
        {
            slug: 'uu-dai-thang-nay-tai-volkswagen-ha-noi',
            title: 'Chương Trình Ưu Đãi Đặc Biệt Tại Volkswagen Hà Nội: Hỗ Trợ Trước Bạ & Quà Tặng Chính Hãng',
            category: 'Khuyến Mãi',
            date: 'Tháng 12/2026',
            imageUrl: './wwwroot/images/vw-hero-viloran.jpg',
            excerpt: 'Khách hàng ký hợp đồng mua xe Volkswagen Viloran, Teramont X, Teramont, Touareg, Tiguan và Golf nhận ngay gói ưu đãi tiền mặt, bảo hiểm thân vỏ và hỗ trợ trả góp tới 85%.',
            body: [
                'Nhằm mang đến cơ hội sở hữu những dòng xe Đức đẳng cấp với mức chi phí tối ưu nhất, Volkswagen Hà Nội triển khai chương trình ưu đãi đặc biệt áp dụng trên toàn bộ dải sản phẩm.',
                'Khách hàng chọn Volkswagen Viloran được tặng bệ bước điện chính hãng cùng gói bảo dưỡng định kỳ; khách hàng chọn Teramont X, Tiguan và Touareg nhận ưu đãi hỗ trợ lệ phí trước bạ và chiết khấu trực tiếp cực hấp dẫn.',
                'Liên hệ trực tiếp hotline 0838.602.299 hoặc email maiphamthanh240999@gmail.com để nhận bảng tính lăn bánh chi tiết nhất.'
            ]
        },
        {
            slug: 'danh-gia-volkswagen-viloran',
            title: 'Đánh Giá Volkswagen Viloran: Chuẩn Mực MPV Hạng Thương Gia Của Người Thành Đạt',
            category: 'Đánh Giá Xe',
            date: '18/12/2026',
            imageUrl: './wwwroot/images/vw-viloran.jpg',
            excerpt: 'Chiều dài vượt trội 5.346 mm, hàng ghế thương gia tích hợp massage & đệm đỡ chân cùng khả năng cách âm đỉnh cao giúp Viloran dẫn đầu phân khúc MPV cao cấp.',
            body: [
                'Volkswagen Viloran chinh phục giới doanh nhân và các gia đình cao cấp ngay từ lần trải nghiệm đầu tiên nhờ không gian cabin rộng mênh mông cùng hai ghế thương gia hạng nhất ở hàng thứ 2.',
                'Khối động cơ 2.0L TSI Turbo 220 mã lực kết hợp hộp số DSG 7 cấp cho cảm giác lái đầm chắc, êm ái chuẩn xe Đức cả trong đô thị lẫn cao tốc đường dài.',
                'Đặt lịch lái thử thực tế ngay qua hotline/Zalo 0838.602.299 hoặc email maiphamthanh240999@gmail.com.'
            ]
        },
        {
            slug: 'volkswagen-golf-chinh-thuc-phan-phoi',
            title: 'Volkswagen Golf Thế Hệ Mới: Từ 1.5 eTSI Đến Golf GTI & Golf R Performance 4Motion',
            category: 'Sản Phẩm Mới',
            date: '12/12/2026',
            imageUrl: './wwwroot/images/vw-golf.jpg',
            excerpt: 'Dòng hatchback huyền thoại Volkswagen Golf mang tới dải phiên bản phong phú từ 798 triệu đến bản hiệu năng cao Golf R 320 mã lực dẫn động 4 bánh 4Motion.',
            body: [
                'Volkswagen Golf từ lâu đã là chuẩn mực trong phân khúc hatchback hiệu năng cao tại Châu Âu nhờ khung gầm cân bằng hoàn hảo và cảm giác lái thể thao chuẩn xác.',
                'Với mức giá khởi điểm từ 798 triệu đồng cho bản 1.5 eTSI Life cùng hai biểu tượng tốc độ Golf GTI và Golf R Performance 4Motion, người yêu xe Đức tại Việt Nam có thêm lựa chọn không thể bỏ qua.',
                'Liên hệ ngay 0838.602.299 hoặc maiphamthanh240999@gmail.com để nhận báo giá lăn bánh và đặt lịch lái thử.'
            ]
        }
    ];

    function clone(x) { return JSON.parse(JSON.stringify(x)); }

    function createClient() {
        const cfg = window.VW_SUPABASE_CONFIG || {};
        if (cfg.url && cfg.anonKey && window.supabase && typeof window.supabase.createClient === 'function') {
            return window.supabase.createClient(cfg.url.trim(), cfg.anonKey.trim());
        }
        return null;
    }

    const sb = createClient();

    const state = {
        settings: loadLocal(LOCAL_KEYS.settings, DEFAULT_SETTINGS),
        cars: loadLocal(LOCAL_KEYS.cars, DEFAULT_CARS),
        news: loadLocal(LOCAL_KEYS.news, DEFAULT_NEWS),
        ready: false
    };

    function loadLocal(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return clone(fallback);
            const parsed = JSON.parse(raw);
            return parsed || clone(fallback);
        } catch {
            return clone(fallback);
        }
    }

    function enrichContact(s) {
        const merged = {
            ...clone(DEFAULT_SETTINGS),
            ...s,
            theme: { ...DEFAULT_SETTINGS.theme, ...(s.theme || {}) },
            sections: { ...DEFAULT_SETTINGS.sections, ...(s.sections || {}) },
            homeCopy: { ...DEFAULT_SETTINGS.homeCopy, ...(s.homeCopy || {}) }
        };
        const cleanPhone = (merged.phoneRaw || '0838602299').replace(/[^\d]/g, '');
        return {
            ...merged,
            phoneRaw: cleanPhone,
            phoneHref: `tel:${cleanPhone}`,
            smsHref: `sms:${cleanPhone}`,
            zaloUrl: `https://zalo.me/${cleanPhone}`,
            emailHref: `mailto:${merged.email}`
        };
    }

    async function loadAll() {
        if (!sb) {
            state.ready = true;
            return state;
        }
        try {
            const [setRes, carRes, newsRes] = await Promise.all([
                sb.from('site_settings').select('data').eq('id', 'main').maybeSingle(),
                sb.from('cars').select('slug, sort_order, data').order('sort_order', { ascending: true }),
                sb.from('news_articles').select('slug, sort_order, data').order('sort_order', { ascending: true })
            ]);
            if (setRes.data && setRes.data.data) {
                state.settings = { ...clone(DEFAULT_SETTINGS), ...setRes.data.data };
            }
            if (carRes.data && carRes.data.length > 0) {
                state.cars = carRes.data.map(r => ({ ...r.data, slug: r.slug }));
            }
            if (newsRes.data && newsRes.data.length > 0) {
                state.news = newsRes.data.map(r => ({ ...r.data, slug: r.slug }));
            }
        } catch (err) {
            console.warn('Không tải được dữ liệu từ Supabase, dùng dữ liệu mặc định:', err);
        }
        state.ready = true;
        return state;
    }

    async function saveSettings(newSettings) {
        state.settings = { ...state.settings, ...newSettings };
        localStorage.setItem(LOCAL_KEYS.settings, JSON.stringify(state.settings));
        if (sb) {
            const { error } = await sb.from('site_settings').upsert({
                id: 'main',
                data: state.settings,
                updated_at: new Date().toISOString()
            });
            if (error) throw error;
        }
    }

    async function upsertCar(carObj) {
        const idx = state.cars.findIndex(c => c.slug === carObj.slug);
        if (idx >= 0) state.cars[idx] = carObj;
        else state.cars.push(carObj);
        localStorage.setItem(LOCAL_KEYS.cars, JSON.stringify(state.cars));
        if (sb) {
            const sortOrder = idx >= 0 ? idx : state.cars.length - 1;
            const { error } = await sb.from('cars').upsert({
                slug: carObj.slug,
                sort_order: sortOrder,
                data: carObj,
                updated_at: new Date().toISOString()
            });
            if (error) throw error;
        }
    }

    async function deleteCar(slug) {
        state.cars = state.cars.filter(c => c.slug !== slug);
        localStorage.setItem(LOCAL_KEYS.cars, JSON.stringify(state.cars));
        if (sb) {
            const { error } = await sb.from('cars').delete().eq('slug', slug);
            if (error) throw error;
        }
    }

    async function upsertNews(articleObj) {
        const idx = state.news.findIndex(n => n.slug === articleObj.slug);
        if (idx >= 0) state.news[idx] = articleObj;
        else state.news.unshift(articleObj);
        localStorage.setItem(LOCAL_KEYS.news, JSON.stringify(state.news));
        if (sb) {
            const sortOrder = idx >= 0 ? idx : 0;
            const { error } = await sb.from('news_articles').upsert({
                slug: articleObj.slug,
                sort_order: sortOrder,
                data: articleObj,
                updated_at: new Date().toISOString()
            });
            if (error) throw error;
        }
    }

    async function deleteNews(slug) {
        state.news = state.news.filter(n => n.slug !== slug);
        localStorage.setItem(LOCAL_KEYS.news, JSON.stringify(state.news));
        if (sb) {
            const { error } = await sb.from('news_articles').delete().eq('slug', slug);
            if (error) throw error;
        }
    }

    async function submitLead(payload) {
        const id = Math.random().toString(36).substring(2, 10).toUpperCase();
        const item = {
            id,
            createdAt: new Date().toLocaleString('vi-VN'),
            status: 'Mới',
            ...payload
        };

        const localLeads = loadLocal(LOCAL_KEYS.leads, []);
        localLeads.unshift(item);
        localStorage.setItem(LOCAL_KEYS.leads, JSON.stringify(localLeads));

        if (sb) {
            try {
                await sb.from('leads').insert({
                    id: item.id,
                    full_name: item.fullName,
                    phone: item.phone,
                    email: item.email || null,
                    request_type: item.requestType,
                    car_model: item.carModel || null,
                    province: item.province || null,
                    payment_method: item.paymentMethod || null,
                    preferred_date: item.preferredDate || null,
                    note: item.note || null,
                    status: 'Mới'
                });
            } catch (err) {
                console.warn('Lưu lead lên Supabase thất bại:', err);
            }
        }
        return item;
    }

    async function getLeads() {
        if (sb) {
            const { data, error } = await sb.from('leads').select('*').order('created_at', { ascending: false });
            if (!error && data) {
                return data.map(r => ({
                    id: r.id,
                    createdAt: new Date(r.created_at).toLocaleString('vi-VN'),
                    fullName: r.full_name,
                    phone: r.phone,
                    email: r.email || '',
                    requestType: r.request_type,
                    carModel: r.car_model || '',
                    province: r.province || '',
                    paymentMethod: r.payment_method || '',
                    preferredDate: r.preferred_date || '',
                    note: r.note || '',
                    status: r.status || 'Mới'
                }));
            }
        }
        return loadLocal(LOCAL_KEYS.leads, []);
    }

    async function updateLeadStatus(id, status) {
        const localLeads = loadLocal(LOCAL_KEYS.leads, []);
        const found = localLeads.find(l => l.id === id);
        if (found) {
            found.status = status;
            localStorage.setItem(LOCAL_KEYS.leads, JSON.stringify(localLeads));
        }
        if (sb) {
            const { error } = await sb.from('leads').update({ status }).eq('id', id);
            if (error) throw error;
        }
    }

    async function deleteLead(id) {
        const localLeads = loadLocal(LOCAL_KEYS.leads, []).filter(l => l.id !== id);
        localStorage.setItem(LOCAL_KEYS.leads, JSON.stringify(localLeads));
        if (sb) {
            const { error } = await sb.from('leads').delete().eq('id', id);
            if (error) throw error;
        }
    }

    async function uploadImage(file) {
        if (sb) {
            const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
            const fileName = `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
            const { error } = await sb.storage.from('car-images').upload(fileName, file, { upsert: true });
            if (error) throw error;
            const { data } = sb.storage.from('car-images').getPublicUrl(fileName);
            return data.publicUrl;
        }
        // Local mode: compress to data URL so it fits comfortably in localStorage
        return await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const img = new Image();
                img.onload = () => {
                    const maxW = 960;
                    const scale = img.width > maxW ? maxW / img.width : 1;
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.round(img.width * scale);
                    canvas.height = Math.round(img.height * scale);
                    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL('image/jpeg', 0.82));
                };
                img.onerror = reject;
                img.src = reader.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    async function seedDefaultsToSupabase() {
        if (!sb) throw new Error('Chưa cấu hình URL và Anon Key của Supabase trong wwwroot/js/supabase-config.js');
        await saveSettings(state.settings);
        for (let i = 0; i < state.cars.length; i++) {
            const c = state.cars[i];
            const { error } = await sb.from('cars').upsert({ slug: c.slug, sort_order: i, data: c, updated_at: new Date().toISOString() });
            if (error) throw error;
        }
        for (let i = 0; i < state.news.length; i++) {
            const n = state.news[i];
            const { error } = await sb.from('news_articles').upsert({ slug: n.slug, sort_order: i, data: n, updated_at: new Date().toISOString() });
            if (error) throw error;
        }
    }

    function isAllowedEmail(email) {
        const cfg = window.VW_SUPABASE_CONFIG || {};
        const list = Array.isArray(cfg.allowedAdminEmails)
            ? cfg.allowedAdminEmails.map(e => (e || '').trim().toLowerCase()).filter(Boolean)
            : [];
        if (list.length === 0) return true;
        return list.includes((email || '').trim().toLowerCase());
    }

    async function getSession() {
        if (!sb) return null;
        const { data } = await sb.auth.getSession();
        if (!data.session || !data.session.user) return null;
        const email = data.session.user.email || '';
        if (!isAllowedEmail(email)) {
            await sb.auth.signOut();
            return null;
        }
        return { email, mode: 'supabase' };
    }

    async function signIn(email, password) {
        const cleanEmail = (email || '').trim().toLowerCase();
        if (!cleanEmail || !password) {
            throw new Error('Vui lòng nhập đầy đủ Email và Mật khẩu.');
        }
        if (!sb) {
            throw new Error('Trang quản trị chưa được kết nối tài khoản Supabase. Vui lòng điền Project URL và anonKey trong wwwroot/js/supabase-config.js rồi tạo tài khoản cho khách trong Supabase Authentication.');
        }
        if (!isAllowedEmail(cleanEmail)) {
            throw new Error('Tài khoản này không được cấp quyền truy cập trang quản trị.');
        }
        const { data, error } = await sb.auth.signInWithPassword({ email: cleanEmail, password });
        if (error) {
            throw new Error('Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại tài khoản được cấp.');
        }
        const signedEmail = (data.user && data.user.email) || cleanEmail;
        if (!isAllowedEmail(signedEmail)) {
            await sb.auth.signOut();
            throw new Error('Tài khoản này không được cấp quyền truy cập trang quản trị.');
        }
        return { email: signedEmail, mode: 'supabase' };
    }

    async function signOut() {
        if (sb) await sb.auth.signOut();
        localStorage.removeItem(LOCAL_KEYS.demoAuth);
    }

    async function updatePassword(newPassword) {
        if (!newPassword || newPassword.length < 6) {
            throw new Error('Mật khẩu mới cần có ít nhất 6 ký tự.');
        }
        if (!sb) {
            throw new Error('Chưa kết nối Supabase.');
        }
        const { error } = await sb.auth.updateUser({ password: newPassword });
        if (error) throw error;
        return true;
    }

    window.VWStore = {
        isSupabaseEnabled: () => !!sb,
        loadAll,
        getContact: () => enrichContact(state.settings),
        getHeroSlides: () => state.settings.heroSlides || DEFAULT_SETTINGS.heroSlides,
        getCars: () => state.cars,
        getNews: () => state.news,
        saveSettings,
        upsertCar,
        deleteCar,
        upsertNews,
        deleteNews,
        submitLead,
        getLeads,
        updateLeadStatus,
        deleteLead,
        uploadImage,
        seedDefaultsToSupabase,
        getSession,
        signIn,
        signOut,
        updatePassword
    };
})();

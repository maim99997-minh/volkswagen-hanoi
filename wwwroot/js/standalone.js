(() => {
    const CONTACT = {
        brandName: 'Volkswagen Hà Nội',
        showroomTitle: 'Showroom Volkswagen Hà Nội - Đại Lý Ủy Quyền 4S',
        phoneRaw: '0838602299',
        phoneDisplay: '0838.602.299',
        phoneHref: 'tel:0838602299',
        smsHref: 'sms:0838602299',
        zaloUrl: 'https://zalo.me/0838602299',
        email: 'maiphamthanh240999@gmail.com',
        emailHref: 'mailto:maiphamthanh240999@gmail.com',
        workingHours: '08:00 - 20:00 (Thứ 2 - Chủ Nhật)',
        showroomAddress: 'Số 68 Võ Chí Công, Quận Tây Hồ, TP. Hà Nội',
        serviceAddress: 'Xưởng Dịch Vụ Volkswagen 4S, Quận Long Biên, TP. Hà Nội'
    };

    const CARS = [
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

    const NEWS = [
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

    const fmt = (n) => new Intl.NumberFormat('vi-VN').format(Math.round(n)) + ' ₫';
    const minPrice = (c) => Math.min(...c.variants.map(v => v.listPrice));

    function calcRolling(carSlug, variantId, region = 'hanoi', includePhys = true) {
        const car = CARS.find(c => c.slug === carSlug) || CARS[0];
        const variant = car.variants.find(v => v.id === variantId) || car.variants[0];
        let regionLabel = 'Hà Nội', taxRate = car.isPureElectric ? 0 : 0.12, plateFee = 20000000;
        if (region === 'hcm') { regionLabel = 'TP. Hồ Chí Minh'; taxRate = car.isPureElectric ? 0 : 0.10; plateFee = 20000000; }
        if (region === 'province') { regionLabel = 'Các tỉnh / thành phố khác'; taxRate = car.isPureElectric ? 0 : 0.10; plateFee = 1000000; }

        const regTax = Math.round(variant.listPrice * taxRate);
        const inspectFee = 340000;
        const roadFee = 1560000;
        const civilFee = car.seats >= 6 ? 873400 : 480700;
        const physFee = includePhys ? Math.round(variant.listPrice * 0.015) : 0;
        return {
            carName: car.name,
            variantName: variant.name,
            regionLabel,
            isPureElectric: car.isPureElectric,
            listPrice: variant.listPrice,
            taxRatePct: Math.round(taxRate * 100),
            regTax, plateFee, inspectFee, roadFee, civilFee, physFee,
            totalRolling: variant.listPrice + regTax + plateFee + inspectFee + roadFee + civilFee + physFee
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

    function saveLead(payload) {
        const leads = JSON.parse(localStorage.getItem('vw_hanoi_leads') || '[]');
        const id = Math.random().toString(36).substring(2, 10).toUpperCase();
        const item = { id, createdAt: new Date().toLocaleString('vi-VN'), ...payload };
        leads.unshift(item);
        localStorage.setItem('vw_hanoi_leads', JSON.stringify(leads));
        return item;
    }

    function buildMailto(item) {
        const subj = `[Volkswagen Hà Nội] ${item.requestType} - ${item.fullName} (${item.phone})`;
        const lines = [
            'YÊU CẦU TƯ VẤN TỪ WEBSITE VOLKSWAGEN HÀ NỘI',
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
        return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(lines)}`;
    }

    function carOptionsHtml(selectedName = '') {
        return CARS.map(c => `<option value="${c.name}" ${c.name === selectedName ? 'selected' : ''}>${c.name} (Từ ${Math.round(minPrice(c) / 1e6).toLocaleString('vi-VN')} tr)</option>`).join('');
    }

    function carCardHtml(car) {
        return `
        <article class="car-card" data-category="${car.categoryKey}">
            <a href="#xe/${car.slug}" class="car-card-media">
                <img src="${car.imageUrl}" alt="${car.name}" />
                <span class="car-badge">${car.badge}</span>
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
                    <span class="car-meta-pill">${car.variants.length} phiên bản</span>
                </div>
                <div class="car-promo">🎁 ${car.promotionHighlight}</div>
                <div class="car-card-actions">
                    <a href="#xe/${car.slug}" class="btn btn-outline btn-sm">Chi tiết xe</a>
                    <button type="button" class="btn btn-primary btn-sm" onclick="openLeadModal('Báo giá lăn bánh','${car.name}')">Nhận báo giá</button>
                </div>
            </div>
        </article>`;
    }

    function renderHome() {
        return `
        <section class="hero-section">
            <div class="hero-slide active" style="background-image:url('./wwwroot/images/vw-hero-viloran.jpg');">
                <div class="hero-overlay"></div>
                <div class="container"><div class="hero-content">
                    <span class="hero-pill">★ MPV Hạng Thương Gia Chuẩn Đức • 7 Chỗ</span>
                    <h1 class="hero-title">VOLKSWAGEN VILORAN — Đẳng Cấp Chuyên Cơ Mặt Đất</h1>
                    <p class="hero-desc">Hàng ghế thứ 2 thương gia tích hợp massage, đệm đỡ chân, sưởi &amp; làm mát, cửa trượt điện thông minh và động cơ 2.0L TSI Turbo êm ái chuẩn Đức.</p>
                    <div class="hero-price-strip">
                        <div><div style="font-size:0.78rem;color:#CBD5E1;">Giá niêm yết từ</div><div class="hero-price-val">2.088.000.000 ₫</div></div>
                        <div style="border-left:1px solid rgba(255,255,255,0.22);padding-left:16px;font-size:0.86rem;">Tặng <strong>bệ bước điện chính hãng</strong> &amp; hỗ trợ vay tới 85%</div>
                    </div>
                    <div class="hero-cta-group">
                        <button type="button" class="btn btn-danger btn-lg" onclick="openLeadModal('Báo giá lăn bánh','Volkswagen Viloran')">Nhận Báo Giá Lăn Bánh</button>
                        <a href="${CONTACT.phoneHref}" class="btn btn-outline-light btn-lg">☎ Gọi ${CONTACT.phoneDisplay}</a>
                        <a href="#xe/volkswagen-viloran" class="btn btn-outline-light">Xem chi tiết →</a>
                    </div>
                </div></div>
            </div>
            <div class="hero-slide" style="background-image:url('./wwwroot/images/vw-hero-teramont-x.jpg');">
                <div class="hero-overlay"></div>
                <div class="container"><div class="hero-content">
                    <span class="hero-pill">⚡ SUV Coupé 5 Chỗ Thể Thao • R-Line 4Motion</span>
                    <h1 class="hero-title">VOLKSWAGEN TERAMONT X — Bản Lĩnh Khác Biệt</h1>
                    <p class="hero-desc">Kiểu dáng Coupé Fastback mạnh mẽ, đèn IQ.Light LED Matrix hai tầng, dẫn động 4 bánh 4Motion và âm thanh 12 loa Harman Kardon.</p>
                    <div class="hero-price-strip">
                        <div><div style="font-size:0.78rem;color:#CBD5E1;">Giá niêm yết từ</div><div class="hero-price-val">1.998.000.000 ₫</div></div>
                        <div style="border-left:1px solid rgba(255,255,255,0.22);padding-left:16px;font-size:0.86rem;">Ưu đãi <strong>50% lệ phí trước bạ</strong> &amp; quà tặng phụ kiện R-Line</div>
                    </div>
                    <div class="hero-cta-group">
                        <button type="button" class="btn btn-danger btn-lg" onclick="openLeadModal('Đăng ký lái thử','Volkswagen Teramont X')">Đăng Ký Lái Thử Ngay</button>
                        <a href="${CONTACT.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo btn-lg">💬 Chat Zalo ${CONTACT.phoneDisplay}</a>
                    </div>
                </div></div>
            </div>
            <div class="hero-slide" style="background-image:url('./wwwroot/images/vw-golf.jpg');">
                <div class="hero-overlay"></div>
                <div class="container"><div class="hero-content">
                    <span class="hero-pill">🔥 Hatchback Huyền Thoại Đức • eTSI / GTI / R</span>
                    <h1 class="hero-title">VOLKSWAGEN GOLF — Biểu Tượng Tốc Độ Châu Âu</h1>
                    <p class="hero-desc">Từ 1.5 eTSI Mild-Hybrid tinh tế đến huyền thoại hiệu năng cao Golf GTI và Golf R Performance 4Motion 320 mã lực.</p>
                    <div class="hero-price-strip">
                        <div><div style="font-size:0.78rem;color:#CBD5E1;">Giá niêm yết từ</div><div class="hero-price-val">798.000.000 ₫</div></div>
                        <div style="border-left:1px solid rgba(255,255,255,0.22);padding-left:16px;font-size:0.86rem;">Đa dạng <strong>6 phiên bản</strong> từ Life, Style, R-Line đến GTI &amp; Golf R</div>
                    </div>
                    <div class="hero-cta-group">
                        <button type="button" class="btn btn-danger btn-lg" onclick="openLeadModal('Báo giá lăn bánh','Volkswagen Golf')">Nhận Ưu Đãi Tháng Này</button>
                        <a href="#du-toan" class="btn btn-outline-light btn-lg">Tính Giá Lăn Bánh</a>
                    </div>
                </div></div>
            </div>
            <div class="hero-controls">
                <button type="button" class="hero-dot active" data-slide="0"></button>
                <button type="button" class="hero-dot" data-slide="1"></button>
                <button type="button" class="hero-dot" data-slide="2"></button>
            </div>
        </section>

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
            <a href="${CONTACT.phoneHref}" class="quick-strip-item">
                <div class="quick-icon" style="background:rgba(220,38,38,0.12);color:#DC2626;">☎</div>
                <div><div class="quick-title">Hotline ${CONTACT.phoneDisplay}</div><div class="quick-sub">Tư vấn &amp; Zalo hỗ trợ 24/7</div></div>
            </a>
        </div></div></section>

        <section class="section"><div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Sản Phẩm Chính Hãng Đức</span>
                <h2 class="section-title">Các Dòng Xe Volkswagen Phân Phối Tại Việt Nam</h2>
                <p class="section-subtitle">Đầy đủ 7 dòng xe chính hãng: Viloran, Teramont X, Teramont, Teramont President, Touareg, Tiguan và Golf.</p>
            </div>
            <div class="filter-tabs">
                <button type="button" class="filter-tab active" data-filter="all">Tất cả (${CARS.length})</button>
                <button type="button" class="filter-tab" data-filter="mpv-hang-sang">MPV Hạng Sang</button>
                <button type="button" class="filter-tab" data-filter="suv-co-lon">SUV Cỡ Lớn 6-7 Chỗ</button>
                <button type="button" class="filter-tab" data-filter="suv-coupe-hang-sang">SUV Coupé &amp; Đầu Bảng</button>
                <button type="button" class="filter-tab" data-filter="suv-do-thi-hatchback">SUV Đô Thị &amp; Hatchback</button>
            </div>
            <div class="cars-grid">${CARS.map(carCardHtml).join('')}</div>
        </div></section>

        <section class="section section-dark"><div class="container"><div class="consult-grid">
            <div>
                <span class="section-eyebrow">Ưu Đãi Độc Quyền Volkswagen Hà Nội</span>
                <h2 class="section-title" style="text-align:left;">Nhận Báo Giá Tốt Nhất &amp; Hỗ Trợ Trả Góp Tới 85%</h2>
                <p class="section-subtitle" style="text-align:left;">Đội ngũ chuyên viên tư vấn Volkswagen Hà Nội sẵn sàng gửi bảng tính lăn bánh chi tiết từng khoản phí, hỗ trợ ngân hàng siêu tốc và lái thử tận nơi miễn phí.</p>
                <div class="benefits-grid">
                    <div class="benefit-box"><h4>💰 Cam Kết Giá Tốt Nhất</h4><p>Ưu đãi tiền mặt, hỗ trợ lệ phí trước bạ và gói phụ kiện chính hãng.</p></div>
                    <div class="benefit-box"><h4>🏦 Trả Góp Lãi Suất Ưu Đãi</h4><p>Liên kết ngân hàng lớn, duyệt hồ sơ nhanh trong 24h, vay tới 8 năm.</p></div>
                    <div class="benefit-box"><h4>🚘 Lái Thử Tận Nhà Miễn Phí</h4><p>Đặt lịch mang xe trải nghiệm trực tiếp tại nhà hoặc cơ quan khu vực Hà Nội.</p></div>
                    <div class="benefit-box"><h4>☎ Liên Hệ Nhanh 24/7</h4><p>Gọi/Zalo: <a href="${CONTACT.phoneHref}" style="color:#FDE047;font-weight:700;">${CONTACT.phoneDisplay}</a><br/>Email: <a href="${CONTACT.emailHref}" style="color:#38BDF8;word-break:break-all;">${CONTACT.email}</a></p></div>
                </div>
            </div>
            <div class="consult-card">
                <h3 style="margin:0 0 6px;color:#071A34;font-size:1.25rem;">Đăng Ký Nhận Báo Giá Lăn Bánh</h3>
                <p style="margin:0 0 18px;font-size:0.86rem;color:#475569;">Điền thông tin hoặc gọi trực tiếp <a href="${CONTACT.phoneHref}" style="color:#DC2626;font-weight:800;">${CONTACT.phoneDisplay}</a></p>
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
                        <a href="${CONTACT.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo btn-sm">💬 Zalo ${CONTACT.phoneDisplay}</a>
                        <a href="${CONTACT.emailHref}" class="btn btn-outline btn-sm">✉ ${CONTACT.email}</a>
                    </div>
                    <div class="form-feedback"></div>
                </form>
            </div>
        </div></div></section>

        <section class="section section-white"><div class="container"><div class="consult-grid">
            <div style="border-radius:20px;overflow:hidden;box-shadow:0 16px 36px rgba(7,26,52,0.12);"><img src="./wwwroot/images/showroom-3s.jpg" alt="Showroom Volkswagen Hà Nội 4S" /></div>
            <div>
                <span class="section-eyebrow">Showroom Chuẩn 4S Toàn Cầu</span>
                <h2 class="section-title" style="text-align:left;">Không Gian Trưng Bày Hiện Đại &amp; Dịch Vụ Chuẩn Đức</h2>
                <p style="color:#475569;">Showroom <strong>Volkswagen Hà Nội</strong> đầu tư đồng bộ theo tiêu chuẩn 4S toàn cầu của Tập đoàn Volkswagen AG: trưng bày xe hiện đại, phòng chờ thương gia và xưởng dịch vụ phụ tùng chính hãng.</p>
                <ul style="padding-left:18px;color:#334155;display:flex;flex-direction:column;gap:8px;margin-bottom:24px;">
                    <li><strong>Địa chỉ Showroom:</strong> ${CONTACT.showroomAddress}</li>
                    <li><strong>Giờ mở cửa:</strong> ${CONTACT.workingHours}</li>
                    <li><strong>Hotline &amp; Zalo:</strong> <a href="${CONTACT.phoneHref}" style="color:#DC2626;font-weight:800;">${CONTACT.phoneDisplay}</a></li>
                    <li><strong>Email chính thức:</strong> <a href="${CONTACT.emailHref}" style="color:#0057B8;font-weight:700;">${CONTACT.email}</a></li>
                </ul>
                <div style="display:flex;gap:12px;flex-wrap:wrap;">
                    <a href="#lai-thu" class="btn btn-primary">Đặt Lịch Ghé Showroom</a>
                    <a href="#lien-he" class="btn btn-outline">Thông Tin Liên Hệ</a>
                </div>
            </div>
        </div></div></section>

        <section class="section"><div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Tin Tức &amp; Khuyến Mãi</span>
                <h2 class="section-title">Cập Nhật Mới Nhất Từ Volkswagen Hà Nội</h2>
            </div>
            <div class="news-grid">
                ${NEWS.map(n => `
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
        </div></section>`;
    }

    function renderCarDetail(slug) {
        const car = CARS.find(c => c.slug === slug) || CARS[0];
        const first = car.variants[0];
        const initRoll = calcRolling(car.slug, first.id, 'hanoi', true);
        const related = CARS.filter(c => c.slug !== car.slug).slice(0, 3);
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <a href="#san-pham">Các dòng xe</a> / <span>${car.name}</span></div>
            <h1>${car.name}</h1><p>${car.tagline}</p>
        </div></section>
        <section class="section"><div class="container">
            <div class="detail-hero-grid">
                <div>
                    <div class="detail-image-box"><img src="${car.imageUrl}" alt="${car.name}" style="width:100%;" /></div>
                    <div class="detail-summary-card" style="margin-top:24px;">
                        <h3 style="margin-top:0;color:#071A34;">Điểm Nổi Bật Trên ${car.name}</h3>
                        <p style="color:#475569;">${car.summary}</p>
                        <ul style="padding-left:20px;color:#1E293B;display:flex;flex-direction:column;gap:10px;">
                            ${car.highlights.map(h => `<li><strong>${h}</strong></li>`).join('')}
                        </ul>
                    </div>
                </div>
                <div class="detail-summary-card">
                    <span class="car-badge" style="position:static;display:inline-block;margin-bottom:10px;">${car.badge}</span>
                    <h2 style="margin:0 0 6px;color:#071A34;font-size:1.55rem;">${car.name}</h2>
                    <div style="font-size:0.88rem;color:#475569;margin-bottom:14px;">${car.segment} • ${car.fuelType} • ${car.seats} chỗ</div>
                    <div style="background:#FEF2F2;border:1px solid #FECACA;border-radius:12px;padding:14px 16px;margin-bottom:16px;">
                        <div style="font-size:0.8rem;color:#7F1D1D;">Giá niêm yết phiên bản đang chọn:</div>
                        <div id="dtListPrice" style="font-size:1.65rem;font-weight:800;color:#DC2626;">${fmt(first.listPrice)}</div>
                        <div style="font-size:0.84rem;color:#0F172A;margin-top:4px;">Dự tính lăn bánh Hà Nội: <strong id="dtRollPrice">${fmt(initRoll.totalRolling)}</strong></div>
                    </div>
                    <div class="car-promo">🎁 ${car.promotionHighlight}</div>
                    <div style="font-size:0.84rem;font-weight:700;color:#071A34;">Màu sắc ngoại thất (<span id="dtColorName">${car.colors[0].name}</span>):</div>
                    <div class="color-swatches">
                        ${car.colors.map((col, i) => `<button type="button" class="color-swatch ${i === 0 ? 'active' : ''}" style="background:${col.hex};" title="${col.name}" data-color="${col.name}"></button>`).join('')}
                    </div>
                    <div style="font-size:0.84rem;font-weight:700;color:#071A34;">Chọn phiên bản (${car.variants.length}):</div>
                    <div class="variant-list">
                        ${car.variants.map((v, i) => `
                        <div class="variant-option ${i === 0 ? 'active' : ''}" data-car="${car.slug}" data-vid="${v.id}" data-vprice="${v.listPrice}">
                            <div><div style="font-weight:700;color:#071A34;">${v.name}</div><div style="font-size:0.78rem;color:#475569;">${v.engine} • ${v.power} • ${v.transmission}</div></div>
                            <div style="font-weight:800;color:#DC2626;white-space:nowrap;">${fmt(v.listPrice)}</div>
                        </div>`).join('')}
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">
                        <button type="button" class="btn btn-danger" onclick="openLeadModal('Báo giá lăn bánh','${car.name}')">Nhận Báo Giá</button>
                        <button type="button" class="btn btn-primary" onclick="openLeadModal('Đăng ký lái thử','${car.name}')">Đăng Ký Lái Thử</button>
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">
                        <a href="${CONTACT.phoneHref}" class="btn btn-outline btn-sm">☎ Gọi ${CONTACT.phoneDisplay}</a>
                        <a href="${CONTACT.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo btn-sm">💬 Zalo ${CONTACT.phoneDisplay}</a>
                    </div>
                    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:12px;border-top:1px solid #E2E8F0;font-size:0.84rem;">
                        <a href="#du-toan" style="color:#0057B8;font-weight:700;">🧮 Tính trả góp &amp; lăn bánh chi tiết →</a>
                        <a href="${CONTACT.emailHref}" style="color:#475569;">✉ ${CONTACT.email}</a>
                    </div>
                </div>
            </div>
            <div style="margin-top:46px;">
                <div class="section-header" style="margin-bottom:26px;"><span class="section-eyebrow">Thông Số Kỹ Thuật</span><h2 class="section-title">Chi Tiết Trang Bị ${car.name}</h2></div>
                <div class="spec-cards-grid">
                    ${car.specs.map(g => `<div class="spec-card"><h3>${g.group}</h3>${g.items.map(([k, v]) => `<div class="spec-row"><span class="spec-label">${k}</span><span class="spec-value">${v}</span></div>`).join('')}</div>`).join('')}
                </div>
            </div>
            <div style="margin-top:54px;">
                <div class="section-header" style="margin-bottom:26px;"><span class="section-eyebrow">Khám Phá Thêm</span><h2 class="section-title">Các Dòng Xe Volkswagen Khác</h2></div>
                <div class="cars-grid">${related.map(carCardHtml).join('')}</div>
            </div>
        </div></section>`;
    }

    function renderPriceList() {
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Bảng giá xe Volkswagen</span></div>
            <h1>Bảng Giá Xe Volkswagen Chính Hãng &amp; Dự Tính Lăn Bánh Hà Nội</h1>
            <p>Cập nhật giá niêm yết chính thức các dòng xe Viloran, Teramont X, Teramont, Teramont President, Touareg, Tiguan và Golf. Gọi ngay <strong>${CONTACT.phoneDisplay}</strong> để nhận giá tốt nhất!</p>
        </div></section>
        <section class="section"><div class="container">
            ${CARS.map(car => `
            <div style="margin-bottom:36px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:14px;">
                    <div>
                        <h2 style="margin:0;color:#071A34;font-size:1.45rem;">${car.name} <span style="font-size:0.9rem;color:#0057B8;">(${car.segment})</span></h2>
                        <div style="font-size:0.86rem;color:#065F46;margin-top:4px;">🎁 ${car.promotionHighlight}</div>
                    </div>
                    <div style="display:flex;gap:8px;">
                        <a href="#xe/${car.slug}" class="btn btn-outline btn-sm">Xem chi tiết</a>
                        <button type="button" class="btn btn-danger btn-sm" onclick="openLeadModal('Báo giá lăn bánh','${car.name}')">Nhận ưu đãi</button>
                    </div>
                </div>
                <div class="table-wrap"><table class="price-table">
                    <thead><tr><th>Phiên bản</th><th>Động cơ &amp; Hộp số</th><th>Giá niêm yết</th><th>Lăn bánh Hà Nội</th><th>Ưu đãi</th></tr></thead>
                    <tbody>
                        ${car.variants.map(v => {
                            const r = calcRolling(car.slug, v.id, 'hanoi', false);
                            return `<tr>
                                <td><strong>${v.name}</strong></td>
                                <td>${v.engine} • ${v.power} • ${v.transmission}</td>
                                <td class="text-price">${fmt(v.listPrice)}</td>
                                <td class="text-rolling">${fmt(r.totalRolling)}</td>
                                <td style="font-size:0.84rem;color:#475569;">${v.promoNote}</td>
                            </tr>`;
                        }).join('')}
                    </tbody>
                </table></div>
            </div>`).join('')}
        </div></section>`;
    }

    function renderEstimator() {
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Dự toán chi phí</span></div>
            <h1>Công Cụ Tính Giá Lăn Bánh &amp; Dự Toán Trả Góp Xe Volkswagen</h1>
            <p>Tự động tính chính xác lệ phí trước bạ, phí biển số theo khu vực và lịch trả góp ngân hàng theo dư nợ giảm dần.</p>
        </div></section>
        <section class="section"><div class="container"><div class="calc-grid">
            <div class="calc-card">
                <span class="section-eyebrow">Công Cụ 1</span>
                <h2 style="margin:0 0 18px;color:#071A34;">Tính Giá Lăn Bánh Chi Tiết</h2>
                <div class="form-group"><label class="form-label">Chọn dòng xe Volkswagen</label><select id="rcCar" class="form-control">${CARS.map(c => `<option value="${c.slug}">${c.name}</option>`).join('')}</select></div>
                <div class="form-group"><label class="form-label">Chọn phiên bản</label><select id="rcVar" class="form-control"></select></div>
                <div class="form-group"><label class="form-label">Khu vực đăng ký</label><select id="rcReg" class="form-control"><option value="hanoi">Hà Nội (Trước bạ 12% • Biển 20tr)</option><option value="hcm">TP. Hồ Chí Minh (Trước bạ 10% • Biển 20tr)</option><option value="province">Tỉnh thành khác (Trước bạ 10% • Biển 1tr)</option></select></div>
                <div class="form-group" style="flex-direction:row;align-items:center;gap:10px;"><input type="checkbox" id="rcPhys" checked style="width:18px;height:18px;" /><label for="rcPhys" style="font-size:0.88rem;">Bao gồm bảo hiểm vật chất thân vỏ (1.5%)</label></div>
                <div class="calc-result-box" id="rcOut"></div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
                    <button type="button" class="btn btn-danger" style="flex:1;" onclick="openLeadModal('Báo giá lăn bánh')">Nhận Giá Ưu Đãi Thực Tế</button>
                    <a id="rcMailBtn" href="${CONTACT.emailHref}" class="btn btn-outline">✉ Gửi qua Email</a>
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
                    <a href="${CONTACT.phoneHref}" class="btn btn-primary" style="flex:1;">☎ Tư Vấn Vay: ${CONTACT.phoneDisplay}</a>
                    <a href="${CONTACT.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo">💬 Chat Zalo</a>
                </div>
            </div>
        </div></div></section>`;
    }

    function renderTestDrive() {
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Đăng ký lái thử</span></div>
            <h1>Đăng Ký Lái Thử Xe Volkswagen Tại Showroom Hoặc Tận Nhà</h1>
            <p>Trải nghiệm cảm giác lái thực tế hoàn toàn miễn phí tại Hà Nội. Hotline hỗ trợ: <strong>${CONTACT.phoneDisplay}</strong>.</p>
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
                        <div class="form-group"><label class="form-label">Hình thức</label><select name="Province" class="form-control"><option>Tại Showroom Volkswagen Hà Nội</option><option>Mang xe lái thử tận nhà</option></select></div>
                        <div class="form-group full"><label class="form-label">Ghi chú địa chỉ / khung giờ</label><textarea name="Note" rows="3" class="form-control"></textarea></div>
                    </div>
                    <button type="submit" class="btn btn-danger btn-lg" style="width:100%;">Xác Nhận Đăng Ký Lái Thử</button>
                    <div class="form-feedback"></div>
                </form>
            </div>
            <div class="detail-summary-card" style="background:#071A34;color:#FFFFFF;">
                <h3 style="margin-top:0;color:#FFFFFF;">Đặt Lịch Nhanh Qua Hotline / Zalo / Email</h3>
                <p style="color:#CBD5E1;">Hỗ trợ mang xe lái thử tận nhà hoặc đón khách tại showroom Volkswagen Hà Nội:</p>
                <div style="display:flex;flex-direction:column;gap:10px;margin-top:16px;">
                    <a href="${CONTACT.phoneHref}" class="btn btn-danger">☎ Gọi ngay: ${CONTACT.phoneDisplay}</a>
                    <a href="${CONTACT.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo">💬 Nhắn Zalo: ${CONTACT.phoneDisplay}</a>
                    <a href="${CONTACT.emailHref}" class="btn btn-outline-light">✉ Email: ${CONTACT.email}</a>
                </div>
            </div>
        </div></div></section>`;
    }

    function renderContact() {
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Liên hệ</span></div>
            <h1>Liên Hệ Showroom Volkswagen Hà Nội</h1>
            <p>Mọi phương thức liên hệ đều kết nối trực tiếp qua số điện thoại <strong>${CONTACT.phoneDisplay}</strong> và email <strong>${CONTACT.email}</strong>.</p>
        </div></section>
        <section class="section"><div class="container">
            <div class="cars-grid" style="margin-bottom:36px;">
                <div class="spec-card" style="text-align:center;">
                    <div style="font-size:2rem;margin-bottom:8px;">☎</div>
                    <h3 style="border:none;padding:0;margin-bottom:6px;">Hotline Kinh Doanh 24/7</h3>
                    <p style="color:#475569;font-size:0.88rem;margin:0 0 14px;">Gọi trực tiếp nhận báo giá lăn bánh tốt nhất</p>
                    <a href="${CONTACT.phoneHref}" class="btn btn-danger" style="width:100%;">${CONTACT.phoneDisplay}</a>
                </div>
                <div class="spec-card" style="text-align:center;">
                    <div style="font-size:2rem;margin-bottom:8px;">💬</div>
                    <h3 style="border:none;padding:0;margin-bottom:6px;">Tư Vấn Qua Zalo / SMS</h3>
                    <p style="color:#475569;font-size:0.88rem;margin:0 0 14px;">Nhận ảnh xe thực tế, bảng giá &amp; trả góp qua Zalo</p>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                        <a href="${CONTACT.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo">Chat Zalo</a>
                        <a href="${CONTACT.smsHref}" class="btn btn-outline">Nhắn SMS</a>
                    </div>
                </div>
                <div class="spec-card" style="text-align:center;">
                    <div style="font-size:2rem;margin-bottom:8px;">✉</div>
                    <h3 style="border:none;padding:0;margin-bottom:6px;">Gửi Email Trực Tiếp</h3>
                    <p style="color:#475569;font-size:0.88rem;margin:0 0 14px;word-break:break-all;">${CONTACT.email}</p>
                    <a href="${CONTACT.emailHref}" class="btn btn-primary" style="width:100%;">Soạn Email Ngay</a>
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
                    <h3 style="margin-top:0;color:#071A34;">Thông Tin Showroom Volkswagen Hà Nội</h3>
                    <div class="spec-row"><span class="spec-label">Showroom</span><span class="spec-value">${CONTACT.showroomAddress}</span></div>
                    <div class="spec-row"><span class="spec-label">Xưởng 4S</span><span class="spec-value">${CONTACT.serviceAddress}</span></div>
                    <div class="spec-row"><span class="spec-label">Giờ làm việc</span><span class="spec-value">${CONTACT.workingHours}</span></div>
                    <div class="spec-row"><span class="spec-label">Hotline / Zalo</span><span class="spec-value"><a href="${CONTACT.phoneHref}" style="color:#DC2626;">${CONTACT.phoneDisplay}</a></span></div>
                    <div class="spec-row"><span class="spec-label">Email</span><span class="spec-value"><a href="${CONTACT.emailHref}" style="color:#0057B8;">${CONTACT.email}</a></span></div>
                    <div style="margin-top:16px;border-radius:14px;overflow:hidden;"><img src="./wwwroot/images/showroom-3s.jpg" alt="Showroom" /></div>
                </div>
            </div>
        </div></section>`;
    }

    function renderAbout() {
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Giới thiệu</span></div>
            <h1>Giới Thiệu Đại Lý Volkswagen Hà Nội</h1>
            <p>Hệ thống trưng bày, phân phối và dịch vụ hậu mãi ô tô Volkswagen chính hãng chuẩn 4S toàn cầu tại Hà Nội.</p>
        </div></section>
        <section class="section section-white"><div class="container"><div class="consult-grid">
            <div>
                <span class="section-eyebrow">Về Thương Hiệu Volkswagen CHLB Đức</span>
                <h2 class="section-title" style="text-align:left;">Tập Đoàn Ô Tô Hàng Đầu Châu Âu &amp; Toàn Cầu</h2>
                <p style="color:#475569;">Volkswagen AG sở hữu những công nghệ vận hành hàng đầu thế giới như khung gầm MQB, MLB Evo, hộp số ly hợp kép DSG và dẫn động 4 bánh 4Motion. Tại Việt Nam, 7 dòng xe Viloran, Teramont X, Teramont, Teramont President, Touareg, Tiguan và Golf mang đến đẳng cấp an toàn và tiện nghi chuẩn Đức.</p>
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px;">
                    <a href="${CONTACT.phoneHref}" class="btn btn-danger">☎ Hotline ${CONTACT.phoneDisplay}</a>
                    <a href="${CONTACT.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo">💬 Chat Zalo</a>
                    <a href="${CONTACT.emailHref}" class="btn btn-outline">✉ ${CONTACT.email}</a>
                </div>
            </div>
            <div style="border-radius:20px;overflow:hidden;"><img src="./wwwroot/images/showroom-3s.jpg" alt="Showroom" /></div>
        </div></div></section>`;
    }

    function renderNews(slug) {
        if (slug) {
            const art = NEWS.find(n => n.slug === slug) || NEWS[0];
            return `
            <section class="page-banner"><div class="container">
                <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <a href="#tin-tuc">Tin tức</a> / <span>${art.category}</span></div>
                <h1>${art.title}</h1><p>${art.category} • ${art.date}</p>
            </div></section>
            <section class="section"><div class="container"><div class="detail-summary-card" style="max-width:860px;margin:0 auto;">
                <div style="border-radius:14px;overflow:hidden;margin-bottom:20px;"><img src="${art.imageUrl}" alt="${art.title}" style="width:100%;" /></div>
                ${art.body.map(p => `<p style="color:#334155;font-size:1rem;">${p}</p>`).join('')}
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px;padding-top:16px;border-top:1px solid #E2E8F0;">
                    <a href="${CONTACT.phoneHref}" class="btn btn-danger btn-sm">☎ Gọi ${CONTACT.phoneDisplay}</a>
                    <a href="${CONTACT.zaloUrl}" target="_blank" rel="noopener" class="btn btn-zalo btn-sm">💬 Zalo ${CONTACT.phoneDisplay}</a>
                    <a href="${CONTACT.emailHref}" class="btn btn-outline btn-sm">✉ ${CONTACT.email}</a>
                </div>
            </div></div></section>`;
        }
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Tin tức &amp; Khuyến mãi</span></div>
            <h1>Tin Tức &amp; Ưu Đãi Volkswagen Hà Nội</h1>
        </div></section>
        <section class="section"><div class="container"><div class="news-grid">
            ${NEWS.map(n => `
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
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Các dòng xe</span></div>
            <h1>Các Dòng Xe Volkswagen Phân Phối Chính Hãng</h1>
            <p>Khám phá 7 dòng xe Volkswagen nhập khẩu chuẩn Đức sẵn xe giao ngay.</p>
        </div></section>
        <section class="section"><div class="container">
            <div class="filter-tabs">
                <button type="button" class="filter-tab active" data-filter="all">Tất cả (${CARS.length})</button>
                <button type="button" class="filter-tab" data-filter="mpv-hang-sang">MPV Hạng Sang</button>
                <button type="button" class="filter-tab" data-filter="suv-co-lon">SUV Cỡ Lớn 6-7 Chỗ</button>
                <button type="button" class="filter-tab" data-filter="suv-coupe-hang-sang">SUV Coupé &amp; Đầu Bảng</button>
                <button type="button" class="filter-tab" data-filter="suv-do-thi-hatchback">SUV Đô Thị &amp; Hatchback</button>
            </div>
            <div class="cars-grid">${CARS.map(carCardHtml).join('')}</div>
        </div></section>`;
    }

    function renderLeads() {
        const leads = JSON.parse(localStorage.getItem('vw_hanoi_leads') || '[]');
        return `
        <section class="page-banner"><div class="container">
            <div class="breadcrumb"><a href="#trang-chu">Trang chủ</a> / <span>Yêu cầu đã gửi</span></div>
            <h1>Danh Sách Yêu Cầu Báo Giá &amp; Lái Thử Đã Lưu</h1>
        </div></section>
        <section class="section"><div class="container">
            ${leads.length === 0 ? `<div class="detail-summary-card" style="text-align:center;"><h3>Chưa có yêu cầu nào</h3><button class="btn btn-danger" onclick="openLeadModal('Báo giá lăn bánh')">Tạo yêu cầu báo giá</button></div>` : `
            <div class="table-wrap"><table class="price-table">
                <thead><tr><th>Mã</th><th>Thời gian</th><th>Loại</th><th>Khách hàng</th><th>SĐT / Email</th><th>Dòng xe</th><th>Ghi chú</th></tr></thead>
                <tbody>${leads.map(l => `<tr><td><strong>#${l.id}</strong></td><td>${l.createdAt}</td><td>${l.requestType}</td><td><strong>${l.fullName}</strong></td><td>${l.phone}<br/><small>${l.email || ''}</small></td><td>${l.carModel || ''}</td><td>${l.note || '—'}</td></tr>`).join('')}</tbody>
            </table></div>`}
        </div></section>`;
    }

    let sliderInterval = null;
    function bindPageEvents() {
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
                const car = CARS.find(c => c.slug === rcCar.value) || CARS[0];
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
                const subj = `[Volkswagen Hà Nội] Báo giá lăn bánh ${d.carName} - ${d.variantName}`;
                const body = `Chào Volkswagen Hà Nội,\nTôi muốn nhận báo giá ưu đãi cho ${d.carName} (${d.variantName}) tại ${d.regionLabel}.\nGiá niêm yết: ${fmt(d.listPrice)}\nDự tính lăn bánh: ${fmt(d.totalRolling)}`;
                rcMail.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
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
                const saved = saveLead(payload);
                const mailto = buildMailto(saved);

                let autoEmailed = false;
                if (window.location.protocol.startsWith('http')) {
                    try {
                        const res = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                            body: JSON.stringify({
                                _subject: `[Volkswagen Hà Nội] ${saved.requestType} - ${saved.fullName} (${saved.phone})`,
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
                        ? `Thông tin đã được gửi tự động tới <strong>${CONTACT.email}</strong>. Chuyên viên Volkswagen Hà Nội sẽ liên hệ lại qua <strong>${CONTACT.phoneDisplay}</strong> trong ít phút!`
                        : `Cảm ơn ${saved.fullName}. Bạn có thể liên hệ ngay hoặc bấm gửi thông tin này trực tiếp tới email ${CONTACT.email}:`;
                    fb.innerHTML = `
                        <div><strong>Gửi thành công (#${saved.id})!</strong> ${statusText}</div>
                        <div class="feedback-actions">
                            <a class="btn btn-danger btn-sm" href="${CONTACT.phoneHref}">☎ Gọi ${CONTACT.phoneDisplay}</a>
                            <a class="btn btn-zalo btn-sm" href="${CONTACT.zaloUrl}" target="_blank" rel="noopener">💬 Zalo ${CONTACT.phoneDisplay}</a>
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

    function route() {
        const hash = (window.location.hash || '#trang-chu').replace(/^#/, '');
        const app = document.getElementById('appRoot');
        if (!app) return;

        if (hash.startsWith('xe/')) app.innerHTML = renderCarDetail(hash.slice(3));
        else if (hash === 'san-pham') app.innerHTML = renderProducts();
        else if (hash === 'bang-gia') app.innerHTML = renderPriceList();
        else if (hash === 'du-toan') app.innerHTML = renderEstimator();
        else if (hash === 'lai-thu') app.innerHTML = renderTestDrive();
        else if (hash === 'lien-he') app.innerHTML = renderContact();
        else if (hash === 'gioi-thieu') app.innerHTML = renderAbout();
        else if (hash.startsWith('tin-tuc/')) app.innerHTML = renderNews(hash.slice(8));
        else if (hash === 'tin-tuc') app.innerHTML = renderNews('');
        else if (hash === 'yeu-cau') app.innerHTML = renderLeads();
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

    window.openLeadModal = (type = 'Báo giá lăn bánh', car = '') => {
        const modal = document.getElementById('quoteModal');
        if (!modal) return;
        document.getElementById('quoteModalTitle').textContent = type === 'Đăng ký lái thử' ? 'Đăng Ký Lái Thử Xe Volkswagen Miễn Phí' : 'Nhận Báo Giá Lăn Bánh & Ưu Đãi Tốt Nhất';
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

    window.addEventListener('DOMContentLoaded', () => {
        const dd = document.getElementById('navCarsDropdown');
        if (dd) {
            dd.innerHTML = CARS.map(c => `
                <a href="#xe/${c.slug}" class="dropdown-car-link">
                    <div><div class="dropdown-car-title">${c.name}</div><div class="dropdown-car-sub">${c.segment}</div></div>
                    <div class="dropdown-car-price">Từ ${Math.round(minPrice(c) / 1e6).toLocaleString('vi-VN')} tr</div>
                </a>`).join('');
        }
        const mSel = document.getElementById('modalCarModel');
        if (mSel) mSel.innerHTML = carOptionsHtml();
        const fCars = document.getElementById('footerCarsList');
        if (fCars) fCars.innerHTML = CARS.map(c => `<li><a href="#xe/${c.slug}">${c.name} (${c.segment})</a></li>`).join('');

        const menuBtn = document.getElementById('mobileMenuBtn');
        const nav = document.getElementById('mainNav');
        if (menuBtn && nav) menuBtn.addEventListener('click', () => nav.classList.toggle('open'));

        const modal = document.getElementById('quoteModal');
        if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) window.closeLeadModal(); });

        route();
        window.addEventListener('hashchange', route);
    });
})();

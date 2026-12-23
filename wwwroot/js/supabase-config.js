// =========================================================================
// CẤU HÌNH KẾT NỐI SUPABASE (BẢO MẬT TÀI KHOẢN QUẢN TRỊ)
// Chỉ tài khoản trong allowedAdminEmails đã được tạo trong Supabase Auth
// mới có quyền đăng nhập vào trang quan-tri.html.
// =========================================================================
window.VW_SUPABASE_CONFIG = {
    url: 'https://nallpxsnseuopisurvxe.supabase.co',
    anonKey: 'sb_publishable_6-1cBIIEyo1N3fkQfsSIsg_3pFM5BkJ',
    allowedAdminEmails: [
        'maiphamthanh240999@gmail.com'
    ]
};

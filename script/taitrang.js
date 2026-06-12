// ==========================================
// ÐO?N X? LÝ ÐI?U KHI?N MEGA MENU ÐA C?P
// 1. Hàm b?t / t?t toàn b? b?ng Menu l?n khi click nút DANH M?C S?N PH?M
function toggleMegaMenu(event) {
    event.stopPropagation(); // Ngan s? ki?n n?i b?t
    let megaMenu = document.getElementById("megaMenuContainer");
    if (megaMenu) {
        megaMenu.classList.toggle("show");
    }
}

// 2. X? lý di chu?t (Hover) qua các m?c Sidebar trái d? chuy?n ti?p b?ng n?i dung gi?a
document.querySelectorAll('.sidebar-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        // Xóa nhóm active hi?n t?i ? sidebar
        document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
        // Kích ho?t màu cam d? cho m?c dang hover
        this.classList.add('active');

        // L?y panel dích tuong ?ng ? gi?a
        let targetPanelId = this.getAttribute('data-target');
        if (targetPanelId) {
            // ?n toàn b? các panel gi?a
            document.querySelectorAll('.sub-category-panel').forEach(panel => panel.classList.remove('active'));
            // Hi?n th? chính xác panel con c?a danh m?c dó
            let activePanel = document.getElementById(targetPanelId);
            if (activePanel) {
                activePanel.classList.add('active');
            }
        }
    });
});

// 3. T? d?ng t?t ?n menu di n?u ngu?i dùng click ra vùng tr?ng bên ngoài
window.addEventListener("click", function() {
    let megaMenu = document.getElementById("megaMenuContainer");
    if (megaMenu && megaMenu.classList.contains("show")) {
        megaMenu.classList.remove("show");
    }
});

// ==========================================
// CÁC HÀM GI? L?P KHÁC (GI? L?I Ð? CODE KHÔNG B? L?I)
// ==========================================
function gotoAccount() { window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); }
function goShop() { document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' }); }
function showCartModal() { document.getElementById('cartModal').style.display = 'flex'; }
function closeCartModal() { document.getElementById('cartModal').style.display = 'none'; }
function togglePaymentDetails() {
    document.querySelectorAll('.sub-payment-options').forEach(el => el.style.display = 'none');
    let selected = document.querySelector('input[name="paymentMethod"]:checked').value;
    if (selected === "Chuy?n kho?n Ngân hàng") document.getElementById('bank-select-wrapper').style.display = 'block';
    if (selected === "Mua hàng tr? góp") document.getElementById('installment-wrapper').style.display = 'block';
    if (selected === "Ví di?n t? MoMo") document.getElementById('momo-wrapper').style.display = 'block';
    if (selected === "Ví di?n t? ZaloPay") document.getElementById('zalopay-wrapper').style.display = 'block';
}
function fakeTransferSuccess() { document.getElementById('transfer-status').innerHTML = "? Ðã nh?n chuy?n kho?n thành công!"; document.getElementById('transfer-status').style.color = "#16a34a"; }
<%@ Page Language="C#" AutoEventWireup="true" CodeFile="Default.aspx.cs" Inherits="_Default" %>

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <title>Giao diện bán sách</title>
</head>
<body>
    <form id="form1" runat="server">
        <div style="display:flex; font-family:Arial">
            <!-- Danh mục sách -->
            <div style="width:20%; padding:10px; border:1px solid black;">
                <h4>DANH MỤC SÁCH</h4>
                <asp:LinkButton ID="lnkGiaoTrinh" runat="server">Sách Giáo trình</asp:LinkButton><br />
                <asp:LinkButton ID="lnkGiaoKhoa" runat="server">Sách Giáo khoa</asp:LinkButton><br />
                <asp:LinkButton ID="lnkTruyen" runat="server">Truyện, Tiểu thuyết</asp:LinkButton><br />
                <asp:LinkButton ID="lnkThieuNhi" runat="server">Sách thiếu nhi</asp:LinkButton><br />
                <asp:LinkButton ID="lnkVanHoc" runat="server">Văn học nghệ thuật</asp:LinkButton><br />
            </div>

            <!-- Chi tiết sách -->
            <div style="width:50%; padding:10px; border:1px solid black;">
                <h4>CHI TIẾT SÁCH</h4>
                <img src="aspnet_book.jpg" style="width:100px;height:auto;" alt="Book" /><br />
                <strong>ASP 3.0, ASP.NET: Giáo trình tin học</strong><br />
                Tác giả: Nguyễn Phương Lan<br />
                Đơn giá: 68000<br />
                Số lượng: <asp:TextBox ID="txtSoLuong" runat="server" Text="1" Width="40px" /><br /><br />
                <asp:Button ID="btnMua" runat="server" Text="Mua" OnClick="btnMua_Click" />
                <asp:Button ID="btnGioHang" runat="server" Text="Xem giỏ hàng" />
            </div>

            <!-- Đăng nhập -->
            <div style="width:30%; padding:10px; border:1px solid black;">
                <h4>Thông tin đăng nhập</h4>
                Tên đăng nhập:<br />
                <asp:TextBox ID="txtTenDangNhap" runat="server" /><br />
                Mật khẩu:<br />
                <asp:TextBox ID="txtMatKhau" runat="server" TextMode="Password" /><br />
                <asp:CheckBox ID="chkGhiNho" runat="server" Text="Ghi nhớ mật khẩu" /><br /><br />
                <asp:Button ID="btnDangNhap" runat="server" Text="Đăng nhập" OnClick="btnDangNhap_Click" />
            </div>
        </div>
    </form>
</body>
</html>

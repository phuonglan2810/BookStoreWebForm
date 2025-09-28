using System;
using System.Web.UI;

public partial class _Default : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {

    }

    protected void btnMua_Click(object sender, EventArgs e)
    {
        string soLuong = txtSoLuong.Text;
        Response.Write("<script>alert('Đã thêm " + soLuong + " sách vào giỏ hàng');</script>");
    }

    protected void btnDangNhap_Click(object sender, EventArgs e)
    {
        string tenDN = txtTenDangNhap.Text;
        string matKhau = txtMatKhau.Text;

        if (tenDN == "admin" && matKhau == "123")
        {
            Response.Write("<script>alert('Đăng nhập thành công!');</script>");
        }
        else
        {
            Response.Write("<script>alert('Sai tên đăng nhập hoặc mật khẩu');</script>");
        }
    }
}

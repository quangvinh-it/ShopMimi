export default function Footer() {
    const year = new Date().getFullYear();
    return (
      <footer className="footer">
        <div className="container">
          <p>© {year} ShopQuangVinh · Bài tập môn Công nghệ lập trình hiện đại</p>
          <p>Hotline: 1900 4847 · Email: hotro@shopquangvinh.vn</p>
        </div>
      </footer>
    );
  }
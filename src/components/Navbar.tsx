import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav
      style={{
        background: '#0f172a',
        color: 'white',
        padding: '12px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <h2 style={{ margin: 0 }}>📝 Blog Manager</h2>
      <div style={{ display: 'flex', gap: '12px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
          Trang chủ
        </Link>
        <Link to="/create" style={{ color: 'white', textDecoration: 'none' }}>
          Viết bài
        </Link>
      </div>
    </nav>
  );
}

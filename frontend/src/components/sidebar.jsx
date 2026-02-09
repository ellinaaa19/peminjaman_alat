import { Link } from "react-router-dom";

function Sidebar(){
  return (
    <div style={{width:200,background:"#eee",height:"100vh",padding:20}}>
      <h3>Menu</h3>
      <Link to="/dashboard">Dashboard</Link><br/>
      <Link to="/alat">Alat</Link><br/>
      <Link to="/peminjaman">Peminjaman</Link><br/>
      <Link to="/pengembalian">Pengembalian</Link>
      <li><Link to="/peminjam">Pinjam Alat</Link></li>
      <button onClick={()=>location.href="/"}>Logout</button>
    </div>
  );
}


export default Sidebar;
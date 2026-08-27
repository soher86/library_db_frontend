
import { Link } from "react-router-dom"
import logo from "../../../public/assets/img/AdminLTELogo.png"
const Sidebar = () => {
  return (
     <aside className="app-sidebar bg-body-secondary shadow" data-bs-theme="dark">
  <div className="sidebar-brand">
    <a href="../index.html" className="brand-link">
      <img src={logo} alt="AdminLTE Logo" className="brand-image opacity-75 shadow" />
      <span className="brand-text fw-light">AdminLTE 4</span>
    </a>
  </div>
  <div className="sidebar-wrapper">
    <nav className="mt-2">
      <ul className="nav sidebar-menu flex-column" data-lte-toggle="treeview" role="menu" data-accordion="false">
        <li className="nav-item">
          <Link to="/" className="nav-link">
            <i className="nav-icon bi bi-palette" />
            <p>الرئيسية</p>
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/library" className="nav-link">
            <i className="nav-icon bi bi-speedometer" />
            <p>
              إدارة المكتبة
             
            </p>
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/borrowings" className="nav-link">
            <i className="nav-icon bi bi-arrow-left-right" />
            <p>
               العمليات والإعارة
              <i className="nav-arrow bi bi-chevron-right" />
            </p>
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/settings" className="nav-link">
            <i className="nav-icon bi bi-gear-fill" />
            <p>
                الإعدادات
              <i className="nav-arrow bi bi-chevron-right" />
            </p>
          </Link>
          <ul className="nav nav-treeview">
            <li className="nav-item">
              <a href="../index.html" className="nav-link">
                <i className="nav-icon bi bi-sliders" />
                <p>إعدادات النظام</p>
              </a>
            </li>
            <li className="nav-item">
              <a href="../index2.html" className="nav-link">
                <i className="nav-icon bi bi-person-circle" />
                <p>الملف الشخصي</p>
              </a>
            </li>
          </ul>
        </li>
        <li className="nav-item">
          <Link to="/categories" className="nav-link">
            <i className="nav-icon bi bi bi-tags" />
            <p>
              إدارة التصنيفات 
             
            </p>
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/authors" className="nav-link">
            <i className="nav-icon bi bi-person-lines-fill" />
            <p>
              إدارة المؤلفين  
             
            </p>
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/borrowers" className="nav-link">
           <i className="nav-icon bi bi-people-fill" />
            <p>
                كافة المستعيرين
             
            </p>
          </Link>
        </li>
        
      </ul>
    </nav>
  </div>
</aside>

  )
}

export default Sidebar
import { Outlet, useLocation } from "react-router-dom";

const Content = () => {
  const location = useLocation();

  // تعريف العنوان والأيقونة الخاصة بكل مسار
  const routesConfig = {
    "/": { text: "لوحة التحكم", icon: "bi bi-speedometer2" },
    "/library": { text: "إدارة المكتبة", icon: "bi bi-journal-bookmark" },
    "/borrowings": {text: "العمليات والإعارة",icon: "bi bi-arrow-left-right",},
    "/users": { text: "إدارة المستخدمين", icon: "bi bi-people" },
    "/settings": { text: "الإعدادات", icon: "bi bi-gear" },
    "/borrowers": { text: "كافة المستعيرين", icon: "bi bi-people-fill" },
    "/categories": { text: "إدارة التصنيفات", icon: "bi bi-tags-fill" },
    "/authors": { text: "إدارة المؤلفين", icon: "bi bi-person-lines-fill" },
  };

  // جلب إعدادات المسار الحالي أو استخدام القيم الافتراضية
  const currentRoute = routesConfig[location.pathname] || {
    text: "",
    icon: "",
  };

  return (
    <main className="app-main">
      {currentRoute.text && (
        <div className="app-content-header">
          <div className="container-fluid">
            <div className="row">
              <div className="col-sm-6">
                {/* عرض الأيقونة والنص جنب بعض بصف واحد */}
                <h3 className="mb-0 d-flex align-items-center gap-2">
                  {currentRoute.icon && (
                    <i className={`${currentRoute.icon} text-primary`}></i>
                  )}
                  <span>{currentRoute.text}</span>
                </h3>
              </div>
              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-end">
                  <li className="breadcrumb-item">
                    <a href="#">الرئيسية</a>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    {currentRoute.text}
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="app-content">
        <div className="container-fluid">
          <Outlet />
        </div>
      </div>
    </main>
  );
};

export default Content;

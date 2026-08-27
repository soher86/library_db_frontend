import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  deleteBorrower,
  fetchBorrowers,
} from "../../store/slices/borrowersSlice";
import { fetchBooks } from "../../store/slices/bookSlice";
import Swal from "sweetalert2";

const AllBorrowers = () => {
  const dispatch = useDispatch();
  const { borrowers } = useSelector((state) => state.borrowers);
  const { books } = useSelector((state) => state.books);

  // 1. حالات البحث والتصفية
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    dispatch(fetchBorrowers());
    if (books.length === 0) {
      dispatch(fetchBooks());
    }
  }, [dispatch]);

  // 2. منطق التصفية والبحث
  const filteredBorrowers = borrowers.filter((borrower) => {
    const fullName =
      `${borrower.first_name || ""} ${borrower.last_name || ""}`.toLowerCase();
    const memberCode = (borrower.member_code || "").toLowerCase();
    const searchLower = searchTerm.toLowerCase();

    const matchesSearch =
      fullName.includes(searchLower) || memberCode.includes(searchLower);
    const matchesStatus =
      statusFilter === "all" || borrower.membership_status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleDeleteBorrower = (borrower) => {
    // 1. إعداد الشكل المخصص للأنزَار بالـ Bootstrap
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success ms-2",
        cancelButton: "btn btn-danger",
      },
      buttonsStyling: false,
    });

    // 2. عرض نافذة التأكيد
    swalWithBootstrapButtons
      .fire({
        title: "هل أنت متأكد؟",
        text: `سيتم حذف المستعير "${borrower.first_name} ${borrower.last_name}" نهائياً!`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "نعم، احذف!",
        cancelButtonText: "إلغاء",
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          // 3. التنفيذ الفعلي لعملية الحذف في Redux عند التأكيد
          dispatch(deleteBorrower(borrower.documentId))
            .unwrap()
            .then(() => {
              swalWithBootstrapButtons.fire({
                title: "تم الحذف!",
                text: "تم حذف حساب المستعير بنجاح.",
                icon: "success",
              });
            })
            .catch((err) => {
              swalWithBootstrapButtons.fire({
                title: "خطأ!",
                text: err || "حدث خطأ أثناء تنفيذ عملية الحذف.",
                icon: "error",
              });
            });
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          swalWithBootstrapButtons.fire({
            title: "تم الإلغاء",
            text: "بيانات المستعير آمنة ولم يتم حذفها.",
            icon: "error",
          });
        }
      });
  };

  return (
    <div className="container-fluid py-4" dir="rtl">
      {/* رأس الصفحة */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-muted small mb-0">
            إدارة وعرض كافة عضويات المستعيرين والكتب المعارة
          </p>
        </div>
        <Link
          to="/borrowers/create"
          className="btn btn-primary d-flex align-items-center gap-2"
        >
          <i className="bi bi-person-plus-fill"></i>
          <span>إضافة مستعير جديد</span>
        </Link>
      </div>

      {/* شريط البحث والتصفية */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-8">
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <i className="bi bi-search text-muted"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 ps-0"
                  placeholder="ابحث باسم المستعير أو رقم العضوية..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-4">
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">جميع الحالات</option>
                <option value="active">نشط (Active)</option>
                <option value="suspended">معلق (Suspended)</option>
                <option value="expired">منتهي (Expired)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* جدول البيانات */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>رقم العضوية</th>
                  <th>اسم المستعير</th>
                  <th>التواصل</th>
                  <th>نوع العضوية</th>
                  <th>الكتب المعارة</th>
                  <th>الحالة</th>
                  <th className="text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filteredBorrowers.length > 0 ? (
                  filteredBorrowers.map((borrower) => (
                    <tr key={borrower.id}>
                      <td>
                        <span className="badge bg-light text-dark border font-monospace">
                          {borrower.member_code}
                        </span>
                      </td>
                      <td className="fw-bold">
                        {borrower.first_name} {borrower.last_name}
                      </td>
                      <td>
                        <div className="d-flex flex-column small">
                          <a
                            href={`mailto:${borrower.email}`}
                            target="_blank"
                            style={{ textDecoration: "none", color: "black" }}
                          >
                            <i className="bi bi-envelope-fill me-1 text-primary"></i>
                            {borrower.email || "-"}
                          </a>
                          <a
                            href={`http://wa.me/${borrower.phone}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: "none", color: "black" }}
                          >
                            <i className="bi bi-whatsapp me-1 text-success"></i>
                            {borrower.phone || "-"}
                          </a>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-secondary-subtle text-secondary text-uppercase">
                          {borrower.membership_type || "standard"}
                        </span>
                      </td>
                      
                      <td>
                        <div className="d-flex flex-wrap gap-1">
                          {borrower.books && borrower.books.length > 0 ? (
                            borrower.books.map((book) => (
                              <span
                                key={book.id}
                                className="badge bg-info-subtle text-info border border-info-subtle fw-medium"
                              >
                                {book.title}
                              </span>
                            ))
                          ) : (
                            <span className="text-muted small">
                              لا يوجد كتب معارة
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            borrower.membership_status === "active"
                              ? "bg-success"
                              : borrower.membership_status === "suspended"
                                ? "bg-warning"
                                : "bg-danger"
                          }`}
                        >
                          {borrower.membership_status === "active"
                            ? "نشط"
                            : borrower.membership_status === "suspended"
                              ? "معلق"
                              : "منتهي"}
                        </span>
                      </td>
                      <td className="text-center">
                        <div className="btn-group btn-group-sm">
                          <Link
                            to={`/borrowers/${borrower.documentId}/edit`}
                            className="btn btn-outline-primary"
                            title="تعديل"
                          >
                            <i className="bi bi-pencil"></i>
                          </Link>
                          <button
                            onClick={() => {
                              handleDeleteBorrower(borrower);
                            }}
                            className="btn btn-outline-danger"
                            title="حذف"
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                          <Link
                            to={`/borrowers/${borrower.documentId}/edit`}
                            className="btn btn-sm btn-outline-primary"
                          >
                            <i className="bi bi-eye"></i>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-4 text-muted">
                      لا يوجد مستعيرون يطابقون شروط البحث والتصفية الحالية.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllBorrowers;

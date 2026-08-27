import { useDispatch, useSelector } from "react-redux";
import { useEffect} from "react";
import { fetchCategories } from "../store/slices/categorySlice";


const Categories = () => {
    const dispatch = useDispatch();
    const { categoies } = useSelector((state) => state.categories);
console.log(categoies);
    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);
  return (
    <div className="container-fluid p-4">
      {/* الهيدر العلوي والأزرار */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-muted small mb-0">عرض، إضافة وتعديل تصنيفات الكتب والمؤلفين</p>
        </div>
        <button className="btn btn-primary d-flex align-items-center gap-2">
          <i className="bi bi-plus-lg"></i>
          <span>إضافة تصنيف جديد</span>
        </button>
      </div>

      {/* شريط البحث والفلاتر */}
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
                  className="form-control border-start-0"
                  placeholder="البحث باسم التصنيف أو رمز ديوي..."
                />
              </div>
            </div>
            <div className="col-md-4">
              <select className="form-select">
                <option value="">جميع التصنيفات الرئيسية</option>
                <option value="1">التاريخ</option>
                <option value="2">العلوم</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* جدول عرض التصنيفات */}
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th scope="col" style={{ width: '60px' }}>#</th>
                <th scope="col">اسم التصنيف</th>
                <th scope="col">رمز ديوي (Dewey)</th>
                <th scope="col">الوصف</th>
                <th scope="col">الكتب المرتبطة</th>
                <th scope="col">الكُتّاب</th>
                <th scope="col" className="text-end">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {categoies.map((cat) => (
                <tr key={cat.id}>
                  <td className="fw-bold text-muted">{cat.id}</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <span className="p-2 bg-primary-subtle text-primary rounded-2">
                        <i className="bi bi-tags-fill"></i>
                      </span>
                      <span className="fw-semibold">{cat.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="badge bg-light text-dark border">
                      {cat.dewey_code || 'غير محدد'}
                    </span>
                  </td>
                  <td className="text-muted small text-truncate" style={{ maxWidth: '200px' }}>
                    {cat.description}
                  </td>
                  <td>
                      <div className="d-flex flex-wrap gap-1">
                      {cat.books?.length > 0 ? (
                        cat.books.map((book) => (
                          <span key={book.id} className="badge bg-info-subtle text-info fw-medium">
                            {book.title}
                          </span>
                        ))
                      ) : (
                        <span className="text-muted small">لا توجد كتب</span>
                      )}
                    </div>
                  </td>
                  <td>
                     <div className="d-flex flex-wrap gap-1">
                      {cat.authors?.length > 0 ? (
                        cat.authors.map((author) => (
                          <span key={author.id} className="badge bg-secondary-subtle text-secondary fw-medium">
                            {author.name}
                          </span>
                        ))
                      ) : (
                        <span className="text-muted small">لا يوجد كُتّاب</span>
                      )}
                    </div>
                  </td>
                  <td className="text-end">
                    <div className="btn-group btn-group-sm">
                      <button className="btn btn-outline-secondary" title="تعديل">
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button className="btn btn-outline-danger" title="حذف">
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Categories
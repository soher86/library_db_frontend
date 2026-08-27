import { useDispatch, useSelector } from "react-redux";
import {
  createLibrary,
  deleteLibrary,
  fetchLibraries,
  updateLibrary,
} from "../../store/slices/librarySlice";
import { useEffect, useState } from "react";
import "../library/css/LibrariesTabStyle.css";

const LibrariesTab = () => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editFormData, setEditFormData] = useState({ name: "", address: "" });

  const [showAddModal, setShowAddModal] = useState(false);
  const [addFormData, setAddFormData] = useState({ name: "", address: "" });

  const [searchLibrary, setSearchLibrary] = useState("");

  const dispatch = useDispatch();
  const { libraries } = useSelector((state) => state.library);
const filteredLibraries = libraries?.filter((library) =>
    library.name.toLowerCase().includes(searchLibrary.toLowerCase())
  );
  
  useEffect(() => {
    dispatch(fetchLibraries());
  }, [dispatch]);

  const handleOpenEdit = (library) => {
    const docId = library.documentId || library.id;
    setSelectedId(docId);
    setEditFormData({
      name: library.name || "",
      address: library.address || "",
    });
    setShowEditModal(true);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
  {/* العنوان والوصف */}
  <div>
    <h4 className="fw-bold mb-1 d-flex align-items-center gap-2">
      🏛️ قائمة المكتبات
    </h4>
    <p className="text-muted small mb-0">
      عرض جميع المكتبات المسجلة والأقسام التابعة لها
    </p>
  </div>

  {/* أدوات البحث والإضافة */}
  <div className="d-flex align-items-center gap-2">
    {/* حقل البحث مع أيقونة */}
    <div className="input-group" style={{ width: "260px" }}>
      <span className="input-group-text bg-white border-end-0 text-muted">
        <i className="bi bi-search"></i>
      </span>
      <input
        type="text"
        className="form-control border-start-0 ps-0"
        placeholder="ابحث عن مكتبة..."
        value={searchLibrary}
        onChange={(e) => setSearchLibrary(e.target.value)}
      />
    </div>

    {/* زر إضافة مكتبة جديدة */}
    <button
      className="btn btn-primary d-flex align-items-center gap-2 text-nowrap"
      onClick={() => {
        setAddFormData({ name: "", address: "" });
        setShowAddModal(true);
      }}
    >
      <i className="bi bi-plus-lg"></i>
      <span>إضافة مكتبة جديدة</span>
    </button>
  </div>
</div>

      <div className="table-responsive">
        <table className="table table-hover align-middle border">
          <thead className="table-light">
            <tr>
              <th scope="col" style={{ width: "50px" }}>
                #
              </th>
              <th scope="col">اسم المكتبة</th>
              <th scope="col">العنوان</th>
              <th scope="col">الأقسام التابعة</th>
              <th
                scope="col"
                className="text-center"
                style={{ width: "120px" }}
              >
                الإجراءات
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredLibraries?.map((library, index) => (
              <tr key={library.documentId || library.id}>
                <td className="fw-bold text-secondary">{index + 1}</td>
                <td className="fw-semibold">{library.name}</td>
                <td>
                  <span className="text-muted">
                    <i className="bi bi-geo-alt me-1 text-danger"></i>
                    {library.address || "غير محدد"}
                  </span>
                </td>
                <td>
                  {library.sections && library.sections.length > 0 ? (
                    <div className="d-flex flex-wrap gap-1">
                      {library.sections.map((sec, idx) => (
                        <span
                          key={sec.id || idx}
                          className="badge bg-info-subtle text-info-emphasis border border-info-subtle px-2 py-1"
                        >
                          {sec.name}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="badge bg-light text-muted border">
                      لا توجد أقسام
                    </span>
                  )}
                </td>
                <td className="text-center">
                  <div className="btn-group btn-group-sm">
                    <button
                      className="btn btn-outline-primary"
                      title="تعديل"
                      onClick={() => handleOpenEdit(library)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button
                      className="btn btn-outline-danger"
                      title="حذف"
                      onClick={() => {
                        setShowDeleteModal(true);
                        setSelectedId(library.documentId || library.id);
                      }}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
            
        {showDeleteModal && (
          <div className="modal-overlay" id="deleteModal">
            <div className="modal-card">
              <div className="modal-icon-wrapper">
                <div className="delete-icon">🗑️</div>
              </div>
              <div className="modal-body">
                <h3>تأكيد عملية الحذف</h3>
                <p>
                  هل أنت متأكد من رغبتك في حذف{" "}
                  <strong>
                    "
                    {libraries?.find(
                      (item) => (item.documentId || item.id) === selectedId,
                    )?.name || "المكتبة"}
                    "
                  </strong>
                  ؟
                </p>
                <span className="warning-text">
                  ⚠️ هذا الإجراء نهائي ولا يمكن التراجع عنه.
                </span>
              </div>
              <div className="modal-actions">
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    dispatch(deleteLibrary(selectedId));
                    setShowDeleteModal(false);
                  }}
                >
                  تأكيد الحذف
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowDeleteModal(false)}
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        )}

        {showEditModal && (
          <div className="modal-overlay" id="addModal">
            <div className="modal-card">
              <div className="modal-icon-wrapper">
                <div className="edit-icon">✏️</div>
              </div>

              <div className="modal-body text-start">
                <h3 className="text-center mb-3">تعديل بيانات المكتبة</h3>

                <div className="mb-3">
                  <label className="form-label fw-semibold text-secondary">
                    اسم المكتبة
                  </label>
                  <input
                    type="text"
                    className="form-control custom-input"
                    value={editFormData.name}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, name: e.target.value })
                    }
                    placeholder="أدخلي اسم المكتبة..."
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold text-secondary">
                    العنوان / الموقع
                  </label>
                  <input
                    type="text"
                    className="form-control custom-input"
                    value={editFormData.address}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        address: e.target.value,
                      })
                    }
                    placeholder="مثال: شارع الجامعة - البناء الأول"
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-primary-custom"
                  onClick={() => {
                    dispatch(
                      updateLibrary({
                        documentId: selectedId,
                        updatedData: {
                          data: {
                            name: editFormData.name,
                            address: editFormData.address,
                          },
                        },
                      }),
                    );
                    setShowEditModal(false);
                  }}
                >
                  حفظ التعديلات
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowEditModal(false)}
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        )}

        {showAddModal && (
          <div className="modal-overlay" id="addModal">
            <div className="modal-card modal-card-edit">
              <div className="modal-header-custom">
                <div
                  className="edit-icon"
                  style={{
                    backgroundColor: "#ecfdf5",
                    color: "#10b981",
                    borderColor: "#a7f3d0",
                  }}
                >
                  ➕
                </div>
                <h3>إضافة مكتبة جديدة</h3>
                <button
                  className="btn-close-custom"
                  onClick={() => setShowAddModal(false)}
                >
                  ✕
                </button>
              </div>

              <div className="modal-body text-start">
                <div className="mb-3">
                  <label className="form-label fw-semibold text-secondary">
                    اسم المكتبة
                  </label>
                  <input
                    type="text"
                    className="form-control custom-input"
                    value={addFormData.name}
                    onChange={(e) =>
                      setAddFormData({ ...addFormData, name: e.target.value })
                    }
                    placeholder="أدخلي اسم المكتبة..."
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold text-secondary">
                    العنوان / الموقع
                  </label>
                  <input
                    type="text"
                    className="form-control custom-input"
                    value={addFormData.address}
                    onChange={(e) =>
                      setAddFormData({
                        ...addFormData,
                        address: e.target.value,
                      })
                    }
                    placeholder="مثال: شارع الجامعة - البناء الأول"
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-primary-custom"
                  onClick={() => {
                    // استدعاء الأكشن الخاص بالإضافة من Redux (مثال: createLibrary أو addLibrary)
                    dispatch(
                      createLibrary({
                        data: {
                          name: addFormData.name,
                          address: addFormData.address,
                        },
                      }),
                    );
                    setShowAddModal(false);
                  }}
                >
                  حفظ المكتبة
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowAddModal(false)}
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LibrariesTab;

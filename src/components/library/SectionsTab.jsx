import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import {
  addSection,
  deleteSection,
  fetchSections,
  updateSection,
} from "../../store/slices/sectionSlice";
import { fetchLibraries } from "../../store/slices/librarySlice";
import toast from "react-hot-toast";

const SectionsTab = () => {
  const dispatch = useDispatch();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editFormData, setEditFormData] = useState({
    name: "",
    floor_number: "",
    library: "",
  });
  const [editLibraryId, setEditLibraryId] = useState(""); // New state for selected library ID in edit modal

  const [showAddModal, setShowAddModal] = useState(false);
  const [addFormData, setAddFormData] = useState({
    name: "",
    floor_number: "",
  });
  const [libraryId, setLibraryId] = useState(""); // New state for selected library ID

  const { sections } = useSelector((state) => state.section);
  const { libraries } = useSelector((state) => state.library);

  const [searchSection, setSearchSection] = useState("");
  const filteredSections = sections?.filter((section) =>
    section.name.toLowerCase().includes(searchSection.toLowerCase()),
  );

  const handleOpenEdit = (section) => {
    setShowEditModal(true);
    setEditFormData({
      name: section.name || "",
      floor_number: section.floor_number || "",
      library: section.library?.name || "",
    });
    setSelectedId(section.documentId);
    setEditLibraryId(section.library?.documentId || ""); // Set the selected library ID when opening the edit modal
  };
  console.log(libraries);
  useEffect(() => {
    dispatch(fetchSections());
    if (libraries.length === 0) {
      dispatch(fetchLibraries());
    }
  }, [dispatch]);
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h4 className="fw-bold mb-1">🗂️ قائمة الأقسام</h4>
          <p className="text-muted small mb-0">
            إدارة الأقسام وتوزيعها على الطوابق والمكتبات
          </p>
        </div>
        <div className="d-flex align-items-center gap-2">
          <div className="input-group" style={{ width: "260px" }}>
            <span className="input-group-text bg-white border-end-0 text-muted">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control border-start-0 ps-0"
              placeholder="ابحث عن مكتبة..."
              value={searchSection}
              onChange={(e) => setSearchSection(e.target.value)}
            />
          </div>
          <button
            className="btn btn-primary d-flex align-items-center gap-2"
            style={{ flex: "none", width: "fit-content", whiteSpace: "nowrap" }}
            onClick={() => setShowAddModal(true)}
          >
            <i className="bi bi-plus-lg"></i>
            <span>إضافة قسم جديد</span>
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
              <th scope="col">اسم القسم</th>
              <th scope="col">رقم الطابق</th>
              <th scope="col">المكتبة التابع لها</th>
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
            {filteredSections?.map((section, index) => (
              <tr key={section.documentId || section.id}>
                <td className="fw-bold text-secondary">{index + 1}</td>
                <td className="fw-semibold">{section.name}</td>
                <td className="fw-semibold">{section.floor_number}</td>
                <td className="fw-semibold">{section.library?.name}</td>
                <td className="text-center">
                  <div className="btn-group btn-group-sm">
                    <button
                      className="btn btn-outline-primary"
                      title="تعديل"
                      onClick={() => handleOpenEdit(section)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button
                      className="btn btn-outline-danger"
                      title="حذف"
                      onClick={() => {
                        setShowDeleteModal(true);
                        setSelectedId(section.documentId);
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
                <p>هل أنت متأكد أنك تريد حذف هذا القسم؟</p>
                <span className="warning-text">
                  ⚠️ هذا الإجراء نهائي ولا يمكن التراجع عنه.
                </span>
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setShowDeleteModal(false)}
                >
                  إلغاء
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    dispatch(deleteSection(selectedId));
                    toast.success("تم حذف القسم بنجاح", {
                      duration: 3000,
                      position: "top-left",
                      icon: "🗑️",
                      style: {
                        borderRight: "6px solid #f97316", // برتقالي Orange
                        background: "#fff7ed",
                        color: "#9a3412",
                        fontWeight: "bold",
                        borderRadius: "10px",
                        padding: "12px 18px",
                      },
                    });
                    setShowDeleteModal(false);
                  }}
                >
                  حذف
                </button>
              </div>
            </div>
          </div>
        )}
        {showEditModal && (
          <div className="modal-overlay" id="editModal">
            <div className="modal-card">
              <div className="modal-icon-wrapper">
                <div className="edit-icon">✏️</div>
              </div>
              <div className="modal-body">
                <h3>تعديل القسم</h3>
                <form>
                  <div className="mb-3">
                    <label htmlFor="sectionName" className="form-label">
                      اسم القسم
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="sectionName"
                      value={editFormData.name}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          name: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="floorNumber" className="form-label">
                      رقم الطابق
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="floorNumber"
                      value={editFormData.floor_number}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          floor_number: e.target.value,
                        })
                      }
                    />
                  </div>
                  <select
                    class="form-select mt-4"
                    value={editLibraryId}
                    onChange={(e) => setEditLibraryId(e.target.value)}
                  >
                    <option disabled>الرجاء أختيار المكتبة</option>
                    {libraries?.map((library) => (
                      <option
                        key={library.documentId}
                        value={library.documentId}
                      >
                        {library.name}
                      </option>
                    ))}
                  </select>
                  <div className="d-flex justify-content-end gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowEditModal(false)}
                    >
                      إلغاء
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      onClick={(e) => {
                        e.preventDefault();
                        dispatch(
                          updateSection({
                            documentId: selectedId,
                            updatedData: {
                              data: {
                                name: editFormData.name,
                                floor_number: Number(editFormData.floor_number),
                                library: editLibraryId ? editLibraryId : null,
                              },
                            },
                          }),
                        ).then(() => {
                          toast.success("تم تعديل البيانات بنجاح", {
                            duration: 3000,
                            position: "top-left",
                            icon: "✏️", // أو أيقونة مخصصة
                            style: {
                              borderRight: "6px solid #3b82f6", // أزرق Blue
                              background: "#eff6ff",
                              color: "#1e40af",
                              fontWeight: "bold",
                              borderRadius: "10px",
                              padding: "12px 18px",
                            },
                          });
                          dispatch(fetchSections());
                        });
                        setShowEditModal(false);
                      }}
                    >
                      حفظ التغييرات
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
        {showAddModal && (
          <div className="modal-overlay" id="addModal">
            <div className="modal-card">
              <div className="modal-icon-wrapper">
                <div className="add-icon">➕</div>
              </div>
              <div className="modal-body">
                <h3>إضافة قسم جديد</h3>
                <form>
                  <div className="mb-3">
                    <label htmlFor="sectionName" className="form-label">
                      اسم القسم
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="sectionName"
                      value={addFormData.name}
                      onChange={(e) =>
                        setAddFormData({
                          ...addFormData,
                          name: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="floorNumber" className="form-label">
                      رقم الطابق
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="floorNumber"
                      value={addFormData.floor_number}
                      onChange={(e) =>
                        setAddFormData({
                          ...addFormData,
                          floor_number: e.target.value,
                        })
                      }
                    />
                  </div>
                  <select
                    class="form-select mt-4"
                    value={libraryId}
                    onChange={(e) => setLibraryId(e.target.value)}
                  >
                    <option value="" disabled>
                      الرجاء أختيار المكتبة
                    </option>
                    {libraries?.map((library) => (
                      <option
                        key={library.documentId}
                        value={library.documentId}
                      >
                        {library.name}
                      </option>
                    ))}
                  </select>

                  <div className="d-flex justify-content-end gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowAddModal(false)}
                    >
                      إلغاء
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      onClick={(e) => {
                        e.preventDefault();

                        dispatch(
                          addSection({
                            data: {
                              name: addFormData.name,
                              floor_number: Number(addFormData.floor_number),
                              library: libraryId ? libraryId : null,
                            },
                          }),
                        )
                          .unwrap()
                          .then(() => {
                            // ✅ يُنفّذ فقط عند نجاح الإضافة في الباك إند
                            toast.success("تم إضافة القسم بنجاح", {
                              duration: 3000,
                              position: "top-left",
                              style: {
                                borderRight: "6px solid #10b981", // أخضر Emerald
                                background: "#ecfdf5",
                                color: "#065f46",
                                fontWeight: "bold",
                                borderRadius: "10px",
                                padding: "12px 18px",
                              },
                              iconTheme: {
                                primary: "#10b981",
                                secondary: "#ffffff",
                              },
                            });
                            dispatch(fetchSections());
                            setShowAddModal(false);
                            setAddFormData({
                              name: "",
                              floor_number: "",
                            });
                            setLibraryId("");
                          })
                          .catch(() => {
                            // ❌ إظهار توست بالخطأ في حال فشل الطلب
                            toast.error("حدث خطأ أثناء إضافة القسم");
                          });
                      }}
                    >
                      إضافة القسم
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionsTab;

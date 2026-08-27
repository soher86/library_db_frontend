import { useDispatch, useSelector } from "react-redux";
import {
  fetchShelfs,
  addShelf,
  editShelf,
  deleteShelf,
} from "../../store/slices/shelfSlice";
import { useEffect, useState } from "react";
import { fetchSections } from "../../store/slices/sectionSlice";
import { data } from "react-router-dom";

const ShelvesTab = () => {
  const dispatch = useDispatch();
  const { shelfs } = useSelector((state) => state.shelf);
  const { sections } = useSelector((state) => state.section);
  const [searchShelf, setSearchShelf] = useState("");

  const [shelfAddModal, setShelfAddModal] = useState(false);
  const [newShelfCode, setNewShelfCode] = useState("");
  const [newShelfSectionId, setNewShelfSectionId] = useState("");

  const [shelfEditModal, setShelfEditModal] = useState(false);
  const [shelfId, setShelfId] = useState(null);
  const [editShelfCode, setEditShelfCode] = useState("");
  const [editShelfSectionId, setEditShelfSectionId] = useState("");

  const [deleteShelfModal, setDeleteShelfModal] = useState(false);

  // دالة التعامل مع الإضافة

  useEffect(() => {
    dispatch(fetchShelfs());
    if (!sections.length) {
      dispatch(fetchSections());
    }
  }, [dispatch, sections.length]);

  const handleAddShelfSubmit = async (e) => {
    e.preventDefault();

    if (!newShelfCode || !newShelfSectionId) return;

    try {
      // 1. إرسال الطلب
      await dispatch(
        addShelf({
          data: {
            shelf_code: newShelfCode,
            section: Number(newShelfSectionId),
          },
        }),
      ).unwrap();

      setNewShelfCode("");
      setNewShelfSectionId("");
      setShelfAddModal(false);
    } catch (err) {
      console.error("خطأ أثناء إضافة الرف:", err);
    }
  };
  const handleOpenEditModal = (shelf) => {
    setShelfId(shelf.documentId);
    setEditShelfCode(shelf.shelf_code);

    // التأكد من جلب ID القسم سواء كان id أو documentId
    const sectionId = shelf.section?.id || shelf.section?.documentId || "";
    setEditShelfSectionId(sectionId);

    setShelfEditModal(true);
  };

  const handleEditShelf = async (e) => {
    e.preventDefault();

    if (!shelfId || !editShelfCode || !editShelfSectionId) return;

    try {
      await dispatch(
        editShelf({
          documentId: shelfId,
          updatedData: {
            shelf_code: editShelfCode,
            section: Number(editShelfSectionId),
          },
        }),
      )

    
      dispatch(fetchShelfs());

      
      setEditShelfCode("");
      setEditShelfSectionId("");
      setShelfId(null);
      setShelfEditModal(false);
    } catch (err) {
      console.error("خطأ أثناء تعديل الرف:", err);
    }
  };

  const handleDeleteShelf = (shelf) => {
    setDeleteShelfModal(true);
    setShelfId(shelf.documentId);
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h4 className="fw-bold mb-1">🗂️ قائمة الرفوف</h4>
          <p className="text-muted small mb-0">إدارة الرفوف الخاصة بالمكتبات</p>
        </div>
        <div className="d-flex align-items-center gap-2">
          <div className="input-group" style={{ width: "260px" }}>
            <span className="input-group-text bg-white border-end-0 text-muted">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control border-start-0 ps-0"
              placeholder="ابحث عن رف..."
              value={searchShelf}
              onChange={(e) => setSearchShelf(e.target.value)}
            />
          </div>
          <button
            className="btn btn-primary d-flex align-items-center gap-2"
            style={{ flex: "none", width: "fit-content", whiteSpace: "nowrap" }}
            onClick={() => setShelfAddModal(true)}
          >
            <i className="bi bi-plus-lg"></i>
            <span>إضافة رف جديد</span>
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
              <th scope="col">رمز الرف</th>
              <th scope="col">القسم التابع له</th>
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
            {shelfs.map((shelf, index) => (
              <tr key={shelf.id}>
                <th scope="row">{index + 1}</th>
                <td>{shelf.shelf_code}</td>
                <td>{shelf.section?.name}</td>
                <td className="text-center">
                  <button
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => handleOpenEditModal(shelf)}
                  >
                    <i className="bi bi-pencil"></i>
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeleteShelf(shelf)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {shelfAddModal && (
          <div className="modal-overlay" id="shelfAddModal">
            <div className="modal-card">
              <div className="modal-header">
                <h3>إضافة رف جديد</h3>
                <button
                  className="btn-close"
                  onClick={() => setShelfAddModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <form>
                  <div className="mb-3">
                    <label htmlFor="shelfCode" className="form-label">
                      رمز الرف
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="shelfCode"
                      value={newShelfCode}
                      onChange={(e) => setNewShelfCode(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="sectionSelect" className="form-label">
                      القسم التابع له
                    </label>
                    <select
                      className="form-select"
                      id="sectionSelect"
                      value={newShelfSectionId}
                      onChange={(e) => setNewShelfSectionId(e.target.value)}
                      required
                    >
                      <option value="">اختر القسم</option>
                      {sections.map((section) => (
                        <option key={section.id} value={section.id}>
                          {section.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="d-flex justify-content-end gap-2">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setShelfAddModal(false)}
                    >
                      إلغاء
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      onClick={handleAddShelfSubmit}
                    >
                      إضافة
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
        {shelfEditModal && (
          <div className="modal-overlay" id="shelfEditModal">
            <div className="modal-card">
              <div className="modal-header">
                <h3>تعديل بيانات الرف</h3>
                <button
                  className="btn-close"
                  onClick={() => setShelfEditModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                {/* 1. إضافه handleEditShelf هنا في onSubmit */}
                <form onSubmit={handleEditShelf}>
                  <div className="mb-3">
                    <label htmlFor="shelfCode" className="form-label">
                      رمز الرف
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="shelfCode"
                      value={editShelfCode}
                      onChange={(e) => setEditShelfCode(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="sectionSelect" className="form-label">
                      القسم التابع له
                    </label>
                    <select
                      className="form-select"
                      id="sectionSelect"
                      value={editShelfSectionId}
                      onChange={(e) => setEditShelfSectionId(e.target.value)}
                      required
                    >
                      <option value="">اختر القسم</option>
                      {sections.map((section) => (
                        <option key={section.id} value={section.id}>
                          {section.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="d-flex justify-content-end gap-2">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setShelfEditModal(false)}
                    >
                      إلغاء
                    </button>
                    {/* 2. إزالة onClick من الزر وجعله type="submit" فقط */}
                    <button type="submit" className="btn btn-primary">
                      حفظ التعديلات
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
        {deleteShelfModal && (
          <div className="modal-overlay" id="deleteShelfModal">
            <div className="modal-card">
              <div className="modal-header">
                <h3>تأكيد الحذف</h3>
                <button
                  className="btn-close"
                  onClick={() => setDeleteShelfModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>هل أنت متأكد من رغبتك في حذف هذا الرف؟</p>
                <div className="d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setDeleteShelfModal(false)}
                  >
                    إلغاء
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => {
                      dispatch(deleteShelf(shelfId));
                      setDeleteShelfModal(false);
                    }}
                  >
                    حذف
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}
                     

                      
      </div>
    </div>
  );
};

export default ShelvesTab;

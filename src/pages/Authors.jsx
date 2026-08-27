import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { addAuthor, editeAuthor, fetchAuthors } from "../store/slices/ِAuthorSlice";
import { fetchBooks } from "../store/slices/bookSlice";
import { fetchCategories } from "../store/slices/categorySlice";

const Authors = () => {
  const dispatch = useDispatch();
  const { authors } = useSelector((state) => state.authors);
  const { books } = useSelector((state) => state.books);
  const { categoies } = useSelector((state) => state.categories);
  console.log(categoies);

  const [searchTerm, setSearchTerm] = useState("");

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newBirthDate, setNewBirthDate] = useState("");
  const [newName, setNewName] = useState("");
  const [newNationality, setNewNationality] = useState("");
  const [booksList, setBooksList] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);


  const [editeModalOpen, setEditeModalOpen] = useState(false);
  const [editeBirthDate, setEditeBirthDate] = useState("");
  const [editeName, setEditeName] = useState("");
  const [editeNationality, setEditeNationality] = useState("");
  const [editebooksList, setEditebooksList] = useState([]);
  const [editecategoriesList, setEditecategoriesList] = useState([]);
  const [selectedAuthorId, setSelectedAuthorId] = useState(null);

  const filteredAuthors = authors.filter((author) =>
    author.name?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handeAddAuthors = () => {
    dispatch(addAuthor({
      data: {
        name: newName,
        nationality: newNationality,
        birth_date: newBirthDate || null,
    books: booksList.length,
    categories: categoriesList,
  }})).then(() => {
      dispatch(fetchAuthors());
      setAddModalOpen(false);
        setNewName("");
        setNewNationality("");
        setNewBirthDate("");
        setBooksList([]);
        setCategoriesList([]);
    });
  }
//  const handeAddAuthors = async () => {
//   // 1. التحقق من ألا يكون اسم المؤلف فارغاً
//   if (!newName.trim()) {
//     alert("يرجى إدخال اسم المؤلف");
//     return;
//   }

//   // 2. تجهيز البيانات وتغليف العلاقات بـ connect لـ Strapi
//   const payload = {
//     data: {
//       name: newName,
//       nationality: newNationality,
//       birth_date: newBirthDate || null, // تجنب إرسال سلسلة فارغة للفيض المخصص للتواريخ
//       ...(booksList.length > 0 && { books: { connect: booksList } }),
//       ...(categoriesList.length > 0 && { categories: { connect: categoriesList } }),
//     },
//   };

//   try {
//     // 3. إرسال الطلب وانتظار اكتماله
//     await dispatch(addAuthor(payload)).unwrap();

//     // 4. إعادة جلب القائمة لتحديث الجدول فوراً
//     dispatch(fetchAuthors());

//     // 5. إغلاق المودال وتصفير الحقول
//     setAddModalOpen(false);
//     setNewName("");
//     setNewNationality("");
//     setNewBirthDate("");
//     setBooksList([]);
//     setCategoriesList([]);
//   } catch (error) {
//     console.error("فشل إضافة المؤلف:", error);
//   }
// };

    const handelCategoriesListChange = (e) => {
        const selectedOptions = Array.from(e.target.selectedOptions);
        const selectedCategories = selectedOptions.map((option) => option.value);
        setCategoriesList(selectedCategories);
      }
    
    const handleBooksListChange = (e) => {
        const selectedOptions = Array.from(e.target.selectedOptions);
        const selectedBooks = selectedOptions.map((option) => option.value);
        setBooksList(selectedBooks);
      }

      console.log(booksList);
      console.log(categoriesList);

  useEffect(() => {
    dispatch(fetchAuthors());
    if (books.length === 0) {
      dispatch(fetchBooks());
    }
    if (categoies.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch]);

  const openEditeModal = (author) => () => {
    setEditeModalOpen(true);
    setSelectedAuthorId(author.documentId);
    setEditeName(author.name || "");
    setEditeNationality(author.nationality || "");
    setEditeBirthDate(author.birth_date || "");
    setEditebooksList(author.books?.map((book) => book.documentId) || []);
    setEditecategoriesList(author.categories?.map((cat) => cat.documentId) || []);
  }

  const handleEditeCategoriesListChange = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions);
    const selectedCategories = selectedOptions.map((option) => option.value);
    setEditecategoriesList(selectedCategories);
  }

    const handleEditeBooksListChange = (e) => {
        const selectedOptions = Array.from(e.target.selectedOptions);
        const selectedBooks = selectedOptions.map((option) => option.value);
        setEditebooksList(selectedBooks);
      }

      const handleUpdateAuthor = () => {
  dispatch(
    editeAuthor({
      documentId: selectedAuthorId,
      updatedData: { // تغيير الاسم من data إلى updatedData
        data: {
          name: editeName,
          nationality: editeNationality,
          birth_date: editeBirthDate || null,
          books:editebooksList,
          categories:editecategoriesList,
        },
      },
    })
  ).then(() => {
      dispatch(fetchAuthors());
      setEditeModalOpen(false);
      setSelectedAuthorId(null);
      setEditeName("");
      setEditeNationality("");
      setEditeBirthDate("");
      setEditebooksList([]);
      setEditecategoriesList([]);
    })
   
};

//   const handleUpdateAuthor = () => {
//     dispatch(editeAuthor({
//         documentId: selectedAuthorId,
//         data: {
//             name: editeName,
//             nationality: editeNationality,
//             birth_date: editeBirthDate || null,
//             books: editebooksList,
//             categories: editecategoriesList,
//     }
//     })).then(() => {
//         dispatch(fetchAuthors());
//         setEditeModalOpen(false);
//         setSelectedAuthorId(null);
//         setEditeName("");
//         setEditeNationality("");
//         setEditeBirthDate("");
//         setEditebooksList([]);
//         setEditecategoriesList([]);
//     })
//   }
  return (
    <div className="container-fluid p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-muted small mb-0">
            عرض، إضافة وتعديل بيانات المؤلفين والكتب المرتبطة بهم
          </p>
        </div>
        <button
          className="btn btn-primary d-flex align-items-center gap-2"
          onClick={() => setAddModalOpen(true)}
        >
          <i className="bi bi-person-plus-fill"></i>
          <span>إضافة مؤلف جديد</span>
        </button>
      </div>

      {/* شريط البحث والفلاتر */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-12">
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <i className="bi bi-search text-muted"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="البحث باسم المؤلف أو الجنسية..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th scope="col" style={{ width: "60px" }}>
                  #
                </th>
                <th scope="col">اسم المؤلف</th>
                <th scope="col">الجنسية</th>
                <th scope="col">تاريخ الميلاد</th>
                <th scope="col">التصنيفات</th>
                <th scope="col">الكتب المنشورة</th>
                <th scope="col" className="text-end">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredAuthors && filteredAuthors.length > 0 ? (
                filteredAuthors.map((author) => (
                  <tr key={author.id}>
                    <td className="fw-bold text-muted">{author.id}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <span className="p-2 bg-secondary-subtle text-secondary rounded-2">
                          <i className="bi bi-person-lines-fill"></i>
                        </span>
                        <span className="fw-semibold">{author.name}</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-light text-dark border">
                        {author.nationality || "غير محدد"}
                      </span>
                    </td>
                    <td className="text-muted small">
                      {author.birth_date || "غير محدد"}
                    </td>

                    <td>
                      <div className="d-flex flex-wrap gap-1">
                        {author.categories?.length > 0 ? (
                          author.categories.map((cat) => (
                            <span
                              key={cat.id}
                              className="badge bg-primary-subtle text-primary fw-medium"
                            >
                              {cat.name}
                            </span>
                          ))
                        ) : (
                          <span className="text-muted small">
                            لا توجد تصنيفات
                          </span>
                        )}
                      </div>
                    </td>

                    <td>
                      <div className="d-flex flex-wrap gap-1">
                        {author.books?.length > 0 ? (
                          author.books.map((book) => (
                            <span
                              key={book.id}
                              className="badge bg-info-subtle text-info fw-medium"
                            >
                              {book.title}
                            </span>
                          ))
                        ) : (
                          <span className="text-muted small">لا توجد كتب</span>
                        )}
                      </div>
                    </td>

                    <td className="text-end">
                      <div className="btn-group btn-group-sm">
                        <button
                          className="btn btn-outline-secondary"
                          title="تعديل"
                          onClick={openEditeModal(author)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button className="btn btn-outline-danger" title="حذف">
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">
                    لا يوجد مؤلفون لعرضهم
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {addModalOpen && (
            <div
              className="modal fade show d-block"
              tabIndex="-1"
              role="dialog"
            >
              <div className="modal-dialog modal-lg" role="document">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">إضافة مؤلف جديد</h5>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setAddModalOpen(false)}
                    ></button>
                  </div>
                  <div className="modal-body">
                    <form>
                      <div className="row">
                        <div className="mb-3 col-md-6">
                          <label htmlFor="authorName" className="form-label">
                            اسم المؤلف
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            id="authorName"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                          />
                        </div>
                        <div className="mb-3 col-md-6">
                          <label
                            htmlFor="authorNationality"
                            className="form-label"
                          >
                            الجنسية
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            id="authorNationality"
                            value={newNationality}
                            onChange={(e) => setNewNationality(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="authorBirthDate" className="form-label">
                          تاريخ الميلاد
                        </label>
                        <input
                          type="date"
                          className="form-control"
                          id="authorBirthDate"
                          value={newBirthDate}
                          onChange={(e) => setNewBirthDate(e.target.value)}
                        />
                      </div>
                      <div className="mb-3">
                        <select
                          class="form-select"
                          multiple
                          aria-label="Multiple select example"
                          onChange={handelCategoriesListChange}
                        >
                          {categoies.map((cat) => (
                            <option key={cat.id} value={cat.documentId}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="mb-3">
                        <select
                          class="form-select"
                          multiple
                          aria-label="Multiple select example"
                            onChange={handleBooksListChange}

                        >
                          {books.map((book) => (
                            <option key={book.id} value={book.documentId}>
                              {book.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </form>
                  </div>
                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setAddModalOpen(false)}
                    >
                      إلغاء
                    </button>
                    <button type="button" className="btn btn-primary" onClick={handeAddAuthors}>
                      حفظ المؤلف
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {editeModalOpen && (
  <div
    className="modal fade show d-block"
    tabIndex="-1"
    role="dialog"
    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
  >
    <div className="modal-dialog modal-lg" role="document">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">تعديل بيانات المؤلف</h5>
          <button
            type="button"
            className="btn-close"
            onClick={() => setEditeModalOpen(false)}
          ></button>
        </div>
        <div className="modal-body">
          <form>
            <div className="row">
              <div className="mb-3 col-md-6">
                <label htmlFor="authorName" className="form-label">
                  اسم المؤلف
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="authorName"
                  value={editeName}
                  onChange={(e) => setEditeName(e.target.value)}
                />
              </div>
              <div className="mb-3 col-md-6">
                <label htmlFor="authorNationality" className="form-label">
                  الجنسية
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="authorNationality"
                  value={editeNationality}
                  onChange={(e) => setEditeNationality(e.target.value)}
                />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="authorBirthDate" className="form-label">
                تاريخ الميلاد
              </label>
              <input
                type="date"
                className="form-control"
                id="authorBirthDate"
                value={editeBirthDate}
                onChange={(e) => setEditeBirthDate(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">التصنيفات المرتبطة</label>
              <select
                className="form-select"
                multiple
                value={editecategoriesList} // تحديد القائمة المحددة حالياً
                onChange={handleEditeCategoriesListChange}
              >
                {categoies.map((cat) => (
                  <option key={cat.id} value={cat.documentId}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">الكتب المرتبطة</label>
              <select
                className="form-select"
                multiple
                value={editebooksList} // تحديد الكتب المحددة حالياً
                onChange={handleEditeBooksListChange}
              >
                {books.map((book) => (
                  <option key={book.id} value={book.documentId}>
                    {book.title}
                  </option>
                ))}
              </select>
            </div>
          </form>
        </div>
        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setEditeModalOpen(false)}
          >
            إلغاء
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleUpdateAuthor}
          >
            حفظ التعديلات
          </button>
        </div>
      </div>
    </div>
  </div>
)}
        </div>
      </div>
    </div>
  );
};

export default Authors;

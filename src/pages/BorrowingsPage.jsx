import React, { useState, useMemo, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";


import { fetchShelfs } from "../store/slices/shelfSlice";
import { fetchBooks } from "../store/slices/bookSlice";
import { fetchSections } from "../store/slices/sectionSlice";


import { fetchBorrowers } from "../store/slices/borrowersSlice";
import { addBorrowing, fetchBorrowings } from "../store/slices/borrowingSlice";
import { useNavigate } from "react-router-dom";


const BorrowingsPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { borrowings } = useSelector((state) => state.borrowings);
  const { borrowers } = useSelector((state) => state.borrowers);

  const { sections } = useSelector((state) => state.section);
  const { shelfs } = useSelector((state) => state.shelf);
  const { books } = useSelector((state) => state.books);

 
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  useEffect(() => {
    dispatch(fetchBorrowings());
    dispatch(fetchBorrowers());
    dispatch(fetchSections());
    dispatch(fetchShelfs());
    dispatch(fetchBooks());
  }, [dispatch]);

 const selectedSection = watch("section");
 const selectedShelf = watch("shelf");

 

 const filteredShelves = useMemo(() => {
if (!selectedSection) return [];
return shelfs.filter((shelf) => shelf.section?.documentId === selectedSection);
 },[selectedSection, shelfs]);

 const filteredBooks = useMemo(() => {
  if (!selectedShelf) return [];
  return books.filter((book) => book.shelf?.documentId === selectedShelf);
},[selectedShelf, books]);

const onSubmit = (data) => {
  const newBorrowing = {
    borrower: data.borrower_id, // ربط كائن المستعير
    book: data.book,             // ربط كائن الكتاب
    issue_date: data.issue_date,
    due_date: data.due_date,
    Borrowing_status: "borrowed" // إضافة الحالة الافتراضية
  };

  dispatch(addBorrowing(newBorrowing))
    .unwrap()
    .then(() => {
      toast.success("تم إضافة الإعارة بنجاح");
      reset(); // إعادة ضبط حقول النموذج
      dispatch(fetchBorrowings());
      dispatch(fetchBorrowers()); // إعادة جلب البيانات لمزامنة الجدول فوراً
    })
    .catch((error) => {
      console.error(error);
      toast.error("حدث خطأ أثناء إضافة الإعارة");
    });
};

  return (
    <div className="container-fluid py-4" dir="rtl">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-muted small mb-0">
            إدارة عمليات إعارة واسترجاع الكتب وتتبع المواعيد
          </p>
        </div>
      </div>

      {/* Card 1: إضافة إعارة جديدة */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-header bg-white py-3 border-0">
          <h5 className="card-title fw-bold mb-0 text-primary">
            <i className="bi bi-plus-circle me-2"></i>
            تسجيل إعارة جديدة
          </h5>
        </div>
        <div className="card-body p-4">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row g-3">
              {/* اختيار المستعير */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">المستعير *</label>
                <select
                  className="form-select"
                  {...register("borrower_id", {
                    required: "يرجى اختيار المستعير",
                  })}
                >
                  <option value="">-- اختر المستعير --</option>
                  {borrowers.map((b) => (
                    <option key={b.documentId || b.id} value={b.documentId}>
                      {b.first_name} {b.last_name} ({b.member_code})
                    </option>
                  ))}
                </select>
                {errors.borrower_id && (
                  <p className="text-danger small mt-1">
                    {errors.borrower_id.message}
                  </p>
                )}
              </div>



              {/* اختيار القسم */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  القسم الرئيسي *
                </label>
                <select
                  className="form-select"
                  {...register("section", { required: "يرجى اختيار القسم" })}
                >
                  <option selected disabled>
                    -- اختر القسم --
                  </option>
                  {
                    sections?.map((section) => (
                      <option key={section.documentId} value={section.documentId}>
                        {section.name}
                      </option>
                    ))
                  }
                  

                 
                </select>
              </div>



              {/* اختيار الرف (مترابط مع القسم) */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">الرف *</label>
                <select
                  className="form-select"
                  {...register("shelf", { required: "يرجى اختيار الرف" })}
                >
                  <option selected disabled>
                    -- اختر الرف --
                  </option>
                  {
                    filteredShelves?.map((shelf) => (
                      <option key={shelf.documentId} value={shelf.documentId}>
                        {shelf.shelf_code}
                      </option>
                    ))
                  }
                </select>
              </div>





              {/* اختيار الكتاب المتاح (مترابط مع الرف) */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  الكتاب المتاح للإعارة *
                </label>
                <select
                  className="form-select"
                  {...register("book", { required: "يرجى اختيار الكتاب" })}
                >
                  <option selected disabled>
                    -- اختر الكتاب --
                  </option>
                 

                 {
                  filteredBooks?.map((book) => (
                    <option key={book.documentId} value={book.documentId}>
                      {book.title}
                    </option> 
                  ))
                 }
                  
                </select>
                
              </div>

              {/* تاريخ الإعارة */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">تاريخ الإعارة</label>
                <input
                  type="date"
                  className="form-control"
                  {...register("issue_date")}
                />
              </div>

              {/* تاريخ الاستحقاق */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  تاريخ الإرجاع المتوقع
                </label>
                <input
                  type="date"
                  className="form-control"
                  {...register("due_date")}
                />
              </div>
            </div>

            <div className="mt-4 text-end">
              <button type="submit" className="btn btn-primary px-4">
                تأكيد الإعارة
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Card 2: جدول عرض الإعارات الحالية */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3 border-0 d-flex justify-content-between align-items-center">
          <h5 className="card-title fw-bold mb-0">سجل الإعارات الحالية</h5>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>المستعير</th>
                  <th>الكتاب</th>
                  <th>تاريخ الإعارة</th>
                  <th>تاريخ الاستحقاق</th>
                  <th>الحالة</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {borrowings.length > 0 ? (
                  borrowings.map((borrowing) => (
                    <tr key={borrowing.id}>
                      <td>
                        {borrowing.borrower?.first_name}{" "}
                        {borrowing.borrower?.last_name}
                      </td>
                      <td>{borrowing.book?.title}</td>
                      <td>{borrowing.issue_date}</td>
                      <td>{borrowing.due_date}</td>
                      <td>
                        {borrowing.Borrowing_status === "borrowed" ? (
                          <span className="badge bg-warning text-dark">
                            جاري الإعارة
                          </span>
                        ) : (
                          <span className="badge bg-success">تم الإرجاع</span>
                        )}
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline-success me-2">
                          <i className="bi bi-check2-circle"></i> إرجاع
                        </button>
                        <button className="btn btn-sm btn-outline-danger">
                          <i className="bi bi-trash"></i> حذف
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (


                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">
                    لا توجد عمليات إعارة مسجلة حالياً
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

export default BorrowingsPage;

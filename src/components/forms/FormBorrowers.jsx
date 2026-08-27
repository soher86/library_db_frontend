import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addBorrower,
  editBorrower,
  fetchBorrowers,
} from "../../store/slices/borrowersSlice";

const FormBorrowers = ({ borrower }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { borrowers } = useSelector((state) => state.borrowers);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      member_code: borrower?.member_code || "",
      first_name: borrower?.first_name || "",
      last_name: borrower?.last_name || "",
      email: borrower?.email || "",
      phone: borrower?.phone || "",
      address: borrower?.address || "",
      membership_type: borrower?.membership_type || "",
      membership_status: borrower?.membership_status || "",
      max_allowed_books: borrower?.max_allowed_books || "",
      expiry_date: borrower?.expiry_date || "",
    },
  });

  useEffect(() => {
    if (borrowers.length === 0) {
      dispatch(fetchBorrowers());
    }
  }, [dispatch, borrowers.length]);

  useEffect(() => {
    if (borrower) {
      reset({
        member_code: borrower.member_code || "",
        first_name: borrower.first_name || "",
        last_name: borrower.last_name || "",
        email: borrower.email || "",
        phone: borrower.phone || "",
        address: borrower.address || "",
        membership_type: borrower.membership_type || "",
        membership_status: borrower.membership_status || "",
        max_allowed_books: borrower.max_allowed_books || "",
        expiry_date: borrower.expiry_date || "",
      });
    }
  }, [borrower, reset]);

  const membershipTypes = useMemo(() => {
    if (!borrowers || borrowers.length === 0)
      return ["student", "standard", "premium", "senior"];
    return [
      ...new Set(borrowers.map((b) => b.membership_type).filter(Boolean)),
    ];
  }, [borrowers]);

  const accountStatuses = useMemo(() => {
    if (!borrowers || borrowers.length === 0)
      return ["active", "suspended", "expired"];
    return [
      ...new Set(borrowers.map((b) => b.membership_status).filter(Boolean)),
    ];
  }, [borrowers]);

  const onSubmit = (data) => {
    const payloadData = {
      member_code: data.member_code,
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email || null,
      phone: data.phone,
      address: data.address || null,
      membership_type: data.membership_type || null,
      membership_status: data.membership_status || null,
      max_allowed_books: data.max_allowed_books
        ? Number(data.max_allowed_books)
        : null,
      expiry_date: data.expiry_date || null,
    };

    if (borrower) {
      dispatch(
        editBorrower({
          documentId: borrower.documentId,
          updatedData: payloadData,
        })
      )
        .unwrap()
        .then(() => {
          toast.success("تم تعديل البيانات بنجاح");
          navigate("/borrowers");
        })
        .catch((err) => {
          toast.error("فشل التعديل، تحققي من البيانات");
        });
    } else {
      dispatch(addBorrower(payloadData))
        .unwrap()
        .then(() => {
          toast.success("تم إضافة المستعير بنجاح");
          navigate("/borrowers");
        })
        .catch((err) => {
          toast.error("فشل الإضافة، تحققي من البيانات");
        });
    }
  };

  return (
    <div className="container-fluid py-4" dir="rtl">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            <i className="bi bi-person-plus-fill me-2 text-primary"></i>
            {borrower ? "تعديل بيانات مستعير" : "إضافة مستعير جديد"}
          </h2>
          <p className="text-muted small mb-0">
            إدخال بيانات المستعير وتحديد نوع وصلاحيات العضوية
          </p>
        </div>
        <Link
          to="/borrowers"
          className="btn btn-outline-secondary d-flex align-items-center gap-2"
        >
          <i className="bi bi-arrow-right"></i>
          <span>العودة للقائمة</span>
        </Link>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  رقم العضوية (Member Code) *
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="مثال: LIB-2026-005"
                  {...register("member_code", {
                    required: "رقم العضوية مطلوب",
                    validate: (value) => {
                      if (borrower) return true; // إلغاء فحص التكرار عند التعديل
                      const exists = borrowers.some(
                        (b) => b.member_code === value
                      );
                      return !exists || "رقم العضوية موجود مسبقاً";
                    },
                    minLength: {
                      value: 5,
                      message: "رقم العضوية يجب أن يكون على الأقل 5 أرقام",
                    },
                  })}
                />
                {errors.member_code && (
                  <p className="text-danger small mt-1">
                    {errors.member_code.message}
                  </p>
                )}
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">الاسم الأول *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="مثال: محمد"
                  {...register("first_name", {
                    required: "الاسم الأول مطلوب",
                    minLength: {
                      value: 2,
                      message: "الاسم الأول يجب أن يكون على الأقل حرفين",
                    },
                  })}
                />
                {errors.first_name && (
                  <p className="text-danger small mt-1">
                    {errors.first_name.message}
                  </p>
                )}
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">اسم العائلة *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="مثال: المحمود"
                  {...register("last_name", {
                    required: "اسم العائلة مطلوب",
                    minLength: {
                      value: 2,
                      message: "اسم العائلة يجب أن يكون على الأقل حرفين",
                    },
                  })}
                />
                {errors.last_name && (
                  <p className="text-danger small mt-1">
                    {errors.last_name.message}
                  </p>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="example@mail.com"
                  {...register("email", { pattern: /^\S+@\S+$/i })}
                />
                {errors.email && (
                  <p className="text-danger small mt-1">
                    البريد الإلكتروني غير صالح
                  </p>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">رقم الهاتف *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="+90 5xx xxx xx xx"
                  {...register("phone", {
                    required: "رقم الهاتف مطلوب",
                    pattern: {
                      value: /^\+?\d{10,15}$/,
                      message: "رقم الهاتف غير صالح",
                    },
                  })}
                />
                {errors.phone && (
                  <p className="text-danger small mt-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">العنوان السكني</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="الحي، الشارع، البناء..."
                  {...register("address")}
                />
              </div>

              <hr className="my-4 text-muted" />

              <div className="col-md-3">
                <label className="form-label fw-semibold">نوع العضوية</label>
                <select
                  className="form-select"
                  defaultValue=""
                  {...register("membership_type")}
                >
                  <option value="" disabled>
                    اختر نوع العضوية
                  </option>
                  {membershipTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">حالة العضوية</label>
                <select
                  className="form-select"
                  defaultValue=""
                  {...register("membership_status")}
                >
                  <option value="" disabled>
                    اختر حالة العضوية
                  </option>
                  {accountStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">
                  الحد الأقصى للكتب المعارة
                </label>
                <input
                  type="number"
                  className="form-control"
                  {...register("max_allowed_books", { min: 1, max: 15 })}
                />
                {errors.max_allowed_books && (
                  <p className="text-danger small mt-1">
                    الحد الأقصى للكتب يجب أن يكون بين 1 و 15
                  </p>
                )}
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">
                  تاريخ انتهاء العضوية
                </label>
                <input
                  type="date"
                  className="form-control"
                  {...register("expiry_date")}
                />
              </div>
            </div>

            <div className="mt-4 d-flex justify-content-end gap-2">
              <button type="submit" className="btn btn-primary">
                حفظ المستعير
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => reset()}
              >
                إعادة تعيين
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormBorrowers;
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import FormBorrowers from "../../components/forms/formBorrowers";

const EditBorrower = () => {
  const { id } = useParams();
  const { borrowers } = useSelector((state) => state.borrowers);
  const borrower = borrowers.find((borrower) => borrower.documentId === id);

  return (
    <>
      <FormBorrowers borrower={borrower} />
    </>
  );
};

export default EditBorrower;

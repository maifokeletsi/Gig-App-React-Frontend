
import { useParams } from "react-router-dom";
import GigForm from "../components/GigForm";
import UpdateGigForm from "./UpdateGigForm";

const GigEdit = () => {
  const { id } = useParams();


  return (
    <>
     <UpdateGigForm gigId={id} />
    </>
  );
};

export default GigEdit;

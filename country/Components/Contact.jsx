import { useParams } from "react-router-dom";

const Contact = () => {
  const para = useParams();
  return (
    <>
      {console.log(para)}
      <h1>Contact Page</h1>
    </>
  );
};

export default Contact;

import { useRouteError } from "react-router-dom";

const Error = () => {
  const errore = useRouteError();
  return (
    <div>
      {console.log(errore)}
      <h1>Some THing is Wrong {errore.status}</h1>
    </div>
  );
};

export default Error;

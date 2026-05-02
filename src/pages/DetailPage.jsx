import { useParams } from "react-router-dom";

export default function DetailPage() {
  const { slug } = useParams();

  return <h1>ciao</h1>;
}

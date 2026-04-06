import { useEffect, useState } from "react";
import axios from "axios";

function ServiceHpList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/service-hp")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Data Service HP</h2>
      <ul>
        {data.map(item => (
          <li key={item.id}>
            {item.service} - Rp{item.harga}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ServiceHpList;

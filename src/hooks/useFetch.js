import { useState, useEffect } from "react";
import axios from "axios";

export default function useFetch(url) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    axios(url)
      .then((res) => {
        setComments(res.data.slice(0, 10));
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError(true);
        setLoading(false);
      });
  }, [url]);

  return [comments, setComments, loading, error];
}

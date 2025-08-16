import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTypes } from "../store/typesSlice";

export default function TypesPage() {
  const dispatch = useDispatch();
  const { data, loading } = useSelector(state => state.types);

  useEffect(() => {
    dispatch(fetchTypes());
  }, [dispatch]);

  if (loading) return <p>Loading types...</p>;

  return (
    <div>
      <h2>Types</h2>
      {data.map(t => (
        <div key={t.id}>{t.name}</div>
      ))}
    </div>
  );
}

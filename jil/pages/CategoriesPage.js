import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../store/categoriesSlice";

export default function CategoriesPage() {
  const dispatch = useDispatch();
  const { data, loading } = useSelector(state => state.categories);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  if (loading) return <p>Loading categories...</p>;

  return (
    <div>
      <h2>Categories</h2>
      {data.map(cat => (
        <div key={cat.id}>{cat.name}</div>
      ))}
    </div>
  );
}

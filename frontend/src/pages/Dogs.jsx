import useFetchData from "../hooks/useFetchData";
 
function Dogs() {
  const { data, loading, error } = useFetchData(
    "https://dog.ceo/api/breeds/image/random"
  );
 
  if (loading) return <h2>Cargando...</h2>;
  if (error) return <h2>Error: {error}</h2>;
 
  return (
    <div>
      <h1>Perro</h1>
 
      <img
        src={data.message}
        alt="Perro"
        width="400"
      />
    </div>
  );
}
 
export default Dogs;
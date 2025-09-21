import { useSelector } from "react-redux";

function CarList() {
  const cars = useSelector((state) => {
    return state.data.cars;
  });

  console.log(cars);

  return <div>CarList</div>;
}

export default CarList;

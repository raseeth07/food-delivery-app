import { Link } from "react-router-dom";
import photo from "../../assets/Delivery.jpg";
import Button from "../Button";

function DeliverySection() {
  return (
    <div
      className="mt-[60px] flex h-[50vh] items-center justify-center bg-cover"
      style={{ backgroundImage: `url(${photo})`, backgroundPosition: "50%" }}
    >
      <div className="mx-auto w-[90%] text-center text-lg md:w-[60%]">
        <p className="text-yellow">Our Promise</p>
        <h2 className="text-4xl">Fast Delivery in 30 Minutes</h2>
        <p className="my-[10px] text-lightGray">
          Working late or having a party? Order food and we will bring it to you fast.
          Fresh and hot food at your door.
        </p>
        <Link to={"/orders"}>
          <Button>Make An Order</Button>
        </Link>
      </div>
    </div>
  );
}

export default DeliverySection;

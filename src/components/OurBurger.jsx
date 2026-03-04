import SectionFlexContainer from "./SectionFlexContainer";
import photo from "../assets/aboutOurFood.png";

function OurBurger({ flex }) {
  return (
    <SectionFlexContainer
      flex={flex}
      images={photo}
      title={"Made with Love"}
      description={"About Our Food"}
      content={"We use only the best ingredients to make our burgers. Every bite is full of flavor and love."}
    />
  );
}

export default OurBurger;

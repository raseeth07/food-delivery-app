import photo from "../../assets/shipper.png";
import SectionFlexContainer from "../SectionFlexContainer";

function ChooseWhatYouWant() {
  return (
    <SectionFlexContainer
      flex={"md:flex-row-reverse"}
      images={photo}
      title={"Order Easy and Fast"}
      description={"Delivery Service"}
      content={"Choose your food, select a time, and we will deliver it to you. Fresh and hot."}
    />
  );
}

export default ChooseWhatYouWant;

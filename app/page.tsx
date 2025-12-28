
import Image from "next/image";

const Homepage = () => {


  return (
    <div className="">
      <div className="relative aspect-[3/1] mb-12 bg-amber-50">
        <Image src="/OutfytLogo.png" alt="Featured Product" fill />
      </div>
    </div>
  );
};

export default Homepage;

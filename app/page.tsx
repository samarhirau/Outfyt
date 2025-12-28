import Footer from "@/components/Footer";
import ProductList from "@/components/ProductList";
import Image from "next/image";

const Homepage = async ({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) => {
  const category = (await searchParams).category;
  return (
    <div className="">
      <div className="relative aspect-[3/1] mb-12">
        <Image src="/feature.png" alt="Featured Product" fill />
      </div>
      <ProductList category={category} params="homepage"/>
      <Footer />
    </div>
  );
};

export default Homepage;

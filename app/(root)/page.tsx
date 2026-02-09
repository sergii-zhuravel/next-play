import ProductList from "@/components/shared/product/product-list";
import { Button } from "@/components/ui/button";
import sampleData from "@/db/sample-data";

const HomePage = () => {
  return (
    <>
      <Button>Test button</Button>
      <ProductList data={sampleData.products} title="New Arraivals" />
    </>
  );
};

export default HomePage;

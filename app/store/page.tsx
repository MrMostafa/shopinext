import Container from "@/components/Container";
import Products, { IproductItemProps } from "@/components/ProductItem";
import { useShoppingCartCtx } from "@/context/ShoppingCartCtx";

const Store = async () => {
    const result = await fetch("http://localhost:2999/products");
    const data = (await result.json()) as IproductItemProps[];
    // const {getProductQty} = useShoppingCartCtx()
    return (
        <Container>
            <h1 className="py-2">store</h1>
            <div className="grid grid-cols-4 gap-4">
                {data.map((item) => (
                    <Products key={item.id} {...item} />
                ))}
            </div>
        </Container>
    );
};

export default Store;

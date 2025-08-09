import DynamicNavigationMenu, { NavItem } from "./Navbar";
import { Toaster } from "@/components/ui/sonner";
interface IlayoutProps {
    children: React.ReactNode;
}
// todo: load from db
const Main_menu: NavItem[] = [
    {
        title: "Home",
        href: "/",
        desc: "some description",
    },
    { title: "store", href: "/store", desc: "some description" },
    { title: "cart", href: "/cart", desc: "some description" },
    { title: "contact us", href: "/contact", desc: "some description" },
    {
        title: "products",
        href: "/products",
        desc: "some description",
        subMenuType: "two_col",
        ulClass: "grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]",
        subItems: [
            { title: "subItem1", href: "/subItem1", desc: "some description" },
            { title: "subItem2", href: "/subItem2", desc: "some description" },
            { title: "subItem3", href: "/subItem3", desc: "some description" },
            { title: "subItem4", href: "/subItem4", desc: "some description" },
            { title: "subItem5", href: "/subItem5", desc: "some description" },
            { title: "subItem6", href: "/subItem6", desc: "some description" },
        ],
    },
    {
        title: "services",
        href: "/services",
        desc: "some description",
        subMenuType: "simple",
        ulClass: "grid w-[200px] gap-4",
        subItems: [
            { title: "subItem7", href: "/subItem7", desc: "some description" },
            { title: "subItem8", href: "/subItem8", desc: "some description" },
            { title: "subItem9", href: "/subItem9", desc: "some description" },
            { title: "subItem10", href: "/subItem10", desc: "some description" },
            { title: "subItem11", href: "/subItem11", desc: "some description" },
            { title: "subItem12", href: "/subItem12", desc: "some description" },
        ],
    },
];

const Layout = ({ children }: IlayoutProps) => {
    return (
        <>
            <DynamicNavigationMenu items={Main_menu} />

            {children}
            <Toaster position="top-center" richColors />
        </>
    );
};

export default Layout;

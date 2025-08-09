"use client";
import Link from "next/link";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuIndicator,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
    NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import { CircleCheckIcon, CircleHelpIcon, CircleIcon, LucideProps, ShoppingCart } from "lucide-react";
import { usePathname } from "next/navigation";
import Container from "./Container";
import { ForwardRefExoticComponent, RefAttributes } from "react";
import { Badge } from "./ui/badge";
import { useShoppingCartCtx } from "@/context/ShoppingCartCtx";

interface sub_Menu_items {
    title: string;
    href: string;
    desc: string;
}
const sub_Menu_items = [
    { title: "subItem1", href: "/", desc: "some description" },
    { title: "subItem2", href: "/", desc: "some description" },
    { title: "subItem3", href: "/", desc: "some description" },
    { title: "subItem4", href: "/", desc: "some description" },
    { title: "subItem5", href: "/", desc: "some description" },
    { title: "subItem6", href: "/", desc: "some description" },
];
interface Menu_items {
    title: string;
    href: string;
    desc: string;
    ul_class?: string;
    subItems?: Menu_items[];
}

const Menu_items_: Menu_items[] = [
    {
        title: "Home",
        href: "/",
        desc: "some description",
        subItems: [
            {
                title: "Category 1",
                href: "/products/category1",
                desc: "some description",
            },
            {
                title: "Category 2",
                href: "/products/category2",
                desc: "some description",
            },
        ],
    },
    { title: "shop", href: "/shop", desc: "some description", subItems: [] },
    { title: "", href: "/", desc: "some description", subItems: [] },
    { title: "", href: "/", desc: "some description", subItems: [] },
    { title: "", href: "/", desc: "some description", subItems: [] },
    { title: "", href: "/", desc: "some description", subItems: [] },
];

export interface NavItem {
    title: string;
    href: string;
    desc: string;
    ulClass?: string;
    subMenuType?: "simple" | "two_col";
    icon?: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
    subItems?: NavItem[]; // Optional for dropdowns
}

interface DynamicNavigationMenuProps {
    items: NavItem[];
}

const DynamicNavigationMenu = ({ items }: DynamicNavigationMenuProps) => {
    const pathname = usePathname();
    const { cartTotalQty } = useShoppingCartCtx();
    // console.log("pathname", pathname);
    return (
        <Container>
            <div className="p-3 flex flex-row align-middle justify-between ">
                <div className="">
                    <NavigationMenu viewport={false}>
                        <NavigationMenuList>
                            {items.map((item) => (
                                <NavigationMenuItem key={item.href}>
                                    {item.subItems ? ( // If there are subItems, create a dropdown
                                        <>
                                            <NavigationMenuTrigger>{item.title}</NavigationMenuTrigger>
                                            <NavigationMenuContent>
                                                <ul className={item.ulClass}>
                                                    {item.subMenuType === "simple" ? (
                                                        <li>
                                                            {item.subItems.map((subItem) => (
                                                                <NavigationMenuLink
                                                                    key={subItem.href}
                                                                    asChild
                                                                    className={navigationMenuTriggerStyle()}
                                                                >
                                                                    <Link href={subItem.href}>
                                                                        {subItem.icon ? <subItem.icon /> : null}
                                                                        {subItem.title}
                                                                    </Link>
                                                                </NavigationMenuLink>
                                                            ))}
                                                        </li>
                                                    ) : (
                                                        <>
                                                            {item.subItems.map((subItem) => (
                                                                <ListItem
                                                                    key={subItem.href}
                                                                    href={subItem.href}
                                                                    title={subItem.title}
                                                                >
                                                                    {subItem.desc}
                                                                </ListItem>
                                                            ))}
                                                        </>
                                                    )}
                                                    {/* grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr] */}
                                                </ul>
                                            </NavigationMenuContent>
                                        </>
                                    ) : (
                                        <NavigationMenuLink className={navigationMenuTriggerStyle()} asChild>
                                            <Link
                                                href={item.href}
                                                className="text-sm font-medium transition-colors hover:text-primary"
                                            >
                                                {item.title}
                                            </Link>
                                        </NavigationMenuLink>
                                    )}
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>
                <div className="mt-2 flex flex-row">
                    <Link href="/cart">
                        <ShoppingCart />
                    </Link>
                    <Badge variant="default" className="text-white bg-red-600">
                        {cartTotalQty}
                    </Badge>
                </div>
            </div>
        </Container>
    );
};

const Navbar = () => {
    return (
        <NavigationMenu viewport={false}>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Home</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                            <li className="row-span-3">
                                <NavigationMenuLink asChild>
                                    <Link
                                        className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-6 no-underline outline-hidden select-none focus:shadow-md"
                                        href="/"
                                    >
                                        <div className="mt-4 mb-2 text-lg font-medium">shadcn/ui</div>
                                        <p className="text-muted-foreground text-sm leading-tight">
                                            Beautifully designed components built with Tailwind CSS.
                                        </p>
                                    </Link>
                                </NavigationMenuLink>
                            </li>
                            <ListItem href="/docs" title="Introduction">
                                Re-usable components built using Radix UI and Tailwind CSS.
                            </ListItem>
                            <ListItem href="/docs/installation" title="Installation">
                                How to install dependencies and structure your app.
                            </ListItem>
                            <ListItem href="/docs/primitives/typography" title="Typography">
                                Styles for headings, paragraphs, lists...etc
                            </ListItem>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Components</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                            {Menu_items_.map((component) => (
                                <ListItem key={component.title} title={component.title} href={component.href}>
                                    {component.desc}
                                </ListItem>
                            ))}
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                        <Link href="/docs">Docs</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>List</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-[300px] gap-4">
                            <li>
                                <NavigationMenuLink asChild>
                                    <Link href="#">
                                        <div className="font-medium">Components</div>
                                        <div className="text-muted-foreground">
                                            Browse all components in the library.
                                        </div>
                                    </Link>
                                </NavigationMenuLink>
                                <NavigationMenuLink asChild>
                                    <Link href="#">
                                        <div className="font-medium">Documentation</div>
                                        <div className="text-muted-foreground">Learn how to use the library.</div>
                                    </Link>
                                </NavigationMenuLink>
                                <NavigationMenuLink asChild>
                                    <Link href="#">
                                        <div className="font-medium">Blog</div>
                                        <div className="text-muted-foreground">Read our latest blog posts.</div>
                                    </Link>
                                </NavigationMenuLink>
                            </li>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Simple</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-[200px] gap-4">
                            <li>
                                <NavigationMenuLink asChild>
                                    <Link href="#">Components</Link>
                                </NavigationMenuLink>
                                <NavigationMenuLink asChild>
                                    <Link href="#">Documentation</Link>
                                </NavigationMenuLink>
                                <NavigationMenuLink asChild>
                                    <Link href="#">Blocks</Link>
                                </NavigationMenuLink>
                            </li>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>With Icon</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-[200px] gap-4">
                            <li>
                                <NavigationMenuLink asChild>
                                    <Link href="#" className="flex-row items-center gap-2">
                                        <CircleHelpIcon />
                                        Backlog
                                    </Link>
                                </NavigationMenuLink>
                                <NavigationMenuLink asChild>
                                    <Link href="#" className="flex-row items-center gap-2">
                                        <CircleIcon />
                                        To Do
                                    </Link>
                                </NavigationMenuLink>
                                <NavigationMenuLink asChild>
                                    <Link href="#" className="flex-row items-center gap-2">
                                        <CircleCheckIcon />
                                        Done
                                    </Link>
                                </NavigationMenuLink>
                            </li>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    );
};

function ListItem({ title, children, href, ...props }: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
    return (
        <li {...props}>
            <NavigationMenuLink asChild>
                <Link href={href}>
                    <div className="text-sm leading-none font-medium">{title}</div>
                    <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">{children}</p>
                </Link>
            </NavigationMenuLink>
        </li>
    );
}

export default DynamicNavigationMenu;

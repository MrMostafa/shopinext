import React from "react";

interface Icontainer {
    children: React.ReactNode;
}
const Container = ({ children }: Icontainer) => {
    return <div className="container mx-auto">{children}</div>;
};

export default Container;

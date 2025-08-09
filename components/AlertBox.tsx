import { Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";

type IalertProps = {
    variant: "default" | "destructive";
    title: string;
    description: string;
};

const AlertBox = ({ variant, title, description }: IalertProps) => {
    return (
        <Alert variant={variant}>
            <Info />
            <AlertTitle>{title}</AlertTitle>
            <AlertDescription>{description}</AlertDescription>
        </Alert>
    );
};

export default AlertBox;

import { Button } from "lib/shadcn/ui/button";
import { Input } from "lib/shadcn/ui/input";
import { Label } from "lib/shadcn/ui/label";
import {
    Popover,
    PopoverBackdrop,
    PopoverContent,
    PopoverTrigger,
} from "lib/shadcn/ui/popover";
import { useState, type ReactElement, type ReactNode } from "react";

interface ContactPopoverProps {
    trigger?: ReactElement;
    onOk?: (value: string) => void;
    okText?: string | ReactNode;
}

const ContactPopover = ({ trigger, onOk, okText }: ContactPopoverProps) => {
    const [value, setValue] = useState<string>("");
    return (
        <Popover>
            <PopoverTrigger render={trigger} />
            <PopoverBackdrop className="bg-black/50" />
            <PopoverContent className="w-80">
                <div className="grid gap-2">
                    <div className="grid grid-cols-3 items-center gap-4">
                        <Label htmlFor="width">Nama</Label>
                        <Input
                            id="width"
                            className="col-span-2 h-8"
                            onChange={(e) => setValue(e.target.value)}
                        />
                    </div>
                    <div className="grid grid-cols-1 items-center gap-4">
                        <Button
                            className="w-full"
                            variant="outline"
                            size="sm"
                            onClick={() => onOk?.(value)}
                        >
                            {okText}
                        </Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default ContactPopover;

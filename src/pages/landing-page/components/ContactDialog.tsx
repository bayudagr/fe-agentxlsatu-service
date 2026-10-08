import { Button } from "lib/shadcn/ui/button";
import { Input } from "lib/shadcn/ui/input";
import { Label } from "lib/shadcn/ui/label";
import {
    Dialog,
    // DialogBackdrop,
    DialogContent,
    DialogTrigger,
} from "lib/shadcn/ui/dialog";
import { useState, type ReactElement, type ReactNode } from "react";

interface ContactDialogProps {
    trigger?: ReactElement;
    onOk?: (value: string) => void;
    okText?: string | ReactNode;
}

const ContactDialog = ({ trigger, onOk, okText }: ContactDialogProps) => {
    const [value, setValue] = useState<string>("");

    return (
        <Dialog>
            <DialogTrigger render={trigger} />
            {/* <DialogBackdrop className="bg-black/50" /> */}
            <DialogContent className="w-80">
                <div className="grid gap-2">
                    <div className="grid grid-cols-3 items-center gap-4">
                        <Label htmlFor="name">Nama</Label>
                        <Input
                            id="name"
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
            </DialogContent>
        </Dialog>
    );
};

export default ContactDialog;

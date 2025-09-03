import { 
    Popover,
    PopoverContent,
 } from "@repo/ui/components/ui/popover"
import NavLinks from "./NavLinks";

/// zmiana na popover

const MobileProjectSwitcher = ({children, className}: { children: React.ReactNode, className: string }) => {
    return (
        <div className={className}>
            <Popover>
                {children}
                <PopoverContent>
                    <NavLinks />
                </PopoverContent>
            </Popover>
        </div>
    )
}

export default MobileProjectSwitcher;
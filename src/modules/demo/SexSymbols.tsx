import type {SVGProps} from "react";
type IconProps=SVGProps<SVGSVGElement>&{size?:number|string};
export function FemaleSymbol({size=20,...props}:IconProps){
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props} aria-hidden="true" focusable="false"><circle cx="12" cy="8" r="5"/><path d="M12 13v8M8.5 17h7"/></svg>;
}
export function MaleSymbol({size=20,...props}:IconProps){
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props} aria-hidden="true" focusable="false"><circle cx="9" cy="15" r="5"/><path d="m12.6 11.4 7-7M14 4.5h5.5V10"/></svg>;
}

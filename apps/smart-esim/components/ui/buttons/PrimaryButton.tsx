import AnimatedArrow from "@/components/ui/icons/AnimatedArrow";
import { NextLinkType } from "@workspace/core/types/components/components.types";
import { Button } from "@workspace/ui/components/button";
import { cn } from "@workspace/ui/lib/utils";
import { ShadcnButtonType } from "@workspace/ui/types/components/components.types";
import Link from "next/link";

type LinkButtonProps = {
  variant: "link";
} & NextLinkType;

type SimpleButtonProps = {
  variant?: "button";
} & ShadcnButtonType;

type PrimaryButtonProps = LinkButtonProps | SimpleButtonProps;

export default function PrimaryButton(props: PrimaryButtonProps) {
  if (props.variant === "link") {
    const { href, className, ...rest } = props;
    return (
      <Link href={href} {...rest}>
        <Button
          className={cn(
            `group flex items-center gap-3 text-sm hover:bg-primary hover:text-primary-foreground`,
            className
          )}
          variant={"outline"}
        >
          <AnimatedArrow />
          {props.children}
        </Button>
      </Link>
    );
  }

  const { className, children, ...rest } = props;

  return (
    <Button
      className={cn(`group flex items-center gap-3 text-sm`, className)}
      {...rest}
    >
      <AnimatedArrow />
      {children}
    </Button>
  );
}

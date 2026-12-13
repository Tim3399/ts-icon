import {
    forwardRef,
    type AnchorHTMLAttributes,
    type ButtonHTMLAttributes,
    type ReactNode,
} from "react";
import { Link, type LinkProps } from "react-router-dom";
import { Icon, type IconName } from "./Icon";
import "./Button.css";

/**
 * HIG button styles (T-142-F1 item 8): prominent (accent fill), gray (neutral
 * fill) and plain (borderless text). Toolbar icons use ToolbarButton.
 */
export type ButtonVariant = "prominent" | "gray" | "plain";
export type ButtonSize = "regular" | "small";

interface ButtonLook {
    /** At most one prominent button per view. */
    variant?: ButtonVariant;
    /** Red text and glyph (never a red fill); only with `gray` or `plain`. */
    destructive?: boolean;
    /** Both sizes keep the viewport hit target; small only tightens type and padding. */
    size?: ButtonSize;
    icon?: IconName;
}

/** Icon-only buttons have no visible text, so an accessible name is required. */
type IconOnly = { iconOnly: true; icon: IconName; "aria-label": string };
type WithText = { iconOnly?: false };

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
    ButtonLook &
    (IconOnly | WithText);

export type LinkButtonProps = LinkProps &
    AnchorHTMLAttributes<HTMLAnchorElement> &
    ButtonLook &
    (IconOnly | WithText);

type Resolved = { variant: "prominent" | "gray" | "plain"; destructive: boolean };

function resolve(variant: ButtonVariant, destructive: boolean | undefined): Resolved {
    // A red fill exists only inside ConfirmDialog; prominent is never destructive.
    return { variant, destructive: Boolean(destructive) && variant !== "prominent" };
}

function classes(
    { variant, destructive }: Resolved,
    size: ButtonSize,
    iconOnly: boolean | undefined,
    extra?: string,
) {
    return [
        "ds-button",
        `ds-button-${variant}`,
        destructive ? "ds-button-destructive" : "",
        size === "small" ? "ds-button-small" : "",
        iconOnly ? "ds-button-icon-only" : "",
        extra ?? "",
    ]
        .filter(Boolean)
        .join(" ");
}

/** The accent a button renders: prominent fill, or link-coloured plain text. */
function accentOf({ variant, destructive }: Resolved) {
    if (variant === "prominent") return "primary";
    if (variant === "plain" && !destructive) return "link";
    return undefined;
}

function content(
    icon: IconName | undefined,
    size: ButtonSize,
    iconOnly?: boolean,
    children?: ReactNode,
) {
    return (
        <>
            {icon && (
                <Icon name={icon} size={size === "small" ? 14 : 16} className="ds-button-glyph" />
            )}
            {!iconOnly && children}
        </>
    );
}

/**
 * `aria-disabled` instead of `disabled` keeps a busy button focusable (it
 * looks and reads as unavailable, and a click does nothing), so the keyboard
 * focus is not dropped to the page while an operation runs (V-0.12.0-F4).
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
    {
        variant = "gray",
        destructive,
        size = "regular",
        icon,
        iconOnly,
        className,
        type = "button",
        children,
        onClick,
        ...rest
    },
    ref,
) {
    const look = resolve(variant, destructive);
    const unavailable = rest["aria-disabled"] === true || rest["aria-disabled"] === "true";
    return (
        <button
            ref={ref}
            type={type}
            className={classes(look, size, iconOnly, className)}
            data-variant={look.variant}
            data-accent={accentOf(look)}
            data-destructive={look.destructive ? "" : undefined}
            title={iconOnly ? (rest.title ?? rest["aria-label"]) : rest.title}
            onClick={unavailable ? (event) => event.preventDefault() : onClick}
            {...rest}
        >
            {content(icon, size, iconOnly, children)}
        </button>
    );
});

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(function LinkButton(
    {
        variant = "gray",
        destructive,
        size = "regular",
        icon,
        iconOnly,
        className,
        children,
        ...rest
    },
    ref,
) {
    const look = resolve(variant, destructive);
    return (
        <Link
            ref={ref}
            className={classes(look, size, iconOnly, className)}
            data-variant={look.variant}
            data-accent={accentOf(look)}
            data-destructive={look.destructive ? "" : undefined}
            {...rest}
        >
            {content(icon, size, iconOnly, children)}
        </Link>
    );
});

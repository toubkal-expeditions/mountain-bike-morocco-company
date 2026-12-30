import NextLink from "next/link";
import type { ComponentProps } from "react";

/** Keep Next.js client navigation, but fetch the route only when clicked.
 * Avoid an automatic request for every visible navigation/catalogue link.
 */
export default function NoPrefetchLink(props: ComponentProps<typeof NextLink>) {
  return <NextLink {...props} prefetch={false}/>;
}

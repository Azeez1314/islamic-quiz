import { HexclaveHandler } from '@hexclave/next';

export default function Handler(props: {
  params: { stack: string[] };
  searchParams: Record<string, string>;
}) {
  return <HexclaveHandler fullPage {...props} />;
}

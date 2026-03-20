import ToolClient from "./tool-client";

export default function ToolPage({ params }: { params: { id: string } }) {
  return <ToolClient id={params.id} />;
}

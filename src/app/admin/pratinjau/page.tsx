import "./editor.css";
import { pages } from "../../../generated/site-template";
import Editor from "./Editor";

export const dynamic = "force-dynamic";

export default function PreviewPage() {
  const list = Object.values(pages).map((p) => ({ id: p.id, label: p.label, sections: p.sections }));
  return <Editor pages={list} />;
}

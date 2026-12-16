import type { ComponentType } from "react";
import { Toggle } from "@/components/experiments/toggle";
import { UploadButton } from "@/components/experiments/upload-button";
import { AvatarGroup } from "@/components/experiments/avatar-group";
import { BillPrinter } from "@/components/experiments/bill-printer";
import { Toolbar } from "@/components/experiments/toolbar";
import { SuccessBadge } from "@/components/experiments/success-badge";
import { SearchBox } from "@/components/experiments/search-box";

export type Experiment = {
  id: string;
  title: string;
  description: string;
  // Omit `Demo` to render an empty stage (work in progress).
  Demo?: ComponentType;
};

// Add a new experiment by creating a component in components/experiments
// and appending an entry here.
export const experiments: Experiment[] = [
  { id: "toggle", title: "Toggle", description: "Smooth transition of toggle states", Demo: Toggle },
  { id: "upload-button", title: "Button animation", description: "Smooth transition of states", Demo: UploadButton },
  { id: "search-box", title: "Search box", description: "Interactions in a search box", Demo: SearchBox },
  { id: "avatar-group", title: "Avatar hover", description: "Lift, focus and tooltip on hover", Demo: AvatarGroup },
  { id: "bill-printer", title: "Bill generation", description: "A receipt printing out of the machine", Demo: BillPrinter },
  { id: "toolbar", title: "Toolbar", description: "Hover states and delayed tooltips", Demo: Toolbar },
  { id: "success-badge", title: "Success", description: "Metallic badge with a drawn check", Demo: SuccessBadge },
  { id: "button-8", title: "Button animation", description: "Smooth transition of states" },
];

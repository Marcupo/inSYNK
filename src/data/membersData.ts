import type { Member } from "./types";

const memberModules = import.meta.glob<Member[]>("./members.json", {
  eager: true,
  import: "default",
});

const fallbackMembers: Member[] = [];

const membersData: Member[] =
  memberModules["./members.json"] ?? fallbackMembers;

export default membersData;
